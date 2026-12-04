// LAVI · API mínima (Cloudflare Pages, modo avançado). Só /api/* passa por aqui (ver _routes.json);
// o resto do site é estático e continua com _headers e _redirects.
// KV: binding LEADS. Segredos: EXPORT_TOKEN e BEEHIIV_API_KEY (configurados no projeto; nunca vão para o navegador).
// beehiiv: cada inscrição válida (com consentimento) também vira assinante da publicação "A Carta Lavi".
// O KV continua sendo a cópia local; sem BEEHIIV_API_KEY o cadastro só fica no KV e /api/beehiiv/sync envia depois.

const ORIGINS = /^https:\/\/((www\.)?lavi\.org|([a-z0-9-]+\.)?lavi-910\.pages\.dev)$/;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const PILLARS = ['Casa', 'Corpo', 'Estilo', 'Ritual'];
const PACKAGES = ['pkg-carta', 'pkg-ensaio', 'pkg-dossie', 'pkg-360'];
const CONSENT_TEXT = 'Quero receber A Carta Lavi por e-mail e li a Política de Privacidade (lavi.org/privacidade/).';
const BEEHIIV_PUB_ID = 'pub_755418f6-d72a-43fe-9019-e3dcbf39dce6';
const BEEHIIV_API = 'https://api.beehiiv.com/v2/publications/';
const SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Cache-Control': 'no-store'
};

const json = (status, data) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...SEC_HEADERS } });
const ok = data => json(200, { ok: true, ...data });
const bad = (status, error, message) => json(status, { ok: false, error, message });
const nowIso = () => new Date().toISOString();
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function randomToken() {
  const a = new Uint8Array(24); crypto.getRandomValues(a);
  return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function safeEqual(a, b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

// Limite simples por IP (hash, nunca o IP em claro): 5 envios a cada 10 minutos por formulário.
async function rateLimited(env, request, scope) {
  const ip = request.headers.get('CF-Connecting-IP') || 'anon';
  const bucket = Math.floor(Date.now() / 600000);
  const key = `rl:${scope}:${(await sha256(ip + ':' + scope + ':lavi')).slice(0, 20)}:${bucket}`;
  const n = parseInt(await env.LEADS.get(key) || '0', 10);
  if (n >= 5) return true;
  await env.LEADS.put(key, String(n + 1), { expirationTtl: 1200 });
  return false;
}

async function readBody(request) {
  const type = request.headers.get('Content-Type') || '';
  if (Number(request.headers.get('Content-Length') || 0) > 16384) throw new Error('grande');
  if (type.includes('application/json')) return await request.json();
  if (type.includes('form')) {
    const f = await request.formData(); const o = {};
    for (const [k, v] of f.entries()) { if (o[k] === undefined) o[k] = v; else o[k] = [].concat(o[k], v); }
    return o;
  }
  throw new Error('tipo');
}

function originAllowed(request) {
  const o = request.headers.get('Origin');
  return !o || ORIGINS.test(o);
}


// ---- beehiiv (API v2). Nunca derruba a inscrição: falha vira status "pendente" no KV. ----
async function beehiivFetch(env, path, init = {}) {
  const pub = env.BEEHIIV_PUB_ID || BEEHIIV_PUB_ID;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 6000);
  try {
    return await fetch(BEEHIIV_API + pub + path, {
      ...init,
      signal: ctl.signal,
      headers: { Authorization: 'Bearer ' + env.BEEHIIV_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' }
    });
  } finally { clearTimeout(timer); }
}

// Retorna 'ok' | 'sem-chave' | 'erro'
async function beehiivSubscribe(env, rec) {
  if (!env.BEEHIIV_API_KEY) return 'sem-chave';
  try {
    const r = await beehiivFetch(env, '/subscriptions', {
      method: 'POST',
      body: JSON.stringify({
        email: rec.email,
        reactivate_existing: true, // quem envia o formulário com consentimento está se inscrevendo de propósito
        send_welcome_email: true,
        double_opt_override: 'not_set', // vale a regra de confirmação da própria publicação
        utm_source: 'lavi.org',
        utm_medium: 'site',
        utm_campaign: 'carta-' + rec.source,
        utm_content: rec.pillars.join(',').toLowerCase(),
        referring_site: 'https://lavi.org/carta/'
      })
    });
    return r.ok ? 'ok' : 'erro';
  } catch (e) { return 'erro'; }
}

// Retorna 'ok' | 'sem-chave' | 'erro'. Descadastra (não apaga) para o beehiiv lembrar que não deve enviar mais.
async function beehiivUnsubscribe(env, email) {
  if (!env.BEEHIIV_API_KEY) return 'sem-chave';
  try {
    const f = await beehiivFetch(env, '/subscriptions/by_email/' + encodeURIComponent(email));
    if (f.status === 404) return 'ok'; // nunca esteve lá
    if (!f.ok) return 'erro';
    const id = (await f.json())?.data?.id;
    if (!id) return 'erro';
    const u = await beehiivFetch(env, '/subscriptions/' + id, { method: 'PUT', body: JSON.stringify({ unsubscribe: true }) });
    return u.ok ? 'ok' : 'erro';
  } catch (e) { return 'erro'; }
}

async function carta(request, env) {
  if (!originAllowed(request)) return bad(403, 'origem', 'Origem não permitida.');
  let b; try { b = await readBody(request); } catch (e) { return bad(400, 'formato', 'Não foi possível ler o formulário.'); }
  if (clean(b.website, 200)) return ok({ status: 'inscrito' }); // honeypot: finge sucesso
  const email = clean(b.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) return bad(422, 'email', 'Confira o endereço de e-mail.');
  const consent = b.consent === true || b.consent === 'true' || b.consent === 'on' || b.consent === '1';
  if (!consent) return bad(422, 'consentimento', 'Marque a caixa de consentimento para assinar.');
  if (await rateLimited(env, request, 'carta')) return bad(429, 'limite', 'Muitas tentativas. Tente de novo em alguns minutos.');
  const pillars = [].concat(b.pillars || []).map(p => clean(p, 20)).filter(p => PILLARS.includes(p));
  const source = ['home', 'carta'].includes(b.source) ? b.source : 'site';
  const key = 'carta:' + email;
  const prev = await env.LEADS.get(key, 'json');
  const token = prev?.unsubToken || randomToken();
  const rec = {
    email, pillars, status: 'ativo', source,
    consent: true, consentText: CONSENT_TEXT, consentAt: prev?.consentAt || nowIso(), updatedAt: nowIso(),
    unsubToken: token
  };
  const bh = await beehiivSubscribe(env, rec);
  rec.beehiiv = { status: bh === 'ok' ? 'ok' : 'pendente', at: nowIso() };
  await env.LEADS.put(key, JSON.stringify(rec), { metadata: { at: rec.consentAt } });
  await env.LEADS.put('unsub:' + token, email);
  await env.LEADS.delete('carta-cancelado:' + await sha256(email));
  await env.LEADS.delete('beehiiv-unsub:' + await sha256(email));
  return ok({ status: prev ? 'atualizado' : 'inscrito', unsubscribe: '/carta/?cancelar=' + token });
}

async function cancelar(request, env, url) {
  if (request.method === 'GET') {
    const t = clean(url.searchParams.get('t'), 64);
    return Response.redirect(new URL('/carta/?cancelar=' + encodeURIComponent(t), url.origin).toString(), 303);
  }
  if (!originAllowed(request)) return bad(403, 'origem', 'Origem não permitida.');
  let t = clean(url.searchParams.get('t'), 64);
  if (!t) { try { const b = await readBody(request); t = clean(b.t, 64); } catch (e) { /* RFC 8058 sem corpo útil */ } }
  if (!t) return bad(400, 'token', 'Link de cancelamento incompleto.');
  if (await rateLimited(env, request, 'cancelar')) return bad(429, 'limite', 'Muitas tentativas. Tente de novo em alguns minutos.');
  const email = await env.LEADS.get('unsub:' + t);
  if (!email) return ok({ status: 'ja-cancelado' });
  const h = await sha256(email);
  // Descadastra no beehiiv antes de apagar a cópia local. Se falhar, guarda o e-mail por 30 dias para /api/beehiiv/sync tentar de novo.
  const bh = await beehiivUnsubscribe(env, email);
  if (bh === 'erro') await env.LEADS.put('beehiiv-unsub:' + h, email, { expirationTtl: 2592000 });
  await env.LEADS.delete('carta:' + email);
  await env.LEADS.delete('unsub:' + t);
  await env.LEADS.put('carta-cancelado:' + h, JSON.stringify({ at: nowIso() }));
  return ok({ status: 'cancelado' });
}

async function estudio(request, env) {
  if (!originAllowed(request)) return bad(403, 'origem', 'Origem não permitida.');
  let b; try { b = await readBody(request); } catch (e) { return bad(400, 'formato', 'Não foi possível ler o formulário.'); }
  if (clean(b.website, 200)) return ok({ status: 'recebido' });
  const email = clean(b.email, 254).toLowerCase();
  const brand = clean(b.brand, 120);
  if (!brand) return bad(422, 'marca', 'Informe o nome da marca ou agência.');
  if (!EMAIL_RE.test(email)) return bad(422, 'email', 'Confira o endereço de e-mail.');
  if (await rateLimited(env, request, 'estudio')) return bad(429, 'limite', 'Muitas tentativas. Tente de novo em alguns minutos.');
  const rec = {
    brand, email,
    pillar: clean(b.pillar, 20),
    packages: [].concat(b.packages || []).map(p => clean(p, 20)).filter(p => PACKAGES.includes(p)),
    notes: clean(b.notes, 2000),
    createdAt: nowIso()
  };
  const id = rec.createdAt.replace(/[:.]/g, '-') + '-' + randomToken().slice(0, 6);
  await env.LEADS.put('estudio:' + id, JSON.stringify(rec), { metadata: { at: rec.createdAt } });
  return ok({ status: 'recebido' });
}


// Envio em lote ao beehiiv (protegido pelo mesmo token da exportação). Até 25 itens por chamada (limite do plano grátis: 30 req/min).
async function beehiivSync(request, env) {
  if (!env.EXPORT_TOKEN) return bad(503, 'config', 'Sincronização não configurada.');
  const auth = request.headers.get('Authorization') || '';
  const given = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!given || !safeEqual(given, env.EXPORT_TOKEN)) return bad(401, 'auth', 'Não autorizado.');
  if (!env.BEEHIIV_API_KEY) return bad(503, 'config', 'BEEHIIV_API_KEY não configurada.');
  const done = { inscritos: 0, descadastrados: 0, erros: 0, restantes: 0 };
  let budget = 12; // cada inscrição = 1 chamada; cada descadastro = 2 chamadas
  let cursor;
  do {
    const page = await env.LEADS.list({ prefix: 'carta:', cursor });
    for (const k of page.keys) {
      const rec = await env.LEADS.get(k.name, 'json');
      if (!rec || rec.beehiiv?.status === 'ok') continue;
      if (budget <= 0) { done.restantes++; continue; }
      budget--;
      const r = await beehiivSubscribe(env, rec);
      if (r === 'ok') { rec.beehiiv = { status: 'ok', at: nowIso() }; await env.LEADS.put(k.name, JSON.stringify(rec), { metadata: { at: rec.consentAt } }); done.inscritos++; }
      else done.erros++;
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  const un = await env.LEADS.list({ prefix: 'beehiiv-unsub:' });
  for (const k of un.keys) {
    if (budget < 2) { done.restantes++; continue; }
    budget -= 2;
    const email = await env.LEADS.get(k.name);
    if (!email) continue;
    if (await beehiivUnsubscribe(env, email) === 'ok') { await env.LEADS.delete(k.name); done.descadastrados++; } else done.erros++;
  }
  return ok(done);
}

const csvCell = v => {
  let s = Array.isArray(v) ? v.join('; ') : String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // evita fórmula ao abrir no Excel/Sheets
  return '"' + s.replace(/"/g, '""') + '"';
};

async function exportar(request, env, url) {
  if (!env.EXPORT_TOKEN) return bad(503, 'config', 'Exportação não configurada.');
  const auth = request.headers.get('Authorization') || '';
  const given = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!given || !safeEqual(given, env.EXPORT_TOKEN)) return bad(401, 'auth', 'Não autorizado.');
  const tipo = url.searchParams.get('tipo') === 'estudio' ? 'estudio' : 'carta';
  const cols = tipo === 'carta'
    ? ['email', 'pillars', 'status', 'source', 'consentAt', 'consentText', 'updatedAt', 'beehiiv']
    : ['createdAt', 'brand', 'email', 'pillar', 'packages', 'notes'];
  const rows = [cols.join(',')];
  let cursor;
  do {
    const page = await env.LEADS.list({ prefix: tipo + ':', cursor });
    const vals = await Promise.all(page.keys.map(k => env.LEADS.get(k.name, 'json')));
    for (const v of vals) if (v) rows.push(cols.map(c => csvCell(c === 'beehiiv' ? v.beehiiv?.status : v[c])).join(','));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  if (url.searchParams.get('formato') === 'json') return json(200, { tipo, total: rows.length - 1, csv: rows.join('\n') });
  return new Response('\ufeff' + rows.join('\r\n') + '\r\n', { headers: {
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': `attachment; filename="lavi-${tipo}-${nowIso().slice(0, 10)}.csv"`,
    ...SEC_HEADERS
  } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (!env.LEADS) return bad(503, 'config', 'Armazenamento indisponível.');
    try {
      const p = url.pathname.replace(/\/+$/, '');
      const m = request.method;
      if (p === '/api/carta' && m === 'POST') return await carta(request, env);
      if (p === '/api/carta/cancelar' && (m === 'POST' || m === 'GET')) return await cancelar(request, env, url);
      if (p === '/api/estudio' && m === 'POST') return await estudio(request, env);
      if (p === '/api/beehiiv/sync' && m === 'POST') return await beehiivSync(request, env);
      if (p === '/api/export' && m === 'GET') return await exportar(request, env, url);
      return bad(404, 'rota', 'Rota não encontrada.');
    } catch (e) {
      return bad(500, 'erro', 'Não foi possível concluir agora. Tente de novo em instantes.');
    }
  }
};
