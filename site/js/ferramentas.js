/* LAVI · Ferramentas (lavi.org/ferramentas/)
 * Calculadoras e timers que rodam só no navegador. Nada do que se digita é enviado.
 * Carregado antes do app principal; o app chama LAVI_TOOLS.renderHub/render/mount/unmount.
 * Conteúdo editorial assinado por Nicholas Nishimura. Fórmulas e fontes citadas em cada página.
 */
(function () {
  'use strict';
  const UPDATED = '4 de dezembro de 2026';
  const UPDATED_ISO = '2026-12-04';

  const TOOLS = [
    {
      slug: 'que-horas-dormir', pillar: 'Corpo', category: 'HealthApplication', health: true,
      name: 'Que horas dormir', card: 'Calcule a hora de deitar para acordar no fim de um ciclo de sono, ou a hora de acordar se for deitar agora.',
      title: 'Que horas dormir? Calculadora do sono por ciclos | LAVI',
      desc: 'Descubra que horas dormir para acordar no fim de um ciclo de sono. Calcule pela hora de despertar ou pela hora de deitar, veja quantas horas de sono por idade e um checklist simples.',
      h1: 'Que horas dormir',
      intro: 'Diga a hora em que precisa acordar e a calculadora mostra os melhores horários para se deitar, contando ciclos de cerca de 90 minutos e o tempo que você leva para pegar no sono. Também funciona ao contrário: se for deitar agora, veja a que horas programar o despertador.',
      body: [
        '## Por que contar em ciclos',
        'Ao longo da noite, o sono passa por fases que se repetem: o sono leve, o sono profundo e o sono REM, aquele dos sonhos. Uma volta completa leva, em média, de 80 a 100 minutos, e a maioria dos adultos faz de quatro a seis voltas por noite. Acordar no meio do sono profundo costuma deixar aquela cabeça pesada que demora a passar. Quando o despertador toca perto do fim de um ciclo, num momento de sono mais leve, levantar tende a ser menos penoso.',
        'A conta da calculadora é simples. Ela parte da hora de acordar, volta em blocos de 90 minutos e desconta o tempo que você leva para adormecer, que no padrão fica em 15 minutos. Se você costuma demorar mais, ajuste o campo: quem passa meia hora rolando na cama precisa deitar meia hora antes.',
        '## Quanto sono é suficiente',
        'A referência mais usada é a da National Sleep Foundation, revisada por um painel de especialistas em 2015. Para adultos de 18 a 64 anos, o recomendado é de 7 a 9 horas por noite; depois dos 65, de 7 a 8. Adolescentes precisam de 8 a 10 horas, e crianças em idade escolar, de 9 a 11. A tabela completa está logo acima, junto da calculadora.',
        'Os números são faixas, e cada corpo acha o seu lugar dentro delas. Tem gente que acorda bem com sete horas e gente que só funciona com oito e meia. O melhor sinal é como você passa o dia: se precisa de café para não cochilar às três da tarde, o sono provavelmente está curto.',
        '## O que ajuda mais do que a hora certa',
        'Calcular o horário ajuda, mas o corpo gosta mesmo é de repetição. Deitar e acordar mais ou menos no mesmo horário, inclusive no fim de semana, faz mais diferença do que acertar o ciclo numa noite isolada. A luz também conta: luz forte e branca à noite atrasa o sono, e luz do dia logo cedo ajuda a acertar o relógio interno. Em casa, trocar a lâmpada da sala por uma mais quente depois das seis já muda o clima da noite.',
        'Café depois do meio da tarde, álcool perto da hora de deitar e o celular na cama são os suspeitos de sempre. Ninguém precisa cortar tudo de uma vez. Escolha um hábito do checklist e mantenha por duas semanas antes de passar para o próximo.',
        'Se você dorme as horas recomendadas e continua acordando cansado, ronca alto ou acorda várias vezes sem motivo, vale procurar um médico. A calculadora organiza a rotina, mas não trata insônia nem apneia.'
      ],
      faq: [
        ['Quantas horas de sono um adulto precisa?', 'Entre 7 e 9 horas por noite, dos 18 aos 64 anos, segundo a National Sleep Foundation. A partir dos 65 anos, a faixa recomendada é de 7 a 8 horas.'],
        ['Quanto tempo dura um ciclo do sono?', 'Em média, cerca de 90 minutos, mas varia de 80 a 100 minutos ou mais de pessoa para pessoa e ao longo da mesma noite. Por isso os horários da calculadora são uma boa estimativa, e não uma regra.'],
        ['Que horas dormir para acordar às 6h?', 'Contando 15 minutos para pegar no sono, os horários que fecham ciclos completos são 20h45 (seis ciclos, 9 horas), 22h15 (cinco ciclos, 7 horas e meia) e 23h45 (quatro ciclos, 6 horas). Para a maioria dos adultos, 22h15 é a melhor escolha.'],
        ['É melhor dormir 6 horas ou 7 horas e meia?', 'Sete horas e meia, na maioria dos casos. Seis horas fecham quatro ciclos e podem render um despertar mais fácil, mas ficam abaixo do mínimo recomendado para adultos. Dormir pouco todos os dias acumula cansaço, mesmo acordando no fim de um ciclo.'],
        ['Cochilar à tarde atrapalha o sono da noite?', 'Um cochilo curto, de 20 a 30 minutos e antes das 15h, costuma não atrapalhar. Cochilos longos ou no fim da tarde podem atrasar a hora de pegar no sono à noite.']
      ],
      sources: [
        ['Hirshkowitz M. et al. National Sleep Foundation’s sleep time duration recommendations. Sleep Health, 2015.', 'https://doi.org/10.1016/j.sleh.2014.12.010'],
        ['National Institute of Neurological Disorders and Stroke (NIH). Brain Basics: Understanding Sleep.', 'https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-understanding-sleep']
      ],
      related: ['o-descanso-que-nao-cabe-num-aplicativo', 'roupa-de-cama-sem-enxoval', 'a-luz-que-a-sala-precisa-depois-das-seis'],
      products: ['p-lampada-filamento', 'p-abajur-linho', 'p-oleo-lavanda']
    },
    {
      slug: 'quantos-litros-de-agua-por-dia', pillar: 'Corpo', category: 'HealthApplication', health: true,
      name: 'Quantos litros de água por dia', card: 'Uma estimativa de água para o seu dia, pelo peso, pela atividade e pelo clima, com um marcador de copos.',
      title: 'Quantos litros de água por dia? Calculadora pelo peso | LAVI',
      desc: 'Calcule quantos litros de água beber por dia pelo seu peso, nível de atividade e clima, compare com as referências da EFSA e marque os copos ao longo do dia.',
      h1: 'Quantos litros de água por dia',
      intro: 'Informe seu peso, quanto você se mexe e como está o tempo, e veja uma estimativa de água para o dia, em litros e em copos. O marcador de copos fica salvo só neste aparelho e zera a cada novo dia.',
      body: [
        '## De onde vem a conta',
        'Não existe um número mágico que sirva para todo mundo. A Autoridade Europeia para a Segurança dos Alimentos, a EFSA, publicou em 2010 a referência mais citada: para adultos em clima ameno e atividade moderada, cerca de 2 litros de água total por dia para mulheres e 2,5 litros para homens. Esse total inclui a água dos alimentos, que costuma responder por uns 20%. O resto vem do que a gente bebe: água, café, chá, suco, leite.',
        'A calculadora usa outra conta, muito comum em consultório: de 30 a 35 ml por quilo de peso. Ela tem a vantagem de se ajustar ao tamanho da pessoa. Para quem pesa 60 kg, dá algo entre 1,8 e 2,1 litros; para 80 kg, entre 2,4 e 2,8 litros. Em cima disso, somamos o que você perde suando, cerca de meio litro por hora de exercício moderado e mais meio litro em dias quentes, além do acréscimo que a EFSA indica para gestantes e lactantes.',
        '## O copo como medida',
        'Pensar em litros é abstrato. Pensar em copos funciona melhor no dia a dia, e por isso o marcador conta copos de 250 ml. Deixar uma garrafa à vista na mesa de trabalho ajuda mais do que qualquer aplicativo com alarme: quando a água está perto, a mão vai até ela sem pensar.',
        'Café e chá entram na conta. A ideia de que o café desidrata vale para doses altas de cafeína; nas quantidades de uma rotina comum, ele hidrata quase como a água. Frutas como melancia, laranja e pepino também ajudam.',
        '## Sinais que valem mais do que a meta',
        'A cor da urina é um bom termômetro: amarelo-claro indica que está tudo bem; escuro e com cheiro forte pede mais água. Sede, boca seca, dor de cabeça no fim da tarde e cansaço sem motivo também são avisos.',
        'Mais não é sempre melhor. Beber muitos litros em pouco tempo pode baixar o sódio do sangue, o que é raro mas sério, e acontece sobretudo em provas longas de resistência. E quem tem problema renal, insuficiência cardíaca ou usa diurético deve seguir a orientação do médico, que pode inclusive pedir para limitar a água.'
      ],
      faq: [
        ['Quantos litros de água devo beber por dia?', 'Para a maioria dos adultos, algo entre 30 e 35 ml por quilo de peso, ajustado para cima em dias de exercício ou calor. A EFSA usa como referência cerca de 2 litros de água total por dia para mulheres e 2,5 litros para homens, contando a água dos alimentos.'],
        ['Café e chá contam como água?', 'Contam. Em quantidades moderadas, café e chá hidratam quase tanto quanto a água. O efeito diurético da cafeína só pesa em doses altas.'],
        ['Quantos copos de água por dia?', 'Com copos de 250 ml, 2 litros equivalem a 8 copos. A calculadora converte a sua estimativa em copos e deixa você marcar ao longo do dia.'],
        ['Beber água demais faz mal?', 'Pode fazer, se for muita água em pouco tempo. A hiponatremia, queda do sódio no sangue, é rara, mas aparece em provas longas de resistência e em quem força grandes volumes. Beber com sede e ao longo do dia é o caminho mais seguro.'],
        ['O marcador de copos guarda meus dados?', 'Só no seu aparelho, no armazenamento local do navegador. Nada é enviado para a Lavi nem para ninguém, e a contagem zera a cada novo dia.']
      ],
      sources: [
        ['EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on Dietary Reference Values for water. EFSA Journal, 2010.', 'https://doi.org/10.2903/j.efsa.2010.1459'],
        ['Killer SC, Blannin AK, Jeukendrup AE. No evidence of dehydration with moderate daily coffee intake. PLoS ONE, 2014.', 'https://doi.org/10.1371/journal.pone.0084154']
      ],
      related: ['a-garrafa-que-acompanha-o-caminho', 'caminhar-sem-relogio-no-domingo-de-manha', 'um-kit-enxuto-para-academia'],
      products: ['p-nov26-corpo-5', 'p-ed-ritual-2']
    },
    {
      slug: 'guia-do-cha', pillar: 'Ritual', category: 'LifestyleApplication', health: true,
      name: 'O chá certo', card: 'Dormir, acalmar, digerir, focar: escolha o momento e veja o chá, a medida, a temperatura e o tempo.',
      title: 'Guia do chá: qual chá tomar para dormir, ansiedade e digestão | LAVI',
      desc: 'Escolha como quer se sentir e descubra o chá indicado, com quantidade, temperatura da água e tempo de infusão. Camomila, melissa, hortelã, gengibre, chá verde e mais.',
      h1: 'O chá certo',
      intro: 'Escolha o que você procura agora, se é dormir, acalmar, fazer a digestão ou ganhar foco, e veja o chá que combina com o momento, com a medida, a temperatura da água e o tempo de infusão.',
      body: [
        '## Por que a temperatura importa',
        'Chá de folha e chá de erva não pedem a mesma água. Os chás feitos da Camellia sinensis, a planta do chá verde e do chá preto, ficam amargos quando a água está quente demais ou quando passam do tempo. O verde prefere água entre 70 e 80 °C, que é a água fervida descansando uns três minutos. Já as ervas, como camomila, melissa e hortelã, aguentam água quase fervente e pedem a xícara tampada durante a infusão, para não perder os óleos aromáticos no vapor.',
        'Raízes e cascas são outro caso. O gengibre rende mais fervido junto com a água por alguns minutos, o preparo que se chama decocção.',
        '## A camomila, em especial',
        'É o chá mais pedido do Brasil por bons motivos: é suave, barato, fácil de achar e tem uma tradição longa de uso para relaxar e para o estômago. A Agência Europeia de Medicamentos reconhece a camomila como planta de uso tradicional para pequenos desconfortos digestivos. O efeito sobre o sono é mais modesto do que a fama sugere, e os estudos são pequenos. Mesmo assim, o ritual conta: uma xícara quente meia hora antes de deitar, longe das telas, já avisa o corpo de que o dia acabou.',
        'Para render, use uma colher de sopa de flores secas para uma xícara de 200 ml, água quase fervendo e de cinco a dez minutos com a xícara tampada. Sachês funcionam, mas costumam ser mais fracos; nesse caso, use dois.',
        '## Medidas e cuidados',
        'As medidas do guia seguem as faixas usuais dos formulários de fitoterápicos, como o da Farmacopeia Brasileira, e servem para o consumo de rotina, de uma a três xícaras por dia. Chá de erva é natural, mas isso não quer dizer inofensivo em qualquer quantidade. Gestantes, lactantes, crianças pequenas e quem usa remédio de uso contínuo, sobretudo calmantes, anticoagulantes e remédios para pressão, devem conversar com um médico antes de transformar um chá em hábito diário.',
        'E vale a regra de ouro: se você quer dormir, deixe o chá verde, o mate e o chá preto para antes das 16h. Os três têm cafeína.'
      ],
      faq: [
        ['Qual o melhor chá para dormir?', 'A camomila é a escolha mais tradicional, seguida da melissa e da passiflora. Tome de 30 a 60 minutos antes de deitar e evite chás com cafeína, como verde, preto e mate, depois das 16h.'],
        ['Qual chá ajuda na ansiedade?', 'Melissa, camomila e capim-santo são calmantes leves de uso tradicional. Podem ajudar a desacelerar no fim do dia, mas não tratam ansiedade. Se os sintomas atrapalham a sua rotina, procure um profissional de saúde.'],
        ['Como fazer chá de camomila do jeito certo?', 'Uma colher de sopa de flores secas para 200 ml de água quase fervente, com a xícara tampada por 5 a 10 minutos. Coe e beba morno.'],
        ['Qual chá é bom para a digestão?', 'Hortelã-pimenta, erva-doce e gengibre são os mais usados depois das refeições. Quem tem refluxo deve evitar a hortelã, que pode piorar a azia.'],
        ['Chá verde tem cafeína?', 'Tem, em geral bem menos que uma xícara de café coado. Por isso funciona de manhã e no começo da tarde, para foco, e não é indicado perto da hora de dormir.']
      ],
      sources: [
        ['European Medicines Agency (EMA). Matricariae flos: herbal medicinal product (monografia da camomila).', 'https://www.ema.europa.eu/en/medicines/herbal/matricariae-flos'],
        ['Anvisa. Formulário de Fitoterápicos da Farmacopeia Brasileira, 2ª edição.', 'https://www.gov.br/anvisa/pt-br/assuntos/farmacopeia/formulario-fitoterapico']
      ],
      related: ['cha-da-tarde-sem-cerimonia', 'a-pausa-da-tarde-na-varanda', 'o-descanso-que-nao-cabe-num-aplicativo'],
      products: ['p-ed-ritual-2', 'p-chaleira-ganso', 'p-xicara-maresia']
    },
    {
      slug: 'teste-tipo-de-pele', pillar: 'Corpo', category: 'HealthApplication', health: true,
      name: 'Teste de tipo de pele', card: 'Seis perguntas para descobrir se a sua pele é oleosa, seca, mista, normal ou sensível, com uma rotina curta.',
      title: 'Teste de tipo de pele: descubra o seu e monte a rotina de skincare | LAVI',
      desc: 'Responda 6 perguntas e descubra se a sua pele é oleosa, seca, mista, normal ou sensível. No fim, uma rotina simples de manhã e de noite, sem marca e sem exagero.',
      h1: 'Qual é o seu tipo de pele',
      intro: 'Seis perguntas rápidas sobre como a sua pele se comporta no dia a dia. No fim, você vê o tipo mais provável e uma rotina curta para a manhã e para a noite, com o que cada passo faz.',
      body: [
        '## Os cinco tipos, em poucas linhas',
        'A classificação mais usada divide a pele em normal, seca, oleosa e mista, com a sensibilidade como uma característica que pode aparecer junto de qualquer uma delas. A pele oleosa produz mais sebo e brilha no rosto todo. A seca produz pouco e tende a repuxar e descamar. A mista junta as duas coisas: brilho na zona T, que é a testa, o nariz e o queixo, e bochechas normais ou secas. A normal fica confortável a maior parte do tempo. E a sensível reage com ardor, vermelhidão ou coceira a produtos, ao sol ou ao calor.',
        'O tipo de pele muda com a idade, com os hormônios, com a estação e até com a mudança de cidade. Quem se muda de Salvador para Curitiba costuma notar a diferença no primeiro inverno. Por isso vale refazer o teste de tempos em tempos.',
        '## Rotina curta funciona melhor',
        'Uma rotina boa tem três passos de manhã e dois ou três à noite. Limpar, hidratar e proteger do sol resolve a maior parte do que a pele precisa. Ativos como ácidos, vitamina C e retinoides entram depois, um de cada vez, para você saber o que está funcionando e o que está irritando.',
        'O passo que não pode faltar é o protetor solar. A Sociedade Brasileira de Dermatologia recomenda FPS 30 ou mais, todos os dias, e reaplicação a cada duas horas quando houver exposição ao sol. É o produto que mais pesa no envelhecimento da pele e na prevenção do câncer de pele, e vale escolher uma textura de que você goste, porque é essa que vai sair do armário.',
        '## Quando o teste não basta',
        'Um questionário ajuda a dar nome ao que você já percebe no espelho, mas não substitui um dermatologista. Acne persistente, manchas que mudam de cor ou de tamanho, coceira que não passa e vermelhidão constante pedem avaliação de perto. E remédios para acne, como a isotretinoína, ou ácidos em concentração alta só devem ser usados com acompanhamento médico.',
        'Por fim, uma regra que vale para qualquer tipo: produto novo entra sozinho. Teste por alguns dias numa área pequena, como a lateral do pescoço, e só depois leve para o rosto inteiro.'
      ],
      faq: [
        ['Como saber meu tipo de pele em casa?', 'Lave o rosto com um sabonete suave, seque e espere uma hora sem passar nada. Brilho no rosto todo indica pele oleosa; só na testa, no nariz e no queixo, pele mista; sensação de repuxar, pele seca; e conforto sem brilho, pele normal.'],
        ['Qual é a rotina de skincare básica?', 'De manhã: limpeza suave, hidratante e protetor solar FPS 30 ou mais. À noite: limpeza e hidratante. Ativos como ácidos e retinoides entram depois, um de cada vez.'],
        ['Pele oleosa precisa de hidratante?', 'Precisa. Um hidratante leve, em gel ou fluido e sem óleo, ajuda a equilibrar a pele. Ficar sem hidratar e lavar o rosto muitas vezes pode piorar a oleosidade.'],
        ['Pele mista usa produto de pele oleosa ou de pele seca?', 'Em geral, produtos leves no rosto todo, com algum cuidado extra onde precisa: um ativo para oleosidade só na zona T ou um hidratante mais rico só nas bochechas.'],
        ['Preciso passar protetor solar em dia nublado?', 'Sim. Boa parte da radiação ultravioleta atravessa as nuvens. A Sociedade Brasileira de Dermatologia recomenda protetor com FPS 30 ou mais todos os dias.']
      ],
      sources: [
        ['Sociedade Brasileira de Dermatologia (SBD). Como prevenir: fotoproteção.', 'https://www.sbd.org.br/como-prevenir/'],
        ['Baumann L. Understanding and treating various skin types: the Baumann Skin Type Indicator. Dermatologic Clinics, 2008.', 'https://doi.org/10.1016/j.det.2008.03.007']
      ],
      related: ['um-lugar-para-cuidar-das-maos', 'o-banho-termina-na-toalha', 'como-escolher-um-espelho-de-bancada'],
      products: ['p-toalha-egipcio', 'p-nov26-corpo-4', 'p-sabonete-glicerina']
    },
    {
      slug: 'calorias-e-metabolismo-basal', pillar: 'Corpo', category: 'HealthApplication', health: true,
      name: 'Calorias e metabolismo basal', card: 'Taxa metabólica basal pela fórmula de Mifflin-St Jeor, gasto do dia e uma faixa de proteína.',
      title: 'Calculadora de calorias e metabolismo basal (TMB) | LAVI',
      desc: 'Calcule sua taxa metabólica basal pela fórmula de Mifflin-St Jeor, o gasto calórico do dia e uma faixa de proteína pelo seu peso. Com IMC como apoio.',
      h1: 'Calorias e metabolismo basal',
      intro: 'Uma calculadora para entender quanta energia o seu corpo usa num dia comum, em repouso e com a rotina que você tem. O resultado serve de referência para comer bem e com regularidade, sem precisar contar cada caloria.',
      body: [
        '## O que é metabolismo basal',
        'Mesmo parado, o corpo gasta energia o tempo todo para respirar, manter a temperatura, bombear sangue e renovar células. Essa energia mínima é a taxa metabólica basal, a TMB. Em quem leva uma vida mais sentada, ela responde por algo entre 60% e 70% de tudo o que se gasta no dia. O resto vem da digestão e, principalmente, do movimento: andar, subir escada, carregar sacola, treinar.',
        'Medir a TMB exige aparelho e laboratório. No dia a dia, usamos equações que estimam o valor a partir de sexo, idade, peso e altura. A calculadora usa a de Mifflin-St Jeor, publicada em 1990 e apontada por uma revisão da Associação Americana de Dietética como a mais precisa entre as fórmulas simples para adultos. Para mulheres, a conta é 10 × peso + 6,25 × altura − 5 × idade − 161. Para homens, troca-se o −161 por +5.',
        '## Do repouso ao dia inteiro',
        'Para chegar ao gasto do dia, multiplicamos a TMB por um fator de atividade, que vai de 1,2 para quem passa o dia sentado e quase não se exercita até 1,9 para quem treina pesado e tem um trabalho físico. É a parte mais imprecisa da conta, porque a maioria das pessoas superestima o quanto se mexe. Na dúvida, escolha o nível de baixo.',
        'O número final é uma estimativa com margem de erro de cerca de 10% para mais ou para menos. Serve como ponto de partida, e não como meta a cumprir com balança de cozinha.',
        '## Proteína e IMC, como apoio',
        'A calculadora também mostra uma faixa de proteína. A referência mínima para adultos saudáveis é de 0,8 g por quilo por dia. Quem treina força com regularidade costuma se beneficiar de 1,4 a 2,0 g por quilo, segundo a Sociedade Internacional de Nutrição Esportiva. Na prática, isso é ter uma boa fonte de proteína em cada refeição: ovos, feijão, iogurte, peixe, frango, tofu.',
        'O IMC aparece no fim, de propósito. É uma medida útil para estudos com milhares de pessoas, mas diz pouco sobre um corpo específico, porque não separa músculo de gordura nem considera onde a gordura está. Se o objetivo é mudar de peso, ganhar massa ou cuidar de uma condição de saúde, a melhor ferramenta continua sendo uma conversa com nutricionista.'
      ],
      faq: [
        ['Como calcular a taxa metabólica basal?', 'Pela fórmula de Mifflin-St Jeor: para mulheres, 10 × peso (kg) + 6,25 × altura (cm) − 5 × idade − 161; para homens, a mesma conta com +5 no lugar de −161. Uma mulher de 30 anos, 60 kg e 1,65 m tem TMB de cerca de 1.320 kcal.'],
        ['Qual a diferença entre TMB e gasto calórico diário?', 'A TMB é o que o corpo gasta em repouso total. O gasto diário soma a isso o movimento e a digestão, e é estimado multiplicando a TMB por um fator de atividade entre 1,2 e 1,9.'],
        ['Quanta proteína devo comer por dia?', 'A referência mínima para adultos é de 0,8 g por quilo de peso. Quem treina força com regularidade costuma usar de 1,4 a 2,0 g por quilo. Distribuir ao longo das refeições ajuda.'],
        ['O IMC é confiável?', 'Para populações, sim; para uma pessoa, é limitado. Ele não diferencia músculo de gordura, então atletas podem aparecer com sobrepeso e pessoas com pouca massa muscular podem parecer saudáveis.'],
        ['A calculadora serve para emagrecer?', 'Ela mostra uma referência de gasto, e não um plano. Para perder ou ganhar peso com segurança, o ideal é montar a estratégia com nutricionista, considerando a sua rotina e a sua saúde.']
      ],
      sources: [
        ['Mifflin MD, St Jeor ST et al. A new predictive equation for resting energy expenditure in healthy individuals. American Journal of Clinical Nutrition, 1990.', 'https://doi.org/10.1093/ajcn/51.2.241'],
        ['Frankenfield D, Roth-Yousey L, Compher C. Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults. Journal of the American Dietetic Association, 2005.', 'https://doi.org/10.1016/j.jada.2005.02.005'],
        ['Jäger R. et al. International Society of Sports Nutrition Position Stand: protein and exercise. JISSN, 2017.', 'https://doi.org/10.1186/s12970-017-0177-8'],
        ['Organização Mundial da Saúde. Body mass index (BMI).', 'https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index']
      ],
      related: ['um-almoco-de-domingo-sem-pressa', 'a-feira-de-sabado-com-uma-lista-curta', 'um-kit-enxuto-para-academia'],
      products: ['p-tabua-teca', 'p-nov26-corpo-5']
    },
    {
      slug: 'jejum-intermitente', pillar: 'Ritual', category: 'HealthApplication', health: true,
      name: 'Janela de jejum', card: 'Início e fim da janela nos protocolos 12:12, 14:10 e 16:8, com cronômetro no seu aparelho.',
      title: 'Calculadora de jejum intermitente: janela 12:12, 14:10 e 16:8 | LAVI',
      desc: 'Calcule a janela de jejum e de alimentação nos protocolos 12:12, 14:10 e 16:8 a partir da última refeição, com um cronômetro que roda só no seu aparelho.',
      h1: 'Janela de jejum',
      intro: 'Escolha o protocolo e a hora da última refeição, e veja quando a janela de alimentação abre e fecha. Se quiser, ligue o cronômetro: ele roda só neste aparelho e continua contando mesmo se você fechar a página.',
      body: [
        '## O que muda de um protocolo para outro',
        'O jejum intermitente organiza o dia em duas partes: um período sem comer e uma janela em que as refeições acontecem. No 12:12, são doze horas de cada lado, o que, para muita gente, já é a rotina natural de quem janta às oito da noite e toma café às oito da manhã. No 14:10, a janela de comer encolhe para dez horas. No 16:8, o mais conhecido, ficam oito horas para as refeições, por exemplo do meio-dia às oito da noite.',
        'Durante o jejum valem água, café sem açúcar e chá sem açúcar. Leite, suco e qualquer alimento quebram o jejum.',
        '## O que a ciência diz, sem exagero',
        'As revisões mais sérias, como a publicada no New England Journal of Medicine em 2019 por Rafael de Cabo e Mark Mattson, mostram efeitos interessantes em estudos com animais e resultados mais modestos em pessoas. Quando o jejum ajuda a perder peso, o motivo principal costuma ser o mais simples: com menos horas para comer, a pessoa acaba comendo menos. Num estudo chinês de 2022, publicado na mesma revista, comer numa janela de oito horas com as mesmas calorias deu resultado parecido com o de só reduzir as calorias.',
        'O lado bom, para quem gosta, é a estrutura. Fechar a cozinha depois do jantar acaba com o lanche das onze da noite, e o café da manhã mais tarde pode deixar a manhã mais leve. Por isso a Lavi trata a janela como um ritual de horário, sem promessa de dieta.',
        '## Como começar sem sofrer',
        'Comece pelo 12:12 por uma ou duas semanas e só aumente se estiver confortável. Mantenha as refeições da janela completas, com proteína, verdura e comida de verdade, porque compensar com ultraprocessados desfaz o propósito. Dormir bem ajuda: boa parte do jejum acontece durante o sono.',
        'O jejum não é para todo mundo. Gestantes, lactantes, menores de 18 anos, pessoas com histórico de transtorno alimentar e quem usa insulina ou remédio para diabetes não devem fazer jejum sem acompanhamento médico. Tontura, dor de cabeça forte ou irritação constante são sinais para parar.'
      ],
      faq: [
        ['Como funciona o jejum 16:8?', 'São 16 horas sem comer e uma janela de 8 horas para as refeições. Se a última refeição for às 20h, a janela seguinte abre ao meio-dia e fecha às 20h.'],
        ['O que posso tomar durante o jejum?', 'Água, café e chá sem açúcar. Leite, suco, refrigerante comum e qualquer alimento quebram o jejum.'],
        ['Qual protocolo é melhor para começar?', 'O 12:12, que costuma coincidir com a rotina de quem não belisca à noite. Depois de uma ou duas semanas, dá para testar o 14:10 e, se fizer sentido, o 16:8.'],
        ['Jejum intermitente emagrece?', 'Pode ajudar, principalmente porque reduz as horas em que se come. Em estudos, o resultado costuma ser parecido com o de uma dieta com as mesmas calorias, sem vantagem grande.'],
        ['Quem não deve fazer jejum intermitente?', 'Gestantes, lactantes, menores de 18 anos, pessoas com histórico de transtorno alimentar e quem usa insulina ou remédio para diabetes, a não ser com acompanhamento médico.']
      ],
      sources: [
        ['de Cabo R, Mattson MP. Effects of Intermittent Fasting on Health, Aging, and Disease. New England Journal of Medicine, 2019.', 'https://doi.org/10.1056/NEJMra1905136'],
        ['Liu D. et al. Calorie Restriction with or without Time-Restricted Eating in Weight Loss. New England Journal of Medicine, 2022.', 'https://doi.org/10.1056/NEJMoa2114833']
      ],
      related: ['o-cafe-passado-antes-de-abrir-o-telefone', 'a-mesa-da-manha-de-segunda', 'a-feira-de-sabado-com-uma-lista-curta'],
      products: ['p-hario-v60', 'p-chaleira-ganso', 'p-nov26-corpo-5']
    },
    {
      slug: 'periodo-fertil', pillar: 'Corpo', category: 'HealthApplication', health: true,
      name: 'Período fértil e ciclo', card: 'Estimativa do período fértil, da ovulação e das próximas menstruações. Nada é salvo nem enviado.',
      title: 'Calculadora de período fértil e ciclo menstrual | LAVI',
      desc: 'Estime o período fértil, o dia provável da ovulação e a próxima menstruação. O cálculo acontece só no seu aparelho: nada é salvo nem enviado.',
      h1: 'Período fértil e ciclo',
      intro: 'Informe o primeiro dia da última menstruação e a duração média do seu ciclo para ver uma estimativa do período fértil, da ovulação e das próximas menstruações. A conta acontece só no seu navegador. Nada é salvo nem enviado.',
      body: [
        '## Como a conta é feita',
        'O ciclo menstrual começa no primeiro dia da menstruação e termina na véspera da próxima. A ovulação, quando o ovário libera um óvulo, costuma acontecer cerca de 14 dias antes da menstruação seguinte. Essa fase final, chamada lútea, tende a ser a mais estável. A primeira metade do ciclo é a que varia mais, e é por isso que ciclos de 26 e de 32 dias têm ovulações em dias tão diferentes.',
        'A calculadora parte do primeiro dia da sua última menstruação, soma a duração do ciclo para estimar a próxima e volta 14 dias para chegar à ovulação provável. O período fértil cobre os cinco dias anteriores à ovulação e o próprio dia, que é o tempo que os espermatozoides conseguem sobreviver no corpo, com um dia extra de margem depois. Essa janela de seis dias foi descrita num estudo clássico de Allen Wilcox e colegas, publicado em 1995 no New England Journal of Medicine.',
        '## Por que é só uma estimativa',
        'Poucas pessoas têm ciclos de exatamente 28 dias todo mês. Estresse, viagem, doença, mudança de peso, amamentação e a fase da vida mexem no calendário. Na adolescência e perto da menopausa, a variação é ainda maior. Num mesmo mês, a ovulação pode adiantar ou atrasar alguns dias, e às vezes nem acontece.',
        'Por isso, a tabelinha tem uma taxa de falha alta quando usada para evitar gravidez. Para isso existem métodos muito mais seguros, como DIU, implante, pílula e camisinha, e a escolha deve ser feita com um ginecologista. Para quem está tentando engravidar, a estimativa ajuda a planejar, e os testes de ovulação de farmácia ou a observação do muco cervical deixam a previsão mais precisa.',
        '## Quando procurar um médico',
        'Vale marcar consulta se os ciclos forem muito curtos, com menos de 21 dias, ou muito longos, com mais de 35; se a menstruação sumir por três meses sem gravidez; se o sangramento for muito intenso ou se houver dor forte. Para quem tenta engravidar há mais de um ano, ou há seis meses depois dos 35, também é hora de conversar com um especialista.',
        'Sobre privacidade: esta página não guarda nem envia o que você digita. Ao fechar ou recarregar a página, os dados somem.'
      ],
      faq: [
        ['Como calcular o período fértil?', 'Some a duração do seu ciclo ao primeiro dia da última menstruação para estimar a próxima. A ovulação provável fica 14 dias antes dessa data, e o período fértil vai de cinco dias antes da ovulação até um dia depois.'],
        ['Quantos dias depois da menstruação vem o período fértil?', 'Depende da duração do ciclo. Num ciclo de 28 dias, a ovulação provável fica 14 dias depois do início da menstruação, e o período fértil vai mais ou menos do 10º ao 16º dia do ciclo, contando o primeiro dia da menstruação como dia 1.'],
        ['A tabelinha funciona como método contraceptivo?', 'Não é confiável. Os ciclos variam e a ovulação pode mudar de data, então a taxa de falha é alta. Para evitar gravidez, converse com um ginecologista sobre métodos seguros.'],
        ['A calculadora funciona com ciclo irregular?', 'Ela mostra uma estimativa, mas com ciclos irregulares a margem de erro é grande. Testes de ovulação e acompanhamento médico dão uma resposta mais precisa.'],
        ['Meus dados ficam salvos?', 'Não. O cálculo acontece só no seu navegador; nada é gravado no aparelho nem enviado para a Lavi.']
      ],
      sources: [
        ['Wilcox AJ, Weinberg CR, Baird DD. Timing of Sexual Intercourse in Relation to Ovulation. New England Journal of Medicine, 1995.', 'https://doi.org/10.1056/NEJM199512073332301'],
        ['Organização Mundial da Saúde. Family Planning: A Global Handbook for Providers, edição de 2022.', 'https://www.who.int/publications/i/item/9780999203705']
      ],
      related: ['o-descanso-que-nao-cabe-num-aplicativo', 'um-canto-para-desacelerar-depois-da-rua', 'a-semana-que-cabe-num-caderno'],
      products: ['p-oleo-lavanda', 'p-nov26-corpo-2']
    },
    {
      slug: 'timer-pomodoro', pillar: 'Ritual', category: 'UtilitiesApplication', health: false,
      name: 'Timer Pomodoro', card: 'Foco de 25 minutos, pausas curtas e longas, ciclos ajustáveis e som opcional.',
      title: 'Timer Pomodoro online, com ciclos ajustáveis | LAVI',
      desc: 'Um timer Pomodoro simples e silencioso: 25 minutos de foco, pausas curtas e longas, ciclos ajustáveis e som opcional. Funciona no navegador, sem cadastro.',
      h1: 'Timer Pomodoro',
      intro: 'Vinte e cinco minutos de foco, cinco de pausa e uma pausa longa a cada quatro rodadas. Ajuste os tempos como quiser, ligue o som se precisar de um aviso e deixe a aba aberta enquanto trabalha.',
      body: [
        '## De onde vem o método',
        'A técnica foi criada pelo italiano Francesco Cirillo no fim dos anos 1980, quando ele era estudante e usava um timer de cozinha em formato de tomate, pomodoro em italiano, para conseguir estudar. A regra é curta: escolha uma tarefa, trabalhe nela por 25 minutos sem interrupção, faça uma pausa de 5 minutos e, a cada quatro rodadas, descanse de 15 a 30 minutos.',
        'O tempo em si importa menos do que o combinado com você mesmo. Durante os 25 minutos, a tarefa é uma só. Se surgir outra ideia, anote num papel e volte. Se alguém interromper, a rodada recomeça. Parece rígido, mas é justamente isso que tira a decisão do caminho: você não precisa decidir a cada cinco minutos se continua ou se abre o e-mail.',
        '## Ajustando ao seu ritmo',
        'Vinte e cinco minutos funcionam bem para tarefas chatas ou para quem está voltando a se concentrar depois de um período disperso. Para trabalho mais profundo, como escrever, programar ou estudar algo difícil, muita gente prefere blocos de 45 ou 50 minutos com pausas de 10. O timer deixa você mudar os três tempos e o número de rodadas até a pausa longa.',
        'A pausa também faz parte do método. Levante, olhe pela janela, beba água, alongue o pescoço. Ficar no celular durante a pausa costuma emendar numa distração mais longa do que o planejado.',
        '## Um ambiente que ajuda',
        'Mesa limpa, uma luz boa e o celular fora do alcance da mão rendem mais do que qualquer aplicativo. O som do timer é opcional e baixo de propósito; se você trabalha perto de outras pessoas, deixe desligado e acompanhe o tempo pelo título da aba.',
        'Os ajustes que você escolher ficam guardados só neste navegador, para estarem prontos na próxima vez.'
      ],
      faq: [
        ['O que é a técnica Pomodoro?', 'Um método de foco criado por Francesco Cirillo: 25 minutos de trabalho numa única tarefa, 5 minutos de pausa e uma pausa longa de 15 a 30 minutos a cada quatro rodadas.'],
        ['Posso mudar o tempo do Pomodoro?', 'Pode. No timer da Lavi você ajusta o foco, a pausa curta, a pausa longa e quantas rodadas fazer antes da pausa longa.'],
        ['O timer funciona com a aba em segundo plano?', 'Funciona. A contagem usa o relógio do aparelho, então continua certa mesmo se você trocar de aba, e o tempo restante aparece no título da aba.'],
        ['O que fazer na pausa do Pomodoro?', 'Algo que descanse a cabeça e os olhos: levantar, beber água, alongar, olhar para longe. Evite começar outra tarefa ou entrar nas redes sociais.']
      ],
      sources: [
        ['Cirillo F. The Pomodoro Technique (site oficial do método).', 'https://www.pomodorotechnique.com/']
      ],
      related: ['um-canto-para-trabalhar', 'a-semana-que-cabe-num-caderno', 'a-pausa-da-tarde-na-varanda'],
      products: ['p-nov26-casa-10', 'p-ed-casa-3', 'p-nov26-corpo-5']
    },
    {
      slug: 'respiracao-guiada', pillar: 'Corpo', category: 'HealthApplication', health: true, extra: true,
      name: 'Respiração guiada', card: 'Um círculo que guia a respiração 4-7-8, quadrada ou coerente, no ritmo certo.',
      title: 'Respiração guiada: 4-7-8, respiração quadrada e coerente | LAVI',
      desc: 'Um círculo que guia a respiração no ritmo certo: técnica 4-7-8 para dormir, respiração quadrada para recuperar o foco e respiração coerente para acalmar.',
      h1: 'Respiração guiada',
      intro: 'Escolha uma técnica, aperte começar e acompanhe o círculo: ele cresce na inspiração, para nas pausas e diminui na expiração. De três a cinco minutos já bastam.',
      body: [
        '## Por que a respiração acalma',
        'Respirar é uma das poucas funções automáticas do corpo que também dá para controlar de propósito. Quando a expiração fica mais longa que a inspiração, ou quando o ritmo desacelera para umas seis respirações por minuto, o sistema nervoso parassimpático, responsável pelo modo de descanso, tende a ganhar espaço. O coração desacelera um pouco e a sensação de alerta diminui.',
        '## As três técnicas',
        'A 4-7-8 foi popularizada pelo médico americano Andrew Weil: inspire pelo nariz contando até quatro, segure o ar até sete e solte pela boca, devagar, até oito. A expiração longa é o coração da técnica. Comece com quatro ciclos e, se sentir tontura, volte a respirar normalmente. Muita gente usa na cama, antes de dormir.',
        'A respiração quadrada divide o ciclo em quatro tempos iguais: inspira, segura, expira, segura, quatro segundos cada. É usada no treinamento de militares e de atletas porque é fácil de lembrar e ajuda a recuperar o foco antes de uma situação tensa, como uma apresentação ou uma conversa difícil.',
        'A respiração coerente é a mais simples: inspirar por cerca de cinco segundos e meio e expirar pelo mesmo tempo, sem pausas, o que dá umas cinco ou seis respirações por minuto. Estudos sobre variabilidade da frequência cardíaca, como os de Paul Lehrer, mostram que esse ritmo lento costuma produzir o maior efeito no equilíbrio entre os sistemas de alerta e de descanso.',
        '## Como praticar',
        'Sente-se ou deite-se numa posição confortável, solte os ombros e, se der, respire pelo nariz. Não force o ar: a ideia é encher a barriga antes do peito, sem esforço. Cinco minutos por dia, sempre no mesmo horário, criam um hábito melhor do que meia hora de vez em quando.',
        'Quem tem asma, doença pulmonar ou cardíaca, ou está grávida, deve evitar as pausas longas sem orientação. Se sentir falta de ar, formigamento ou tontura, pare e respire normalmente. A respiração guiada ajuda a atravessar um momento de tensão, mas não substitui tratamento para ansiedade.'
      ],
      faq: [
        ['Como fazer a respiração 4-7-8?', 'Inspire pelo nariz contando até 4, segure o ar contando até 7 e solte pela boca, devagar, contando até 8. Repita quatro vezes no começo.'],
        ['O que é respiração quadrada?', 'Uma técnica em quatro tempos iguais: inspirar, segurar, expirar e segurar, quatro segundos cada. Ajuda a recuperar o foco em momentos de tensão.'],
        ['Quanto tempo devo praticar?', 'De três a cinco minutos já fazem diferença. O hábito diário vale mais do que sessões longas e espaçadas.'],
        ['Respirar devagar ajuda a dormir?', 'Pode ajudar a desacelerar antes de deitar. A 4-7-8 e a respiração coerente são as mais usadas na hora de dormir.']
      ],
      sources: [
        ['Zaccaro A. et al. How Breath-Control Can Change Your Life: A Systematic Review on Psycho-Physiological Correlates of Slow Breathing. Frontiers in Human Neuroscience, 2018.', 'https://doi.org/10.3389/fnhum.2018.00353'],
        ['Lehrer PM, Gevirtz R. Heart rate variability biofeedback: how and why does it work? Frontiers in Psychology, 2014.', 'https://doi.org/10.3389/fpsyg.2014.00756']
      ],
      related: ['um-canto-para-desacelerar-depois-da-rua', 'o-descanso-que-nao-cabe-num-aplicativo', 'caminhar-sem-relogio-no-domingo-de-manha'],
      products: ['p-vela-gengibre', 'p-oleo-lavanda', 'p-nov26-corpo-2']
    },
    {
      slug: 'cafe-v60', pillar: 'Ritual', category: 'LifestyleApplication', health: false, extra: true,
      name: 'Café no V60', card: 'Gramas de café, água de cada despejo e um timer passo a passo para o coado.',
      title: 'Calculadora de café V60: proporção de café e água com timer | LAVI',
      desc: 'Calcule quantos gramas de café e quantos ml de água usar no V60, escolha a proporção e siga os passos cronometrados, da pré-infusão à última gota.',
      h1: 'Café coado no V60',
      intro: 'Diga quanta água quer passar e a proporção que prefere, e a calculadora devolve os gramas de café, a água de cada despejo e um timer passo a passo. Funciona com o Hario V60 02 e com outros coadores cônicos.',
      body: [
        '## A proporção é a base',
        'Café coado bom começa na balança. A medida em colheres varia demais conforme a moagem e a torra, e o peso não. A proporção mais usada em casa fica entre 1 grama de café para 15 e para 17 gramas de água. Em 1:15, o café sai mais encorpado e intenso; em 1:17, mais leve e aberto. A Specialty Coffee Association usa como referência 55 gramas de café por litro de água, o que dá cerca de 1:18, e muitos baristas preferem um pouco mais forte. Comece em 1:16 e ajuste ao seu gosto.',
        'Um detalhe que pouca gente lembra: o pó retém água, cerca de duas vezes o próprio peso. Para 500 ml de água e 31 g de café, sobram uns 440 ml na jarra.',
        '## Água, moagem e tempo',
        'A água deve estar entre 92 e 96 °C, que é a chaleira desligada há uns trinta segundos depois de ferver. Água fervendo puxa amargor; água morna deixa o café ralo e azedo. A moagem para o V60 é média-fina, parecida com sal refinado.',
        'O tempo total é o melhor indicador de que a moagem está certa. Para 250 a 500 ml de água, a última gota deve cair entre dois minutos e meio e três minutos e meio. Se passar disso, o café tende a amargar: moa mais grosso. Se acabar muito rápido e o gosto ficar azedo ou aguado, moa mais fino.',
        '## Por que a pré-infusão',
        'O primeiro despejo, com o dobro do peso do café em água, serve para molhar todo o pó e deixar escapar o gás carbônico da torra. É a hora em que o café cresce no coador. Esperar uns 45 segundos antes de continuar deixa a extração mais uniforme, e uma girada leve no coador ajuda a encharcar os pontos secos.',
        'A sequência do timer segue o método popularizado pelo barista inglês James Hoffmann: pré-infusão, um despejo até 60% da água, outro até o total e uma girada final para assentar a cama de café. Escalde o filtro de papel antes, para tirar o gosto de papel e aquecer o coador e a jarra.'
      ],
      faq: [
        ['Qual a proporção de café e água no V60?', 'Entre 1:15 e 1:17, ou seja, 1 grama de café para 15 a 17 ml de água. Para 500 ml de água em 1:16, use cerca de 31 g de café.'],
        ['Quantos gramas de café para uma xícara?', 'Para uma caneca com 250 ml de água, use de 14,5 a 16,5 g de café, conforme a intensidade que você preferir.'],
        ['Qual a temperatura da água para café coado?', 'Entre 92 e 96 °C. Em casa, ferva a água e espere uns 30 segundos antes de começar.'],
        ['Por que meu café coado fica amargo?', 'As causas mais comuns são moagem fina demais, água muito quente ou preparo longo. Tente moer mais grosso e veja se o preparo termina entre 2min30 e 3min30.'],
        ['Qual a moagem certa para o V60?', 'Média-fina, parecida com sal refinado. Ajuste pelo tempo: se o café demora a escoar, moa mais grosso; se escoa rápido demais, mais fino.']
      ],
      sources: [
        ['Specialty Coffee Association. Coffee Standards (Golden Cup: 55 g/L ± 10%, água a 93 °C ± 3).', 'https://sca.coffee/research/coffee-standards'],
        ['Hoffmann J. The Ultimate V60 Technique (vídeo).', 'https://www.youtube.com/watch?v=AI4ynXzkSQo']
      ],
      related: ['o-cafe-passado-antes-de-abrir-o-telefone', 'um-cafe-para-receber-alguem', 'a-mesa-da-manha-de-segunda'],
      products: ['p-hario-v60', 'p-chaleira-ganso', 'p-xicara-maresia']
    }
  ];
  const BY_SLUG = Object.fromEntries(TOOLS.map(t => [t.slug, t]));

  // ---------- utilidades ----------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const clockStr = mins => { const m = ((Math.round(mins) % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
  const durStr = mins => { const h = Math.floor(mins / 60), m = Math.round(mins % 60); return h + 'h' + (m ? pad(m) : ''); };
  const nf = (v, d = 0) => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const parseTime = v => { const m = String(v || '').match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : null; };
  const num = v => { const x = parseFloat(String(v).replace(',', '.')); return Number.isFinite(x) ? x : NaN; };
  const hms = ms => { const s = Math.max(0, Math.round(ms / 1000)); return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60); };
  const ms2 = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); };
  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* */ } }
  };
  const todayKey = () => new Date().toLocaleDateString('sv-SE');
  let audioCtx = null;
  function chime(times = 2) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const notes = [880, 660, 990].slice(0, times);
      notes.forEach((f, i) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        const t0 = audioCtx.currentTime + i * 0.32;
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
        o.connect(g).connect(audioCtx.destination); o.start(t0); o.stop(t0 + 1);
      });
    } catch (e) { /* sem áudio */ }
  }
  function unlockAudio() { try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) { /* */ } }

  // ---------- peças de formulário ----------
  const seg = (name, legend, opts, checked, cls = '') => `
    <fieldset class="tl-field ${cls}"><legend class="tl-label">${legend}</legend><div class="tl-seg">
      ${opts.map(([v, l]) => `<label class="tl-opt"><input type="radio" name="${name}" value="${esc(v)}"${String(v) === String(checked) ? ' checked' : ''}><span>${l}</span></label>`).join('')}
    </div></fieldset>`;
  const numField = (id, label, o) => `
    <div class="tl-field"><label class="tl-label" for="${id}">${label}</label>
      <div class="tl-inputwrap"><input class="tl-input" id="${id}" name="${id}" type="number" inputmode="${o.step && o.step < 1 ? 'decimal' : 'numeric'}" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.value ?? ''}" autocomplete="off">${o.unit ? `<span class="tl-unit" aria-hidden="true">${o.unit}</span>` : ''}</div>
    </div>`;
  const selField = (id, label, opts, value) => `
    <div class="tl-field"><label class="tl-label" for="${id}">${label}</label>
      <select class="tl-input tl-select" id="${id}" name="${id}">${opts.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${l}</option>`).join('')}</select>
    </div>`;
  const timeField = (id, label, value) => `
    <div class="tl-field"><label class="tl-label" for="${id}">${label}</label>
      <input class="tl-input" id="${id}" name="${id}" type="time" value="${value}" step="300">
    </div>`;
  const radioVal = (root, name) => { const el = root.querySelector(`input[name="${name}"]:checked`); return el ? el.value : null; };
  function on(root, sel, ev, fn) { root.querySelectorAll(sel).forEach(el => el.addEventListener(ev, fn)); }

  // ---------- 1. Que horas dormir ----------
  const SLEEP_AGES = [
    ['Recém-nascidos (0 a 3 meses)', '14 a 17 h'], ['Bebês (4 a 11 meses)', '12 a 15 h'], ['1 a 2 anos', '11 a 14 h'], ['3 a 5 anos', '10 a 13 h'],
    ['6 a 13 anos', '9 a 11 h'], ['14 a 17 anos', '8 a 10 h'], ['18 a 25 anos', '7 a 9 h'], ['26 a 64 anos', '7 a 9 h'], ['65 anos ou mais', '7 a 8 h']
  ];
  const SLEEP_CHECK = [
    'Deitar e acordar no mesmo horário, inclusive no fim de semana',
    'Pegar luz do dia nos primeiros 30 minutos depois de acordar',
    'Último café umas seis horas antes de deitar',
    'Luz baixa e amarelada na última hora da noite',
    'Celular longe da cama, ou ao menos longe da mão',
    'Quarto escuro, silencioso e mais para fresco',
    'Jantar leve, duas a três horas antes de dormir',
    'Álcool longe da hora de deitar'
  ];
  function uiSleep() {
    return `
      <div class="tl-grid">
        <form class="tl-form" novalidate onsubmit="return false">
          ${seg('modo', 'Quero calcular', [['acordar', 'Preciso acordar às'], ['agora', 'Vou deitar agora']], 'acordar')}
          <div data-show="acordar">${timeField('sono-acordar', 'Hora de acordar', '07:00')}</div>
          ${selField('sono-latencia', 'Tempo para pegar no sono', [[5, '5 minutos'], [10, '10 minutos'], [15, '15 minutos'], [20, '20 minutos'], [30, '30 minutos']], 15)}
        </form>
        <div class="tl-out" aria-live="polite" aria-atomic="true" id="sono-out"></div>
      </div>
      <div class="tl-grid tl-grid-2 tl-sub">
        <div>
          <h3 class="tl-h3">Quantas horas de sono por idade</h3>
          <table class="tl-table"><caption class="sr-only">Horas de sono recomendadas por faixa etária, National Sleep Foundation (2015)</caption>
            <thead><tr><th scope="col">Idade</th><th scope="col">Recomendado</th></tr></thead>
            <tbody>${SLEEP_AGES.map(([a, h]) => `<tr><th scope="row">${a}</th><td>${h}</td></tr>`).join('')}</tbody>
          </table>
          <p class="tl-note">Fonte: National Sleep Foundation, 2015.</p>
        </div>
        <div>
          <h3 class="tl-h3">Checklist de higiene do sono</h3>
          <ul class="tl-check">${SLEEP_CHECK.map((c, i) => `<li><label><input type="checkbox" id="sono-c${i}"><span>${c}</span></label></li>`).join('')}</ul>
          <p class="tl-note">Escolha um item por vez e mantenha por duas semanas.</p>
        </div>
      </div>`;
  }
  function mountSleep(root) {
    const out = root.querySelector('#sono-out');
    const calc = () => {
      const mode = radioVal(root, 'modo');
      root.querySelector('[data-show="acordar"]').hidden = mode !== 'acordar';
      const lat = +root.querySelector('#sono-latencia').value;
      let rows = [], head = '';
      if (mode === 'acordar') {
        const wake = parseTime(root.querySelector('#sono-acordar').value);
        if (wake === null) { out.innerHTML = '<p class="tl-note">Informe a hora de acordar.</p>'; return; }
        head = `Para acordar às <strong>${clockStr(wake)}</strong>, deite-se às`;
        rows = [6, 5, 4].map(c => ({ c, t: wake - c * 90 - lat }));
      } else {
        const d = new Date(); const now = d.getHours() * 60 + d.getMinutes();
        head = `Deitando agora (${clockStr(now)}), programe o despertador para`;
        rows = [4, 5, 6].map(c => ({ c, t: now + lat + c * 90 }));
      }
      out.innerHTML = `
        <p class="tl-out-head">${head}</p>
        <ul class="tl-times">${rows.map(r => `
          <li class="tl-time${r.c === 5 ? ' is-best' : ''}">
            <span class="tl-time-v">${clockStr(r.t)}</span>
            <span class="tl-time-s">${r.c} ciclos · ${durStr(r.c * 90)} de sono</span>
            <span class="tl-time-b">${r.c === 5 ? 'Melhor para a maioria' : r.c === 6 ? 'Dentro do recomendado' : 'Abaixo do recomendado'}</span>
          </li>`).join('')}</ul>
        <p class="tl-note">Já descontados ${lat} minutos para pegar no sono. Ciclos de 90 minutos, em média.</p>`;
    };
    on(root, 'input, select', 'change', calc);
    on(root, '#sono-acordar', 'input', calc);
    calc();
  }

  // ---------- 2. Água ----------
  function uiWater() {
    return `
      <div class="tl-grid">
        <form class="tl-form" novalidate onsubmit="return false">
          ${numField('agua-peso', 'Seu peso', { min: 30, max: 250, step: 0.5, value: 65, unit: 'kg' })}
          ${selField('agua-ativ', 'Exercício no dia', [[0, 'Pouco ou nenhum'], [350, 'Leve, até 30 minutos'], [500, 'Moderado, 30 a 60 minutos'], [1000, 'Intenso, mais de 1 hora']], 0)}
          ${seg('agua-clima', 'Como está o tempo', [[0, 'Ameno'], [500, 'Quente ou abafado']], 0)}
          ${selField('agua-sit', 'Gestação ou amamentação', [[0, 'Não se aplica'], [300, 'Gestante'], [700, 'Amamentando']], 0)}
        </form>
        <div>
          <div class="tl-out" aria-live="polite" aria-atomic="true" id="agua-out"></div>
          <div class="tl-cups-box">
            <div class="tl-cups-head"><h3 class="tl-h3">Marcador de hoje</h3><button type="button" class="btn btn-ghost btn-sm" id="agua-zerar">Zerar</button></div>
            <div class="tl-cups" id="agua-cups" role="group" aria-label="Copos de 250 ml bebidos hoje"></div>
            <p class="tl-note" id="agua-count" aria-live="polite"></p>
          </div>
        </div>
      </div>`;
  }
  const CUP_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="cup-fill" d="M7.2 9h9.6l-1 11.2a1 1 0 0 1-1 .8H9.2a1 1 0 0 1-1-.8z"/><path class="cup-line" d="M5.5 3.5h13l-1.6 17a1.5 1.5 0 0 1-1.5 1.3H8.6a1.5 1.5 0 0 1-1.5-1.3z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  function mountWater(root) {
    const out = root.querySelector('#agua-out'), cupsEl = root.querySelector('#agua-cups'), countEl = root.querySelector('#agua-count');
    let goalCups = 8;
    const state = () => { const s = store.get('lavi-agua'); return s && s.date === todayKey() ? s : { date: todayKey(), count: 0 }; };
    const drawCups = () => {
      const s = state();
      const n = Math.max(goalCups, s.count);
      cupsEl.innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" class="tl-cup${i < s.count ? ' is-full' : ''}" data-i="${i + 1}" aria-pressed="${i < s.count}" aria-label="Copo ${i + 1}">${CUP_SVG}</button>`).join('');
      countEl.textContent = `${s.count} de ${goalCups} copos · ${nf(s.count * 0.25, 2)} L`;
    };
    const calc = () => {
      const kg = num(root.querySelector('#agua-peso').value);
      if (!(kg >= 30 && kg <= 250)) { out.innerHTML = '<p class="tl-note">Informe um peso entre 30 e 250 kg.</p>'; return; }
      const extra = +root.querySelector('#agua-ativ').value + +radioVal(root, 'agua-clima') + +root.querySelector('#agua-sit').value;
      const lo = kg * 30 + extra, hi = kg * 35 + extra;
      goalCups = Math.max(1, Math.round(hi / 250));
      out.innerHTML = `
        <p class="tl-out-head">Sua estimativa para hoje</p>
        <p class="tl-big">${nf(hi / 1000, 1)} <span>litros</span></p>
        <p class="tl-out-sub">Cerca de <strong>${goalCups} copos</strong> de 250 ml. Faixa de referência: ${nf(lo / 1000, 1)} a ${nf(hi / 1000, 1)} L.</p>
        <p class="tl-note">Conta: ${nf(kg, kg % 1 ? 1 : 0)} kg × 30 a 35 ml${extra ? ` + ${nf(extra)} ml de exercício, calor ou gestação/amamentação` : ''}. Para comparar, a EFSA indica cerca de 2,0 L de água total por dia para mulheres e 2,5 L para homens, contando a água dos alimentos.</p>`;
      drawCups();
    };
    cupsEl.addEventListener('click', e => {
      const b = e.target.closest('.tl-cup'); if (!b) return;
      const i = +b.dataset.i, s = state();
      s.count = i <= s.count ? i - 1 : i;
      store.set('lavi-agua', s); drawCups();
      const nb = cupsEl.querySelector(`[data-i="${i}"]`); if (nb) nb.focus();
    });
    root.querySelector('#agua-zerar').addEventListener('click', () => { store.set('lavi-agua', { date: todayKey(), count: 0 }); drawCups(); });
    on(root, 'input, select', 'input', calc);
    on(root, 'input, select', 'change', calc);
    calc();
  }

  // ---------- 3. Chá ----------
  const TEAS = {
    camomila: { name: 'Camomila', latin: 'Matricaria chamomilla', caf: false, dose: '1 colher de sopa de flores secas (cerca de 2 g) para 200 ml', temp: 'Quase fervendo, perto de 95 °C', time: '5 a 10 minutos, com a xícara tampada', when: '30 a 60 minutos antes de deitar', note: 'Suave e levemente adocicada. O chá mais tradicional para fechar o dia.', care: 'Evite se tiver alergia a plantas da família das margaridas (asteráceas). Gestantes devem consultar o médico.' },
    melissa: { name: 'Melissa', latin: 'Melissa officinalis', caf: false, dose: '1 colher de sopa de folhas secas (cerca de 2 g) para 200 ml', temp: 'Quase fervendo, perto de 95 °C', time: '5 a 10 minutos, tampado', when: 'No fim da tarde ou à noite', note: 'Perfume de limão, sabor leve. No Brasil, o nome erva-cidreira também é usado para o capim-santo e para a Lippia alba, todas calmantes leves.', care: 'Pode somar efeito com calmantes. Quem trata a tireoide deve conversar com o médico.' },
    passiflora: { name: 'Passiflora', latin: 'Passiflora incarnata', caf: false, dose: '1 colher de chá de folhas secas (1 a 2 g) para 200 ml', temp: 'Quase fervendo, perto de 95 °C', time: '10 minutos, tampado', when: 'Antes de deitar', note: 'A folha do maracujá. Sabor herbal discreto, combina com camomila.', care: 'Pode dar sonolência: não misture com álcool ou calmantes. Evite na gravidez.' },
    capim: { name: 'Capim-santo', latin: 'Cymbopogon citratus', caf: false, dose: '1 colher de sopa de folhas picadas para 200 ml', temp: 'Quase fervendo, perto de 95 °C', time: '5 a 10 minutos, tampado', when: 'A qualquer hora, inclusive gelado', note: 'Também chamado de capim-limão. Cítrico, fresco, muito comum nos quintais brasileiros.', care: 'Uso tranquilo em quantidade de rotina. Gestantes devem consultar o médico.' },
    hortela: { name: 'Hortelã-pimenta', latin: 'Mentha × piperita', caf: false, dose: '1 colher de sopa de folhas secas (cerca de 1,5 g) para 200 ml', temp: 'Quase fervendo, perto de 95 °C', time: '5 a 7 minutos, tampado', when: 'Depois das refeições', note: 'Refrescante, ajuda na sensação de estufamento depois de comer.', care: 'Pode piorar azia e refluxo. Evite em crianças pequenas.' },
    ervadoce: { name: 'Erva-doce', latin: 'Pimpinella anisum', caf: false, dose: '1 colher de chá de sementes levemente amassadas (cerca de 2 g) para 200 ml', temp: 'Quase fervendo, perto de 95 °C', time: '10 minutos, tampado', when: 'Depois das refeições', note: 'Adocicada e aromática. Amassar as sementes libera o sabor.', care: 'Evite grandes quantidades na gravidez.' },
    gengibre: { name: 'Gengibre', latin: 'Zingiber officinale', caf: false, dose: '3 a 4 rodelas finas de raiz fresca para 250 ml', temp: 'Fervido junto com a água (decocção)', time: '5 a 10 minutos de fervura baixa', when: 'Dias frios, garganta arranhando, depois do almoço', note: 'Picante e quente. Fica ótimo com rodela de limão e uma colher de mel, já fora do fogo.', care: 'Quem usa anticoagulante ou tem cálculo na vesícula deve conversar com o médico.' },
    verde: { name: 'Chá verde', latin: 'Camellia sinensis', caf: true, dose: '1 colher de chá de folhas (cerca de 2 g) para 200 ml', temp: '70 a 80 °C, sem ferver', time: '2 a 3 minutos', when: 'De manhã e no começo da tarde', note: 'Herbal e fresco quando bem feito. Água quente demais ou tempo longo deixam amargo.', care: 'Tem cafeína. Evite depois das 16h se quiser dormir bem.' },
    mate: { name: 'Mate tostado', latin: 'Ilex paraguariensis', caf: true, dose: '1 colher de sopa (cerca de 2 g) para 200 ml', temp: '85 a 90 °C', time: '5 minutos', when: 'Manhã e começo da tarde', note: 'O mate de padaria e de praia. Sabor tostado, encorpado, vai bem gelado com limão.', care: 'Tem cafeína. Evite à noite.' },
    preto: { name: 'Chá preto', latin: 'Camellia sinensis', caf: true, dose: '1 colher de chá de folhas (cerca de 2 g) para 200 ml', temp: '95 a 100 °C', time: '3 a 5 minutos', when: 'Manhã', note: 'Encorpado e maltado. Aceita um pouco de leite.', care: 'Tem cafeína. Evite à noite.' },
    hibisco: { name: 'Hibisco', latin: 'Hibiscus sabdariffa', caf: false, dose: '1 colher de sopa de cálices secos (cerca de 2 g) para 200 ml', temp: 'Quase fervendo, perto de 95 °C', time: '5 a 10 minutos', when: 'À tarde, quente ou gelado', note: 'Vermelho-rubi, ácido e frutado. Gelado, substitui bem o refrigerante.', care: 'Evite na gravidez e se tiver pressão baixa.' }
  };
  const TEA_GOALS = [
    ['dormir', 'Dormir', ['camomila', 'melissa', 'passiflora']],
    ['acalmar', 'Acalmar', ['melissa', 'camomila', 'capim']],
    ['digestao', 'Digestão', ['hortela', 'ervadoce', 'gengibre']],
    ['foco', 'Foco', ['verde', 'mate', 'preto']],
    ['frio', 'Dias frios', ['gengibre', 'camomila', 'capim']],
    ['tarde', 'Tarde sem cafeína', ['hibisco', 'capim', 'ervadoce']]
  ];
  function uiTea() {
    return `
      <div class="tl-grid tl-grid-tea">
        <form class="tl-form" novalidate onsubmit="return false">
          ${seg('cha-obj', 'O que você procura agora?', TEA_GOALS.map(g => [g[0], g[1]]), 'dormir', 'tl-seg-stack')}
        </form>
        <div class="tl-out" aria-live="polite" aria-atomic="true" id="cha-out"></div>
      </div>`;
  }
  function mountTea(root) {
    const out = root.querySelector('#cha-out');
    const calc = () => {
      const g = TEA_GOALS.find(x => x[0] === radioVal(root, 'cha-obj')) || TEA_GOALS[0];
      const [main, ...alts] = g[2].map(k => TEAS[k]);
      out.innerHTML = `
        <p class="tl-out-head">${g[0] === 'frio' ? 'Para os dias frios' : g[0] === 'tarde' ? 'Para a tarde, sem cafeína' : 'Para ' + g[1].toLowerCase()}, a escolha da casa</p>
        <div class="tl-tea">
          <h3 class="display-lg tl-tea-name">${main.name}</h3>
          <p class="tl-tea-latin"><em>${main.latin}</em> · ${main.caf ? 'tem cafeína' : 'sem cafeína'}</p>
          <dl class="tl-dl">
            <div><dt>Quantidade</dt><dd>${main.dose}</dd></div>
            <div><dt>Água</dt><dd>${main.temp}</dd></div>
            <div><dt>Tempo</dt><dd>${main.time}</dd></div>
            <div><dt>Quando</dt><dd>${main.when}</dd></div>
          </dl>
          <p class="tl-tea-note">${main.note}</p>
          <p class="tl-care"><strong>Cuidado:</strong> ${main.care}</p>
        </div>
        <p class="tl-out-head tl-mt">Também combinam</p>
        <ul class="tl-alts">${alts.map(t => `<li><strong>${t.name}</strong> <em>${t.latin}</em><span>${t.dose}. ${t.temp}, ${t.time.toLowerCase()}.${t.caf ? ' Tem cafeína.' : ''}</span><span class="tl-care">${t.care}</span></li>`).join('')}</ul>`;
    };
    on(root, 'input', 'change', calc);
    calc();
  }

  // ---------- 4. Tipo de pele ----------
  const SKIN_Q = [
    ['Lave o rosto com um sabonete suave e espere uma hora sem passar nada. Como ele fica?', [['Brilhando no rosto todo', { o: 2 }], ['Brilho só na testa, no nariz e no queixo', { m: 2 }], ['Repuxando, com sensação de aperto', { d: 2 }], ['Confortável, sem brilho nem aperto', { n: 2 }]]],
    ['No meio da tarde, como está o seu rosto?', [['Oleoso, dá vontade de secar', { o: 2 }], ['Zona T brilhando, bochechas normais', { m: 2 }], ['Opaco, às vezes descamando', { d: 2 }], ['Mais ou menos como de manhã', { n: 2 }]]],
    ['Como são os seus poros?', [['Visíveis no rosto todo', { o: 2 }], ['Visíveis no nariz e na testa', { m: 2 }], ['Quase não aparecem', { d: 1, n: 1 }], ['Pequenos e discretos', { n: 2 }]]],
    ['Com que frequência aparecem cravos e espinhas?', [['Com frequência', { o: 2 }], ['Às vezes, mais na zona T', { m: 1, o: 1 }], ['Raramente', { d: 1, n: 1 }], ['Quase nunca', { n: 2 }]]],
    ['Produtos novos costumam causar ardor, vermelhidão ou coceira?', [['Sim, muitas vezes', { s: 3 }], ['De vez em quando', { s: 1 }], ['Quase nunca', {}]]],
    ['Como a pele reage ao sol, ao vento ou à água quente do banho?', [['Fica vermelha ou irritada com facilidade', { s: 2 }], ['Resseca e repuxa', { d: 2 }], ['Fica mais oleosa', { o: 1 }], ['Sem grande diferença', { n: 1 }]]]
  ];
  const SKIN = {
    o: { name: 'Oleosa', desc: 'Sua pele produz mais sebo e tende a brilhar no rosto todo, com poros mais visíveis. A boa notícia: costuma marcar menos com o tempo.', am: [['Limpeza', 'Gel de limpeza suave, sem esfoliante.'], ['Hidratante', 'Fluido ou em gel, sem óleo (oil-free).'], ['Protetor solar', 'FPS 30 ou mais, de toque seco.']], pm: [['Limpeza', 'O mesmo gel da manhã. Se usou protetor ou maquiagem, limpe duas vezes.'], ['Tratamento (opcional)', 'Niacinamida ou ácido salicílico, duas ou três noites por semana.'], ['Hidratante', 'Leve, em gel.']], tip: 'Lavar demais deixa a pele mais oleosa. Duas vezes por dia basta.' },
    d: { name: 'Seca', desc: 'Sua pele produz pouca oleosidade, repuxa depois de lavar e pode descamar, principalmente no frio e com banho quente.', am: [['Limpeza', 'Só água morna ou um limpador cremoso.'], ['Hidratante', 'Com ceramidas, glicerina ou ácido hialurônico.'], ['Protetor solar', 'FPS 30 ou mais, de textura hidratante.']], pm: [['Limpeza', 'Leite ou creme de limpeza, sem esfregar.'], ['Hidratante', 'Mais denso que o da manhã.'], ['Óleo facial (opcional)', 'Algumas gotas por cima do hidratante nas noites frias.']], tip: 'Banho morno e curto. Água muito quente tira a oleosidade natural da pele.' },
    m: { name: 'Mista', desc: 'Brilho na zona T (testa, nariz e queixo) e bochechas normais ou secas. É o tipo mais comum.', am: [['Limpeza', 'Gel de limpeza suave.'], ['Hidratante', 'Leve, no rosto todo.'], ['Protetor solar', 'FPS 30 ou mais, fluido.']], pm: [['Limpeza', 'Gel suave; dupla limpeza se usou protetor ou maquiagem.'], ['Tratamento (opcional)', 'Um ativo para oleosidade só na zona T.'], ['Hidratante', 'Um pouco mais rico nas bochechas, se pedirem.']], tip: 'Tudo bem usar produtos diferentes em áreas diferentes do rosto.' },
    n: { name: 'Normal', desc: 'Sua pele fica confortável a maior parte do tempo, sem brilho excessivo nem repuxar. O trabalho aqui é manter.', am: [['Limpeza', 'Limpador suave ou só água.'], ['Hidratante', 'Leve.'], ['Protetor solar', 'FPS 30 ou mais, na textura que você gostar.']], pm: [['Limpeza', 'Suave; dupla se usou protetor ou maquiagem.'], ['Tratamento (opcional)', 'Antioxidante ou retinoide, começando duas noites por semana.'], ['Hidratante', 'O mesmo da manhã ou um pouco mais nutritivo.']], tip: 'Se a rotina está funcionando, mude pouco e um produto por vez.' },
    s: { name: 'Sensível', desc: 'Sua pele reage com facilidade, com ardor, vermelhidão ou coceira diante de produtos novos, sol ou calor. Menos produtos, com menos ingredientes, costuma ser o caminho.', am: [['Limpeza', 'Só água ou limpador sem perfume.'], ['Hidratante', 'Calmante, sem fragrância e com poucos ingredientes.'], ['Protetor solar', 'FPS 30 ou mais; os minerais (óxido de zinco, dióxido de titânio) costumam irritar menos.']], pm: [['Limpeza', 'Suave, sem esfregar e sem água quente.'], ['Hidratante', 'O mesmo da manhã, ou um creme barreira.'], ['Ativos', 'Deixe ácidos e retinoides de lado até a pele acalmar e, depois, só com orientação.']], tip: 'Teste produto novo na lateral do pescoço por alguns dias antes de levar ao rosto.' }
  };
  const SKIN_EMPTY = '<p class="tl-note">Responda às seis perguntas para ver o resultado e a rotina sugerida.</p>';
  function uiSkin() {
    return `
      <form class="tl-form tl-quiz" id="pele-form" novalidate>
        <ol class="tl-quiz-list">
          ${SKIN_Q.map(([q, opts], i) => `
            <li><fieldset class="tl-field"><legend class="tl-label tl-q"><span class="tl-qn" aria-hidden="true">${i + 1}</span>${q}</legend>
              <div class="tl-seg tl-seg-stack">${opts.map(([l], j) => `<label class="tl-opt"><input type="radio" name="pele-q${i}" value="${j}"><span>${l}</span></label>`).join('')}</div>
            </fieldset></li>`).join('')}
        </ol>
        <div class="tl-actions"><button type="submit" class="btn btn-primary">Ver meu tipo de pele</button><p class="tl-note" id="pele-msg" role="alert"></p></div>
      </form>
      <div class="tl-out tl-out-wide" id="pele-out" tabindex="-1">${SKIN_EMPTY}</div>`;
  }
  function skinResult(answers) {
    const sc = { o: 0, d: 0, m: 0, n: 0, s: 0 };
    answers.forEach((v, i) => Object.entries(SKIN_Q[i][1][v][1]).forEach(([k, p]) => { sc[k] += p; }));
    const base = ['m', 'o', 'd', 'n'].reduce((a, k) => sc[k] > sc[a] ? k : a, 'm');
    return { type: sc.s >= 3 ? 's' : base, base, sc };
  }
  function mountSkin(root) {
    const form = root.querySelector('#pele-form'), out = root.querySelector('#pele-out'), msg = root.querySelector('#pele-msg');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const answers = [];
      for (let i = 0; i < SKIN_Q.length; i++) {
        const v = radioVal(root, 'pele-q' + i);
        if (v === null) { msg.textContent = `Falta responder a pergunta ${i + 1}.`; root.querySelector(`input[name="pele-q${i}"]`).focus(); return; }
        answers.push(+v);
      }
      msg.textContent = '';
      const { type, base } = skinResult(answers);
      const R = SKIN[type];
      const step = list => `<ol class="tl-steps">${list.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol>`;
      out.innerHTML = `
        <p class="tl-out-head">Seu tipo de pele mais provável</p>
        <h3 class="display-lg tl-result-name">${R.name}${type === 's' ? ` <span class="tl-result-sub">com tendência ${SKIN[base].name.toLowerCase()}</span>` : ''}</h3>
        <p class="tl-out-sub">${R.desc}</p>
        <div class="tl-grid tl-grid-2 tl-mt">
          <div><h4 class="tl-h3">De manhã</h4>${step(R.am)}</div>
          <div><h4 class="tl-h3">À noite</h4>${step(R.pm)}</div>
        </div>
        <p class="tl-tip"><strong>Dica:</strong> ${R.tip}</p>
        <button type="button" class="btn btn-ghost btn-sm" id="pele-refazer">Refazer o teste</button>`;
      out.focus({ preventScroll: true });
      out.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      out.querySelector('#pele-refazer').addEventListener('click', () => {
        form.reset(); out.innerHTML = SKIN_EMPTY;
        form.querySelector('input').focus();
      });
    });
  }

  // ---------- 5. Calorias e TMB ----------
  const ACT = [[1.2, 'Sedentário: pouco ou nenhum exercício'], [1.375, 'Leve: exercício 1 a 3 vezes por semana'], [1.55, 'Moderado: 3 a 5 vezes por semana'], [1.725, 'Alto: 6 a 7 vezes por semana'], [1.9, 'Muito alto: treino intenso diário ou trabalho físico']];
  function uiBmr() {
    return `
      <div class="tl-grid">
        <form class="tl-form" novalidate onsubmit="return false">
          ${seg('tmb-sexo', 'Sexo biológico (usado pela fórmula)', [['f', 'Feminino'], ['m', 'Masculino']], 'f')}
          <div class="tl-row3">
            ${numField('tmb-idade', 'Idade', { min: 18, max: 100, value: 30, unit: 'anos' })}
            ${numField('tmb-peso', 'Peso', { min: 30, max: 300, step: 0.5, value: 60, unit: 'kg' })}
            ${numField('tmb-altura', 'Altura', { min: 120, max: 230, value: 165, unit: 'cm' })}
          </div>
          ${selField('tmb-ativ', 'Nível de atividade', ACT, 1.375)}
        </form>
        <div class="tl-out" aria-live="polite" aria-atomic="true" id="tmb-out"></div>
      </div>`;
  }
  function bmr(sex, kg, cm, age) { return 10 * kg + 6.25 * cm - 5 * age + (sex === 'm' ? 5 : -161); }
  function mountBmr(root) {
    const out = root.querySelector('#tmb-out');
    const calc = () => {
      const sex = radioVal(root, 'tmb-sexo');
      const age = num(root.querySelector('#tmb-idade').value), kg = num(root.querySelector('#tmb-peso').value), cm = num(root.querySelector('#tmb-altura').value);
      const f = +root.querySelector('#tmb-ativ').value;
      if (!(age >= 18 && age <= 100) || !(kg >= 30 && kg <= 300) || !(cm >= 120 && cm <= 230)) {
        out.innerHTML = '<p class="tl-note">Preencha idade (18 a 100 anos), peso (30 a 300 kg) e altura (120 a 230 cm). A fórmula foi feita para adultos.</p>'; return;
      }
      const b = bmr(sex, kg, cm, age), tdee = b * f, imc = kg / Math.pow(cm / 100, 2);
      const imcTxt = imc < 18.5 ? 'abaixo da faixa de 18,5 a 24,9 que a OMS considera adequada' : imc < 25 ? 'dentro da faixa de 18,5 a 24,9 que a OMS considera adequada' : imc < 30 ? 'na faixa de 25 a 29,9, que a OMS chama de sobrepeso' : 'a partir de 30, faixa que a OMS chama de obesidade';
      const fTxt = String(f).replace('.', ',');
      out.innerHTML = `
        <p class="tl-out-head">Metabolismo basal (TMB)</p>
        <p class="tl-big">${nf(Math.round(b))} <span>kcal por dia</span></p>
        <dl class="tl-dl tl-dl-wide">
          <div><dt>Gasto estimado do dia</dt><dd><strong>${nf(Math.round(tdee / 10) * 10)} kcal</strong> (TMB × ${fTxt})</dd></div>
          <div><dt>Proteína, referência mínima</dt><dd><strong>${nf(Math.round(kg * 0.8))} g</strong> por dia (0,8 g/kg)</dd></div>
          <div><dt>Proteína, se treina força</dt><dd><strong>${nf(Math.round(kg * 1.4))} a ${nf(Math.round(kg * 2))} g</strong> por dia (1,4 a 2,0 g/kg)</dd></div>
          <div><dt>IMC, como apoio</dt><dd><strong>${nf(imc, 1)}</strong>, ${imcTxt}.</dd></div>
        </dl>
        <p class="tl-note">Mifflin-St Jeor: 10 × ${nf(kg, kg % 1 ? 1 : 0)} + 6,25 × ${nf(cm)} − 5 × ${nf(age)} ${sex === 'm' ? '+ 5' : '− 161'} = ${nf(b, 0)} kcal. Margem de erro de cerca de 10%.</p>`;
    };
    on(root, 'input, select', 'input', calc);
    on(root, 'input, select', 'change', calc);
    calc();
  }

  // ---------- 6. Jejum ----------
  const FAST = [['12', '12:12'], ['14', '14:10'], ['16', '16:8']];
  function uiFast() {
    return `
      <div class="tl-grid">
        <form class="tl-form" novalidate onsubmit="return false">
          ${seg('jejum-prot', 'Protocolo (horas de jejum : horas de janela)', FAST, '16')}
          ${timeField('jejum-ultima', 'Hora da última refeição', '20:00')}
        </form>
        <div class="tl-out" aria-live="polite" aria-atomic="true" id="jejum-out"></div>
      </div>
      <div class="tl-timer-box" id="jejum-timer">
        <h3 class="tl-h3">Cronômetro de jejum</h3>
        <div id="jejum-timer-body"></div>
        <p class="sr-only" aria-live="polite" id="jejum-live"></p>
      </div>`;
  }
  function fastWindow(lastMin, hours) { const open = lastMin + hours * 60; return { open, close: open + (24 - hours) * 60, nextDay: open >= 1440 }; }
  function mountFast(root) {
    const out = root.querySelector('#jejum-out'), tb = root.querySelector('#jejum-timer-body'), live = root.querySelector('#jejum-live');
    let iv = null;
    const calc = () => {
      const h = +radioVal(root, 'jejum-prot');
      const last = parseTime(root.querySelector('#jejum-ultima').value);
      if (last === null) { out.innerHTML = '<p class="tl-note">Informe a hora da última refeição.</p>'; return; }
      const { open, close, nextDay } = fastWindow(last, h);
      const a = open % 1440, b = close % 1440, P = x => (x / 1440 * 100).toFixed(2);
      const bars = a < b ? `<span class="tl-bar-eat" style="left:${P(a)}%;width:${P(b - a)}%"></span>` : `<span class="tl-bar-eat" style="left:${P(a)}%;width:${P(1440 - a)}%"></span><span class="tl-bar-eat" style="left:0;width:${P(b)}%"></span>`;
      out.innerHTML = `
        <p class="tl-out-head">Com a última refeição às ${clockStr(last)}</p>
        <dl class="tl-dl tl-dl-wide">
          <div><dt>O jejum termina às</dt><dd><span class="tl-big tl-big-sm">${clockStr(open)}</span>${nextDay ? ' do dia seguinte' : ''}</dd></div>
          <div><dt>Janela de alimentação</dt><dd><strong>${clockStr(open)} às ${clockStr(close)}</strong> (${24 - h} horas)</dd></div>
        </dl>
        <div class="tl-bar" aria-hidden="true">${bars}</div>
        <div class="tl-bar-scale" aria-hidden="true"><span>0h</span><span>6h</span><span>12h</span><span>18h</span><span>24h</span></div>
        <p class="tl-note">Faixa escura: janela de alimentação. Durante o jejum, só água, café ou chá sem açúcar.</p>`;
    };
    const draw = () => {
      clearInterval(iv); iv = null;
      const s = store.get('lavi-jejum');
      if (!s || !s.start) {
        tb.innerHTML = `<p class="tl-out-sub">Marque a hora em que terminou de comer e acompanhe o tempo. Fica salvo só neste aparelho.</p><button type="button" class="btn btn-primary" id="jejum-start">Comecei o jejum agora</button>`;
        tb.querySelector('#jejum-start').addEventListener('click', () => {
          const hrs = +radioVal(root, 'jejum-prot');
          store.set('lavi-jejum', { start: Date.now(), hours: hrs });
          live.textContent = `Jejum de ${hrs} horas iniciado.`;
          draw(); tb.querySelector('#jejum-stop').focus();
        });
        return;
      }
      const total = s.hours * 3600000;
      let announced = Date.now() - s.start >= total;
      tb.innerHTML = `
        <p class="tl-out-head">Protocolo ${s.hours}:${24 - s.hours} · em jejum há</p>
        <p class="tl-timer" id="jejum-el">00:00:00</p>
        <div class="tl-prog" role="progressbar" aria-label="Progresso do jejum" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="jejum-prog"></span></div>
        <p class="tl-out-sub" id="jejum-left"></p>
        <button type="button" class="btn btn-outline" id="jejum-stop">Encerrar jejum</button>`;
      const endAt = new Date(s.start + total), endTxt = clockStr(endAt.getHours() * 60 + endAt.getMinutes());
      const tick = () => {
        const el = Date.now() - s.start, left = total - el, p = Math.min(100, el / total * 100);
        tb.querySelector('#jejum-el').textContent = hms(el);
        tb.querySelector('#jejum-left').textContent = left <= 0 ? `Jejum de ${s.hours} horas concluído às ${endTxt}.` : `Faltam ${hms(left)} · termina às ${endTxt}`;
        const bar = tb.querySelector('#jejum-prog'); bar.style.width = p.toFixed(2) + '%';
        bar.parentElement.setAttribute('aria-valuenow', Math.round(p));
        if (left <= 0 && !announced) { announced = true; live.textContent = `Jejum de ${s.hours} horas concluído.`; }
      };
      tb.querySelector('#jejum-stop').addEventListener('click', () => { store.del('lavi-jejum'); live.textContent = 'Cronômetro encerrado.'; draw(); tb.querySelector('#jejum-start').focus(); });
      tick(); iv = setInterval(tick, 1000);
    };
    on(root, '.tl-form input', 'change', calc);
    on(root, '#jejum-ultima', 'input', calc);
    calc(); draw();
    return () => clearInterval(iv);
  }

  // ---------- 7. Período fértil ----------
  const CYCLE_EMPTY = '<p class="tl-note">Informe o primeiro dia da última menstruação para ver a estimativa dos próximos três ciclos.</p>';
  function uiFertile() {
    return `
      <p class="tl-warn" role="note"><strong>Importante:</strong> esta calculadora não é método contraceptivo e não substitui orientação médica. Os ciclos variam de um mês para o outro, e a ovulação pode acontecer fora da data estimada.</p>
      <div class="tl-grid">
        <form class="tl-form" novalidate onsubmit="return false" autocomplete="off">
          <div class="tl-field"><label class="tl-label" for="ciclo-dum">Primeiro dia da última menstruação</label>
            <input class="tl-input" id="ciclo-dum" name="ciclo-dum" type="date" autocomplete="off"></div>
          <div class="tl-row2">
            ${numField('ciclo-dur', 'Duração do ciclo', { min: 20, max: 45, value: 28, unit: 'dias' })}
            ${numField('ciclo-men', 'Dias de menstruação', { min: 2, max: 10, value: 5, unit: 'dias' })}
          </div>
          <p class="tl-note">Nada do que você digita é salvo nem enviado. Ao recarregar a página, os campos voltam ao padrão.</p>
        </form>
        <div class="tl-out" aria-live="polite" aria-atomic="true" id="ciclo-out">${CYCLE_EMPTY}</div>
      </div>`;
  }
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  function cycles(lmp, today, cyc, men) {
    const k = Math.max(0, Math.floor(Math.round((today - lmp) / 86400000) / cyc));
    return { k, rows: [0, 1, 2].map(i => {
      const start = addDays(lmp, (k + i) * cyc), next = addDays(start, cyc), ov = addDays(next, -14);
      return { start, end: addDays(start, men - 1), next, ov, f1: addDays(ov, -5), f2: addDays(ov, 1) };
    }) };
  }
  function mountFertile(root) {
    const out = root.querySelector('#ciclo-out'), dum = root.querySelector('#ciclo-dum');
    dum.max = new Date().toLocaleDateString('sv-SE');
    const fmt = d => d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    const fmtS = d => d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '');
    const calc = () => {
      const v = dum.value;
      const cyc = Math.round(num(root.querySelector('#ciclo-dur').value)), men = Math.round(num(root.querySelector('#ciclo-men').value));
      if (!v) { out.innerHTML = CYCLE_EMPTY; return; }
      if (!(cyc >= 20 && cyc <= 45) || !(men >= 2 && men <= 10)) { out.innerHTML = '<p class="tl-note">Use um ciclo entre 20 e 45 dias e de 2 a 10 dias de menstruação.</p>'; return; }
      const [y, m, d] = v.split('-').map(Number);
      const lmp = new Date(y, m - 1, d);
      const t = new Date(), today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
      if (!(lmp <= today)) { out.innerHTML = '<p class="tl-note">A data precisa ser hoje ou um dia que já passou.</p>'; return; }
      const { k, rows } = cycles(lmp, today, cyc, men);
      const nextP = rows[0].next, inDays = Math.round((nextP - today) / 86400000);
      out.innerHTML = `
        <p class="tl-out-head">Próxima menstruação prevista</p>
        <p class="tl-big tl-big-sm">${fmt(nextP)}</p>
        <p class="tl-out-sub">${inDays === 0 ? 'Hoje.' : inDays === 1 ? 'Amanhã.' : `Em ${inDays} dias.`}${k > 0 ? ' Projeção a partir da data informada, supondo ciclos regulares.' : ''}</p>
        <div class="tl-table-wrap"><table class="tl-table tl-table-cyc"><caption class="sr-only">Estimativa dos próximos três ciclos</caption>
          <thead><tr><th scope="col">Menstruação</th><th scope="col">Período fértil</th><th scope="col">Ovulação provável</th></tr></thead>
          <tbody>${rows.map(r => `<tr><th scope="row">${fmtS(r.start)} a ${fmtS(r.end)}</th><td class="tl-fert">${fmtS(r.f1)} a ${fmtS(r.f2)}</td><td>${fmtS(r.ov)}</td></tr>`).join('')}</tbody>
        </table></div>
        ${cyc < 21 || cyc > 35 ? '<p class="tl-care">Ciclos com menos de 21 ou mais de 35 dias merecem uma conversa com o ginecologista.</p>' : ''}
        <p class="tl-note">Ovulação estimada 14 dias antes da menstruação seguinte; período fértil de 5 dias antes a 1 dia depois da ovulação.</p>`;
    };
    on(root, 'input', 'input', calc);
    on(root, 'input', 'change', calc);
    calc();
  }

  // ---------- 8. Pomodoro ----------
  function uiPomo() {
    return `
      <div class="tl-grid tl-grid-timer">
        <div class="tl-clock-box" data-mode="foco">
          <p class="tl-out-head" id="pomo-mode">Foco</p>
          <p class="tl-timer tl-timer-xl" id="pomo-time" role="timer" aria-live="off">25:00</p>
          <p class="tl-out-sub" id="pomo-round">Rodada 1 de 4</p>
          <div class="tl-dots" id="pomo-dots" aria-hidden="true"></div>
          <div class="tl-actions tl-actions-c">
            <button type="button" class="btn btn-primary" id="pomo-go">Iniciar</button>
            <button type="button" class="btn btn-ghost" id="pomo-skip">Pular fase</button>
            <button type="button" class="btn btn-ghost" id="pomo-reset">Zerar</button>
          </div>
          <p class="sr-only" aria-live="polite" id="pomo-live"></p>
        </div>
        <form class="tl-form" novalidate onsubmit="return false">
          <div class="tl-row2">
            ${numField('pomo-foco', 'Foco', { min: 1, max: 120, value: 25, unit: 'min' })}
            ${numField('pomo-curta', 'Pausa curta', { min: 1, max: 60, value: 5, unit: 'min' })}
            ${numField('pomo-longa', 'Pausa longa', { min: 1, max: 90, value: 15, unit: 'min' })}
            ${numField('pomo-rodadas', 'Rodadas até a pausa longa', { min: 1, max: 12, value: 4 })}
          </div>
          <label class="tl-switch"><input type="checkbox" id="pomo-som"><span>Tocar um som baixo ao fim de cada fase</span></label>
          <p class="tl-note">Os ajustes ficam guardados só neste navegador.</p>
        </form>
      </div>`;
  }
  function mountPomo(root) {
    const $ = s => root.querySelector(s);
    const saved = store.get('lavi-pomodoro');
    if (saved) { ['foco', 'curta', 'longa', 'rodadas'].forEach(k => { if (saved[k]) $('#pomo-' + k).value = saved[k]; }); $('#pomo-som').checked = !!saved.som; }
    const cfg = () => {
      const g = (k, lo, hi, d) => { const v = Math.round(num($('#pomo-' + k).value)); return v >= lo && v <= hi ? v : d; };
      return { foco: g('foco', 1, 120, 25), curta: g('curta', 1, 60, 5), longa: g('longa', 1, 90, 15), rodadas: g('rodadas', 1, 12, 4), som: $('#pomo-som').checked };
    };
    const LABEL = { foco: 'Foco', curta: 'Pausa curta', longa: 'Pausa longa' };
    const fresh = () => ({ mode: 'foco', round: 1, remaining: cfg().foco * 60000, endAt: 0, running: false });
    let st = fresh(), lastShown = '';
    const baseTitle = document.title;
    const show = () => {
      const c = cfg();
      const rem = st.running ? st.endAt - Date.now() : st.remaining;
      const txt = ms2(rem);
      if (txt !== lastShown) { $('#pomo-time').textContent = txt; lastShown = txt; if (st.running) document.title = `${txt} · ${LABEL[st.mode]} | LAVI`; }
      $('#pomo-mode').textContent = LABEL[st.mode];
      $('#pomo-round').textContent = `Rodada ${Math.min(st.round, c.rodadas)} de ${c.rodadas}`;
      const dots = Array.from({ length: c.rodadas }, (_, i) => `<span class="${i < st.round - 1 || (i === st.round - 1 && st.mode !== 'foco') ? 'is-done' : i === st.round - 1 ? 'is-now' : ''}"></span>`).join('');
      if ($('#pomo-dots').innerHTML !== dots) $('#pomo-dots').innerHTML = dots;
      const label = st.running ? 'Pausar' : (st.remaining < c[st.mode] * 60000 ? 'Continuar' : 'Iniciar');
      if ($('#pomo-go').textContent !== label) $('#pomo-go').textContent = label;
      $('.tl-clock-box').dataset.mode = st.mode;
    };
    const nextPhase = auto => {
      const c = cfg();
      if (st.mode === 'foco') st.mode = st.round >= c.rodadas ? 'longa' : 'curta';
      else { st.round = st.mode === 'longa' ? 1 : st.round + 1; st.mode = 'foco'; }
      st.remaining = c[st.mode] * 60000;
      if (st.running) st.endAt = Date.now() + st.remaining;
      if (auto && c.som) chime(st.mode === 'foco' ? 2 : 3);
      $('#pomo-live').textContent = `${LABEL[st.mode]}: ${c[st.mode]} minutos.`;
      lastShown = ''; show();
    };
    const tick = () => { if (st.running && st.endAt - Date.now() <= 0) nextPhase(true); else if (st.running) show(); };
    $('#pomo-go').addEventListener('click', () => {
      if (st.running) { st.remaining = Math.max(0, st.endAt - Date.now()); st.running = false; document.title = `Pausado · ${LABEL[st.mode]} | LAVI`; $('#pomo-live').textContent = 'Pausado.'; }
      else { if (cfg().som) unlockAudio(); st.endAt = Date.now() + st.remaining; st.running = true; $('#pomo-live').textContent = `${LABEL[st.mode]} em andamento.`; }
      lastShown = ''; show();
    });
    $('#pomo-skip').addEventListener('click', () => nextPhase(false));
    $('#pomo-reset').addEventListener('click', () => { st = fresh(); document.title = baseTitle; lastShown = ''; show(); $('#pomo-live').textContent = 'Timer zerado.'; });
    on(root, '.tl-form input', 'change', () => {
      const c = cfg(); store.set('lavi-pomodoro', c);
      if (!st.running) { st.remaining = c[st.mode] * 60000; lastShown = ''; }
      show();
    });
    const iv = setInterval(tick, 250);
    show();
    return () => clearInterval(iv);
  }

  // ---------- 9. Respiração ----------
  const BREATH = {
    '478': { name: '4-7-8', phases: [['Inspire', 4, 'in'], ['Segure', 7, 'hold'], ['Expire', 8, 'out']], hint: 'Inspire pelo nariz, segure, solte pela boca devagar. Boa antes de dormir.' },
    quadrada: { name: 'Quadrada', phases: [['Inspire', 4, 'in'], ['Segure', 4, 'hold'], ['Expire', 4, 'out'], ['Segure', 4, 'hold']], hint: 'Quatro tempos iguais. Boa para recuperar o foco antes de algo tenso.' },
    coerente: { name: 'Coerente', phases: [['Inspire', 5.5, 'in'], ['Expire', 5.5, 'out']], hint: 'Cerca de 5,5 respirações por minuto, sem pausas. A mais simples para acalmar.' }
  };
  function uiBreath() {
    return `
      <div class="tl-grid tl-grid-timer">
        <div class="tl-breath-box">
          <div class="tl-breath" aria-hidden="true"><span class="tl-ring"></span><span class="tl-orb" id="resp-orb"></span></div>
          <p class="tl-breath-phase" id="resp-phase">Pronto para começar</p>
          <p class="tl-breath-count" id="resp-count" aria-hidden="true">&nbsp;</p>
          <p class="sr-only" aria-live="polite" id="resp-live"></p>
          <div class="tl-actions tl-actions-c"><button type="button" class="btn btn-primary" id="resp-go">Começar</button></div>
          <p class="tl-out-sub" id="resp-prog">&nbsp;</p>
        </div>
        <form class="tl-form" novalidate onsubmit="return false">
          ${seg('resp-tec', 'Técnica', Object.entries(BREATH).map(([k, v]) => [k, v.name]), '478')}
          <p class="tl-note" id="resp-hint">${BREATH['478'].hint}</p>
          ${selField('resp-dur', 'Duração', [['c4', '4 ciclos'], ['1', '1 minuto'], ['3', '3 minutos'], ['5', '5 minutos'], ['10', '10 minutos']], '3')}
          <p class="tl-note">Se sentir tontura ou falta de ar, pare e respire normalmente.</p>
        </form>
      </div>`;
  }
  function mountBreath(root) {
    const $ = s => root.querySelector(s);
    let iv = null, start = 0, lastPhase = -1, running = false;
    const orb = $('#resp-orb'), box = $('.tl-breath-box');
    const setOrb = (scale, secs) => {
      if (reduced()) { orb.style.transition = 'none'; orb.style.transform = 'scale(0.75)'; return; }
      orb.style.transition = secs ? `transform ${secs}s ease-in-out` : 'none';
      orb.style.transform = `scale(${scale})`;
    };
    setOrb(0.5, 0);
    const tech = () => BREATH[radioVal(root, 'resp-tec')] || BREATH['478'];
    const stop = msg => {
      clearInterval(iv); iv = null; running = false; lastPhase = -1;
      $('#resp-go').textContent = 'Começar';
      $('#resp-phase').textContent = msg || 'Pronto para começar';
      $('#resp-count').innerHTML = '&nbsp;'; $('#resp-prog').innerHTML = '&nbsp;';
      box.dataset.phase = '';
      setOrb(0.5, msg ? 2 : 0);
      if (msg) $('#resp-live').textContent = msg;
    };
    const tick = () => {
      const T = tech(), cycle = T.phases.reduce((a, p) => a + p[1], 0);
      const dv = $('#resp-dur').value;
      const total = dv === 'c4' ? 4 * cycle : Math.ceil(+dv * 60 / cycle) * cycle;
      const t = (Date.now() - start) / 1000;
      if (t >= total) { stop('Pronto. Respire normalmente por alguns instantes.'); return; }
      let within = t % cycle, idx = 0;
      while (idx < T.phases.length - 1 && within >= T.phases[idx][1]) { within -= T.phases[idx][1]; idx++; }
      const [label, secs, kind] = T.phases[idx];
      const n = Math.floor(t / cycle) * T.phases.length + idx;
      if (n !== lastPhase) {
        lastPhase = n;
        $('#resp-phase').textContent = label;
        box.dataset.phase = kind;
        if (kind === 'in') setOrb(1, secs); else if (kind === 'out') setOrb(0.5, secs);
        $('#resp-live').textContent = `${label}, ${nf(secs, secs % 1 ? 1 : 0)} segundos.`;
      }
      $('#resp-count').textContent = Math.max(1, Math.ceil(secs - within));
      $('#resp-prog').textContent = `Ciclo ${Math.floor(t / cycle) + 1} de ${Math.round(total / cycle)} · ${ms2(t * 1000)} de ${ms2(total * 1000)}`;
    };
    $('#resp-go').addEventListener('click', () => {
      if (running) { stop(); return; }
      running = true; start = Date.now(); lastPhase = -1; setOrb(0.5, 0);
      $('#resp-go').textContent = 'Parar';
      void orb.offsetWidth; tick(); iv = setInterval(tick, 100);
    });
    on(root, 'input[name="resp-tec"]', 'change', () => { $('#resp-hint').textContent = tech().hint; if (running) stop(); });
    $('#resp-dur').addEventListener('change', () => { if (running) stop(); });
    return () => clearInterval(iv);
  }

  // ---------- 10. Café V60 ----------
  function uiCoffee() {
    return `
      <div class="tl-grid">
        <form class="tl-form" novalidate onsubmit="return false">
          ${numField('cafe-agua', 'Água para passar', { min: 150, max: 1000, step: 10, value: 500, unit: 'ml' })}
          ${seg('cafe-prop', 'Proporção café : água', [['15', '1:15 intenso'], ['16', '1:16 equilibrado'], ['17', '1:17 leve']], '16')}
        </form>
        <div class="tl-out" aria-live="polite" aria-atomic="true" id="cafe-out"></div>
      </div>
      <div class="tl-grid tl-grid-timer tl-sub">
        <div class="tl-clock-box">
          <p class="tl-out-head">Timer do preparo</p>
          <p class="tl-timer tl-timer-xl" id="cafe-time" role="timer" aria-live="off">0:00</p>
          <div class="tl-actions tl-actions-c">
            <button type="button" class="btn btn-primary" id="cafe-go">Iniciar</button>
            <button type="button" class="btn btn-ghost" id="cafe-reset">Zerar</button>
          </div>
          <label class="tl-switch"><input type="checkbox" id="cafe-som"><span>Som baixo a cada passo</span></label>
          <p class="sr-only" aria-live="polite" id="cafe-live"></p>
        </div>
        <ol class="tl-brew" id="cafe-steps"></ol>
      </div>`;
  }
  function coffeeCalc(w, r) {
    const g = Math.round(w / r * 2) / 2;
    return { g, bloom: Math.round(g * 2), p60: Math.round(w * 0.6 / 5) * 5, yieldMl: Math.round((w - g * 2) / 10) * 10 };
  }
  function mountCoffee(root) {
    const $ = s => root.querySelector(s);
    let steps = [], iv = null, start = 0, acc = 0, running = false, cur = -1;
    const elapsed = () => acc + (running ? (Date.now() - start) : 0);
    const mark = () => {
      const s = elapsed() / 1000;
      let idx = -1;
      if (running || acc > 0) steps.forEach((st, i) => { if (s >= st[0]) idx = i; });
      if (idx !== cur) {
        cur = idx;
        root.querySelectorAll('#cafe-steps li').forEach((li, i) => {
          li.classList.toggle('is-now', i === idx); li.classList.toggle('is-done', i < idx);
          if (i === idx) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        });
        if (idx >= 0 && running) { $('#cafe-live').textContent = `${steps[idx][1]}. ${steps[idx][2]}`; if ($('#cafe-som').checked) chime(idx === steps.length - 1 ? 3 : 1); }
      }
      $('#cafe-time').textContent = `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;
      if (s >= 360 && running) { acc = elapsed(); running = false; clearInterval(iv); $('#cafe-go').textContent = 'Continuar'; }
    };
    const calc = () => {
      const w = num($('#cafe-agua').value), r = +radioVal(root, 'cafe-prop');
      if (!(w >= 150 && w <= 1000)) { $('#cafe-out').innerHTML = '<p class="tl-note">Use de 150 a 1.000 ml de água.</p>'; return; }
      const { g, bloom, p60, yieldMl } = coffeeCalc(w, r);
      $('#cafe-out').innerHTML = `
        <p class="tl-out-head">Para ${nf(w)} ml de água em 1:${r}</p>
        <p class="tl-big">${nf(g, g % 1 ? 1 : 0)} <span>g de café</span></p>
        <dl class="tl-dl tl-dl-wide">
          <div><dt>Pré-infusão</dt><dd>${bloom} ml de água (o dobro do café)</dd></div>
          <div><dt>Rende na jarra</dt><dd>Cerca de ${nf(yieldMl)} ml</dd></div>
          <div><dt>Água</dt><dd>92 a 96 °C, uns 30 segundos depois de ferver</dd></div>
          <div><dt>Moagem</dt><dd>Média-fina, parecida com sal refinado</dd></div>
        </dl>`;
      steps = [
        [0, 'Pré-infusão', `Despeje ${bloom} ml de água, molhando todo o pó. Gire o coador com cuidado.`],
        [45, 'Primeiro despejo', `Despeje em círculos lentos até ${nf(p60)} ml no total.`],
        [75, 'Segundo despejo', `Continue, um pouco mais devagar, até ${nf(w)} ml.`],
        [105, 'Girada final', 'Gire o coador de leve para nivelar a cama de café e deixe escoar.'],
        [210, 'Fim', 'A última gota deve cair entre 2:30 e 3:30. Se passar muito disso, moa mais grosso na próxima.']
      ];
      $('#cafe-steps').innerHTML = steps.map(([t, h, d], i) => `<li data-i="${i}"><span class="tl-brew-t">${Math.floor(t / 60)}:${pad(t % 60)}</span><span class="tl-brew-d"><strong>${h}</strong><span>${d}</span></span></li>`).join('');
      cur = -2; mark();
    };
    $('#cafe-go').addEventListener('click', () => {
      if (running) { acc = elapsed(); running = false; clearInterval(iv); $('#cafe-go').textContent = 'Continuar'; }
      else { if ($('#cafe-som').checked) unlockAudio(); start = Date.now(); running = true; $('#cafe-go').textContent = 'Pausar'; mark(); iv = setInterval(mark, 200); }
    });
    $('#cafe-reset').addEventListener('click', () => { clearInterval(iv); running = false; acc = 0; $('#cafe-go').textContent = 'Iniciar'; mark(); $('#cafe-live').textContent = 'Timer zerado.'; });
    on(root, '.tl-form input', 'input', calc);
    on(root, '.tl-form input', 'change', calc);
    calc();
    return () => clearInterval(iv);
  }

  const UI = { 'que-horas-dormir': uiSleep, 'quantos-litros-de-agua-por-dia': uiWater, 'guia-do-cha': uiTea, 'teste-tipo-de-pele': uiSkin, 'calorias-e-metabolismo-basal': uiBmr, 'jejum-intermitente': uiFast, 'periodo-fertil': uiFertile, 'timer-pomodoro': uiPomo, 'respiracao-guiada': uiBreath, 'cafe-v60': uiCoffee };
  const MOUNT = { 'que-horas-dormir': mountSleep, 'quantos-litros-de-agua-por-dia': mountWater, 'guia-do-cha': mountTea, 'teste-tipo-de-pele': mountSkin, 'calorias-e-metabolismo-basal': mountBmr, 'jejum-intermitente': mountFast, 'periodo-fertil': mountFertile, 'timer-pomodoro': mountPomo, 'respiracao-guiada': mountBreath, 'cafe-v60': mountCoffee };

  // ---------- ícones ----------
  const IC = {
    'que-horas-dormir': '<path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.6A7 7 0 0 1 15.5 3.5z"/>',
    'quantos-litros-de-agua-por-dia': '<path d="M12 3.2C9 7.4 6.2 10.6 6.2 14.2a5.8 5.8 0 0 0 11.6 0C17.8 10.6 15 7.4 12 3.2z"/>',
    'guia-do-cha': '<path d="M4.5 9.5h12v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 11h1.2a2.3 2.3 0 0 1 0 4.6h-1.6"/><path d="M8.5 3.5c-.8 1.2.8 2 0 3.2M12 3.5c-.8 1.2.8 2 0 3.2"/>',
    'teste-tipo-de-pele': '<ellipse cx="12" cy="12" rx="6.5" ry="8.5"/><path d="M9.5 10.5h.01M14.5 10.5h.01M10 15c1.2.9 2.8.9 4 0"/>',
    'calorias-e-metabolismo-basal': '<path d="M12 3.5c.5 3-3.8 4.6-3.8 9a3.8 3.8 0 0 0 7.6 0c0-1.6-.8-2.8-1.6-3.6.1 1.4-.6 2.2-1.4 2.4.6-2.6-.3-5.6-.8-7.8z"/><path d="M5 20.5h14"/>',
    'jejum-intermitente': '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v8.5h8.5"/>',
    'periodo-fertil': '<rect x="3.5" y="5" width="17" height="15" rx="1"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><circle cx="12" cy="14.5" r="2"/>',
    'timer-pomodoro': '<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M9.5 3.5h5M12 3.5v3"/>',
    'respiracao-guiada': '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5" opacity=".6"/><circle cx="12" cy="12" r="9.5" opacity=".3"/>',
    'cafe-v60': '<path d="M4.5 6.5h15l-6 8h-3z"/><path d="M10.5 14.5v2h3v-2M7 20h10"/>'
  };
  const icon = slug => `<svg class="tl-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${IC[slug] || ''}</svg>`;
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="1"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';

  // ---------- páginas ----------
  const card = t => `
    <a class="tl-card" href="/ferramentas/${t.slug}/">
      ${icon(t.slug)}
      <span class="kicker kicker-clay">${t.pillar}${t.extra ? ' · Extra' : ''}</span>
      <h3 class="tl-card-t">${t.name}</h3>
      <p>${t.card}</p>
      <span class="tl-card-cta">Abrir a ferramenta <span aria-hidden="true">→</span></span>
    </a>`;
  function renderHub() {
    const main = TOOLS.filter(t => !t.extra), extra = TOOLS.filter(t => t.extra);
    return `
      <div class="wrap tl-page">
        <section class="tl-head">
          <nav class="crumbs" aria-label="Você está em"><a href="/">Revista</a> <span aria-hidden="true">/</span> <span aria-current="page">Ferramentas</span></nav>
          <div class="kicker kicker-clay">Ferramentas Lavi</div>
          <h1 class="display-xl tl-h1">Ferramentas</h1>
          <p class="lead tl-intro">Pequenas ferramentas para as perguntas de todo dia: que horas deitar, quanta água beber, qual chá fazer agora. Todas funcionam no seu navegador, sem cadastro, e nada do que você digita sai do seu aparelho.</p>
          <p class="tl-privacy">${LOCK} Sem login e sem envio de dados. Fórmulas e fontes citadas em cada página.</p>
        </section>
        <section class="tl-hub-sec" aria-labelledby="ferr-principais">
          <div class="sec-head"><h2 class="display-lg" id="ferr-principais">Para o corpo e a rotina</h2><span class="kicker">${main.length} ferramentas</span></div>
          <div class="tl-hub-grid">${main.map(card).join('')}</div>
        </section>
        <section class="tl-hub-sec" aria-labelledby="ferr-extras">
          <div class="sec-head"><h2 class="display-lg" id="ferr-extras">Extras para o ritual</h2><span class="kicker">${extra.length} ferramentas</span></div>
          <div class="tl-hub-grid tl-hub-grid-2">${extra.map(card).join('')}</div>
        </section>
        <section class="tl-hub-note">
          <h2 class="display-md">Como fazemos</h2>
          <p>Cada ferramenta usa uma fórmula ou referência publicada, citada no fim da página, e vem com um texto curto que explica a conta e os limites dela. As de saúde trazem estimativas educativas, que não substituem uma consulta. Os únicos dados guardados ficam no seu próprio navegador, como o marcador de copos de água ou os tempos do Pomodoro, e somem quando você limpa os dados do site.</p>
          <p class="tl-byline">Por <a href="/sobre/">Nicholas Nishimura</a> · Atualizado em ${UPDATED}</p>
        </section>
      </div>`;
  }
  function renderTool(slug) {
    const t = BY_SLUG[slug];
    if (!t) return '';
    const body = t.body.map(p => p.startsWith('## ') ? `<h2 class="reader-sub">${p.slice(3)}</h2>` : `<p>${p}</p>`).join('');
    const hasData = typeof DATA !== 'undefined';
    const arts = hasData ? t.related.map(s => DATA.articles.find(a => a.slug === s)).filter(Boolean) : [];
    const prods = hasData ? t.products.map(id => DATA.products.find(p => p.id === id)).filter(p => p && p.asin) : [];
    const others = TOOLS.filter(x => x.slug !== slug);
    return `
      <div class="wrap tl-page" data-tool="${slug}">
        <section class="tl-head">
          <nav class="crumbs" aria-label="Você está em"><a href="/">Revista</a> <span aria-hidden="true">/</span> <a href="/ferramentas/">Ferramentas</a> <span aria-hidden="true">/</span> <span aria-current="page">${t.name}</span></nav>
          <div class="kicker kicker-clay">Ferramenta · ${t.pillar}</div>
          <h1 class="display-xl tl-h1">${t.h1}</h1>
          <p class="lead tl-intro">${t.intro}</p>
          <p class="tl-privacy">${LOCK} Funciona no seu aparelho. Nada do que você digita é enviado.</p>
        </section>
        <section class="tl-tool" aria-labelledby="tl-tool-h"><h2 class="sr-only" id="tl-tool-h">Ferramenta: ${esc(t.name)}</h2>${UI[slug]()}</section>
        ${t.health ? '<p class="tl-disclaimer" role="note"><strong>Aviso de saúde.</strong> As estimativas e informações desta página são educativas e não substituem a orientação de médico, nutricionista ou outro profissional de saúde.</p>' : ''}
        <div class="tl-article-grid">
          <article class="tl-article" aria-labelledby="tl-art-h">
            <h2 class="sr-only" id="tl-art-h">Como funciona</h2>
            <p class="tl-byline">Por <a href="/sobre/">Nicholas Nishimura</a> · Atualizado em ${UPDATED}</p>
            <div class="reader-prose no-dropcap tl-prose">${body}</div>
            <section class="tl-sources" aria-labelledby="tl-src-h">
              <h2 class="kicker" id="tl-src-h">Fontes</h2>
              <ol>${t.sources.map(([l, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${l}<span class="sr-only"> (abre em nova aba)</span></a></li>`).join('')}</ol>
            </section>
          </article>
          <section class="tl-faq" aria-labelledby="tl-faq-h">
            <h2 class="display-md" id="tl-faq-h">Perguntas frequentes</h2>
            ${t.faq.map(([q, a]) => `<details class="tl-qa"><summary>${q}</summary><p>${a}</p></details>`).join('')}
          </section>
        </div>
        ${arts.length ? `<section class="sec-block tl-rel" aria-labelledby="tl-rel-h"><div class="sec-head"><h2 class="display-lg" id="tl-rel-h">Para ler com calma</h2></div><div class="articles-grid">${arts.map(a => renderPillarCard(a)).join('')}</div></section>` : ''}
        ${prods.length ? `<section class="sec-block tl-rel" aria-labelledby="tl-prod-h"><div class="sec-head"><h2 class="display-lg" id="tl-prod-h">Da Curadoria</h2><p class="tl-aff">Links de afiliado da Amazon: a Lavi pode ganhar uma comissão, sem custo extra para você.</p></div><div class="products-grid">${prods.map(p => renderProductCard(p)).join('')}</div></section>` : ''}
        <nav class="tl-others" aria-labelledby="tl-oth-h">
          <h2 class="kicker" id="tl-oth-h">Outras ferramentas</h2>
          <ul>${others.map(o => `<li><a href="/ferramentas/${o.slug}/">${o.name}</a></li>`).join('')}<li><a href="/ferramentas/">Ver todas</a></li></ul>
        </nav>
      </div>`;
  }

  let cleanup = null;
  window.LAVI_TOOLS = {
    list: TOOLS,
    updated: UPDATED_ISO,
    has: slug => Object.prototype.hasOwnProperty.call(BY_SLUG, slug),
    renderHub,
    render: renderTool,
    meta(slug) {
      if (!slug) return ['Ferramentas para o dia a dia: sono, água, chá, pele e foco | LAVI', 'Calculadoras e timers da Lavi para a rotina: que horas dormir, quanta água beber, o chá certo, tipo de pele, metabolismo basal, jejum, ciclo, Pomodoro, respiração e café V60.'];
      const t = BY_SLUG[slug]; return t ? [t.title, t.desc] : null;
    },
    mount(slug, app) {
      this.unmount();
      const fn = MOUNT[slug], root = app && app.querySelector('.tl-tool');
      if (fn && root) cleanup = fn(root) || null;
    },
    unmount() { if (cleanup) { try { cleanup(); } catch (e) { /* */ } cleanup = null; } },
    // exposto para testes automatizados das fórmulas
    _calc: { bmr, fastWindow, cycles, coffeeCalc, skinResult }
  };
})();
