/* Expedição Bem-Estar — Livro 6 ANO. Aplicação offline; sem dependências externas. */
(() => {
  'use strict';

  const STATIONS = [
  {
    "id": 1,
    "kicker": "Estação 1",
    "title": "Energia e corpo",
    "summary": "Como a comida se transforma em energia e por que o corpo precisa de diferentes nutrientes."
  },
  {
    "id": 2,
    "kicker": "Estação 2",
    "title": "Os nutrientes em cena",
    "summary": "Carboidratos, proteínas, gorduras, vitaminas e minerais: origens, funções e combinações."
  },
  {
    "id": 3,
    "kicker": "Estação 3",
    "title": "Escolhas, corpo e mente",
    "summary": "Dietas, imagem corporal, emoções, publicidade e contexto: relações com a comida e o peso."
  },
  {
    "id": 4,
    "kicker": "Estação 4",
    "title": "Da cozinha ao rótulo",
    "summary": "Refeição, culinária, feira, lista de compras e leitura de rótulos no dia a dia."
  }
];
  const MISSIONS = [
  {
    "id": 1,
    "station": 1,
    "pages": "8–9",
    "title": "A importância da alimentação para a boa saúde",
    "idea": "Alimentar-se vai muito além de matar a fome: a comida fornece energia, materiais para crescer e recuperar o corpo, participa do funcionamento do cérebro, da imunidade e de muitas outras funções. Saúde é multifatorial: envolve também sono, movimento, apoio, acesso, cultura e prazer.",
    "question": "Qual afirmação combina com a ideia de alimentação saudável apresentada no livro?",
    "choices": [
      "Comer apenas alimentos que prometem limpar o corpo.",
      "Ter variedade, prazer e condições para se alimentar bem, dentro da nossa vida.",
      "Repetir a mesma comida todos os dias para não errar."
    ],
    "answer": 1,
    "feedback": "Alimentação saudável não é prova de virtude nem dieta milagrosa. Ela envolve escolhas, cultura, prazer e condições reais de vida.",
    "takeaway": "Cuidar da alimentação é cuidar de várias partes do corpo e da mente ao mesmo tempo."
  },
  {
    "id": 2,
    "station": 1,
    "pages": "10–11",
    "title": "Alimentar-se de forma equilibrada",
    "idea": "Equilíbrio não é ficar parado no meio nem seguir uma regra única. É combinar diferentes alimentos, em quantidades e frequências que façam sentido ao longo dos dias, sem transformar um alimento isolado em vilão ou salvador.",
    "question": "Qual atitude combina com alimentar-se de forma equilibrada?",
    "choices": [
      "Nunca comer um alimento de que gosto.",
      "Variar os alimentos e não julgar uma única refeição como certa ou errada.",
      "Seguir a mesma regra rígida para todas as pessoas."
    ],
    "answer": 1,
    "feedback": "Equilíbrio é flexível e relativo: as combinações e mudanças ao longo dos dias contam mais do que uma refeição isolada.",
    "takeaway": "Não existe um único prato perfeito; equilíbrio é direção e variedade, não ponto fixo."
  },
  {
    "id": 3,
    "station": 1,
    "pages": "12–13",
    "title": "Transformando os alimentos em energia",
    "idea": "Os alimentos fornecem energia para aquecimento, crescimento, pensamento e movimento. Eles contêm macronutrientes — carboidratos, proteínas e gorduras — que precisam ser quebrados em partes menores para que o corpo consiga absorvê-los.",
    "question": "O que a digestão faz?",
    "choices": [
      "Transforma os nutrientes em partes menores para que sejam absorvidos.",
      "Faz o alimento desaparecer sem deixar nada.",
      "Só começa quando a comida chega ao estômago."
    ],
    "answer": 0,
    "feedback": "A digestão começa na boca e envolve vários órgãos e sucos digestivos. Ela prepara os nutrientes para a absorção.",
    "takeaway": "O corpo não usa o alimento inteiro: ele precisa ser quebrado e absorvido."
  },
  {
    "id": 4,
    "station": 1,
    "pages": "14–15",
    "title": "A energia da vida",
    "idea": "O corpo usa duas formas de quebra: a mecânica, durante a mastigação, e a química, com as enzimas digestivas. O trato digestório inclui boca, esôfago, estômago, intestino delgado e intestino grosso. A maior parte da digestão e da absorção ocorre no intestino delgado.",
    "question": "Em que trecho acontece a maior parte da digestão e da absorção dos alimentos?",
    "choices": [
      "Boca",
      "Estômago",
      "Intestino delgado"
    ],
    "answer": 2,
    "feedback": "O intestino delgado recebe secreções do fígado e do pâncreas e tem dobras que aumentam a absorção. O intestino grosso absorve água e eletrólitos.",
    "takeaway": "Mastigar ajuda, mas a digestão química e a absorção dependem de um trabalho conjunto de vários órgãos."
  },
  {
    "id": 5,
    "station": 1,
    "pages": "16–17",
    "title": "Taxa metabólica basal",
    "idea": "A taxa metabólica basal (TMB) é uma estimativa da energia usada em repouso para manter funções básicas, como respirar, bater o coração e regular a temperatura. Ela varia entre pessoas e ao longo da vida; não precisa ser calculada para cuidar da saúde.",
    "question": "O que é a TMB?",
    "choices": [
      "A energia gasta nos exercícios do dia.",
      "A energia mínima de funcionamento em repouso.",
      "O peso ideal para cada altura."
    ],
    "answer": 1,
    "feedback": "Atividade física e digestão acrescentam gasto. A TMB é uma estimativa de repouso, não uma meta nem uma obrigação de cálculo.",
    "takeaway": "A TMB é uma medida aproximada de gasto em repouso, não um veredito sobre corpo ou saúde."
  },
  {
    "id": 6,
    "station": 1,
    "pages": "18–19",
    "title": "Do que nosso corpo precisa?",
    "idea": "O corpo precisa de carboidratos, proteínas e gorduras (macronutrientes), de vitaminas e minerais (micronutrientes), de água e de fibras. Nenhum grupo oferece tudo sozinho; variedade e contexto importam.",
    "question": "Que conjunto melhor representa do que o corpo precisa?",
    "choices": [
      "Só macronutrientes.",
      "Macronutrientes, vitaminas, minerais, água e fibras, em quantidade variada.",
      "Só vitaminas e minerais."
    ],
    "answer": 1,
    "feedback": "As fibras ajudam o intestino e participam da saciedade; a água é essencial. Uma alimentação variada serve a muitas necessidades ao mesmo tempo.",
    "takeaway": "O corpo não precisa de um superalimento: precisa de um conjunto de alimentos e cuidados."
  },
  {
    "id": 7,
    "station": 1,
    "pages": "20–21",
    "title": "Índice glicêmico",
    "idea": "O índice glicêmico (IG) compara a velocidade com que alimentos que fornecem carboidratos elevam a glicose no sangue em relação a um alimento de referência. É uma medida relativa, não um selo de saudável: depende da porção, da combinação e do preparo.",
    "question": "O que o índice glicêmico mede?",
    "choices": [
      "A quantidade total de vitaminas do alimento.",
      "A velocidade da resposta da glicose comparada a um alimento de referência.",
      "Se o alimento é gorduroso."
    ],
    "answer": 1,
    "feedback": "Um alimento com IG mais alto pode fazer parte de uma refeição equilibrada. O IG não classifica sozinho a qualidade da alimentação.",
    "takeaway": "Medidas de laboratório não substituem o olhar para o prato inteiro e para a alimentação ao longo do tempo."
  },
  {
    "id": 8,
    "station": 2,
    "pages": "22–27",
    "title": "Carboidratos",
    "idea": "Carboidratos são a principal fonte de energia e formam uma família: há açúcares simples, amido e fibras. Eles aparecem em cereais, tubérculos, frutas, leguminosas e também em doces. O tipo de alimento, a quantidade e a combinação importam.",
    "question": "Qual afirmação sobre carboidratos é mais adequada?",
    "choices": [
      "São todos iguais e devem ser evitados.",
      "São uma família de nutrientes com fontes diferentes e várias funções.",
      "Só existem nos doces."
    ],
    "answer": 1,
    "feedback": "Cereais, tubérculos, frutas, leguminosas e fibras também fornecem carboidratos ou fibras. O tipo, a quantidade e o preparo importam.",
    "takeaway": "Evitar a categoria inteira de carboidratos tira fontes de energia e fibra; variedade é o melhor caminho."
  },
  {
    "id": 9,
    "station": 2,
    "pages": "28–33",
    "title": "Proteínas",
    "idea": "As proteínas fornecem aminoácidos para construir e recuperar tecidos e participam de muitas reações. Estão em alimentos de origem animal e vegetal; combinar diferentes fontes ajuda a atender às necessidades. Suplemento não é automático.",
    "question": "Qual ideia é mais adequada sobre fontes de proteína?",
    "choices": [
      "Só carne permite ter proteína suficiente.",
      "Proteína está em alimentos animais e vegetais, e a variedade ajuda a atender às necessidades.",
      "Toda pessoa precisa de suplementos proteicos para ser saudável."
    ],
    "answer": 1,
    "feedback": "Carnes, ovos, leite, peixes, soja, leguminosas, cereais e outros vegetais contribuem. Suplementos dependem de avaliação individual, nunca de regra geral.",
    "takeaway": "Proteínas participam de muitos trabalhos do corpo; sua origem pode ser animal ou vegetal."
  },
  {
    "id": 10,
    "station": 2,
    "pages": "34–37",
    "title": "Vegetarianismo",
    "idea": "Vegetarianismo é um conjunto de escolhas alimentares que exclui carnes e tem tipos diferentes — ovolactovegetariano, lactovegetariano, ovovegetariano, vegano etc. Pode ser saudável com planejamento e atenção a nutrientes como B12, ferro, cálcio e ômega-3.",
    "question": "Qual cuidado é importante em uma alimentação vegetariana?",
    "choices": [
      "Basta tirar a carne e comer qualquer coisa.",
      "Planejar variedade e conversar sobre nutrientes como a vitamina B12.",
      "Toda pessoa vegetariana precisa de carne uma vez por semana."
    ],
    "answer": 1,
    "feedback": "B12 merece atenção, e proteínas, ferro, cálcio e ômega-3 também podem ser acompanhados. Escolher vegetarianismo não é erro.",
    "takeaway": "Escolhas alimentares são culturais e éticas; informação sem julgamento é o caminho."
  },
  {
    "id": 11,
    "station": 2,
    "pages": "38–43",
    "title": "Lipídios ou gorduras",
    "idea": "Gorduras são necessárias: fornecem energia, ajudam na absorção de vitaminas e compõem estruturas do corpo. Há tipos diferentes — gorduras saturadas, insaturadas e trans — e as fontes variam. Gordura não é vilã, e as gorduras trans devem ser limitadas.",
    "question": "Qual frase é mais adequada sobre gorduras?",
    "choices": [
      "Qualquer gordura deve ser eliminada para ter saúde.",
      "Gorduras são necessárias em quantidades e tipos adequados; não são todas iguais.",
      "Só a manteiga tem gordura."
    ],
    "answer": 1,
    "feedback": "Abacate, castanhas, azeite, peixes, leite e outros alimentos têm gorduras diferentes. Quantidade, tipo e variedade importam.",
    "takeaway": "Nutriente não é personalidade: gordura não é boa nem má sozinha."
  },
  {
    "id": 12,
    "station": 2,
    "pages": "44–51",
    "title": "Vitaminas",
    "idea": "Vitaminas são micronutrientes necessários em pequenas quantidades para funções variadas. O corpo precisa de fontes diversificadas; tanto a falta quanto o excesso podem fazer mal. Suplementos só fazem sentido com indicação de um profissional de saúde.",
    "question": "Como ter vitaminas suficientes no dia a dia?",
    "choices": [
      "Tomar um multivitamínico todos os dias sem orientação.",
      "Comer alimentos variados e, se houver dúvida, procurar orientação profissional.",
      "Beber apenas sucos de frutas."
    ],
    "answer": 1,
    "feedback": "A suplementação em excesso pode trazer riscos, e nenhum suplemento substitui avaliação profissional quando há sintomas.",
    "takeaway": "Variedade de alimentos costuma oferecer uma combinação de micronutrientes; mais não é sempre melhor."
  },
  {
    "id": 13,
    "station": 2,
    "pages": "52–57",
    "title": "Minerais",
    "idea": "Minerais são micronutrientes com papéis estruturais e reguladores: participam dos ossos, dos músculos, do sangue, do sistema imune e de muitas reações. O corpo precisa de quantidades pequenas e de uma variedade de fontes.",
    "question": "Qual é um exemplo de mineral importante para ossos e dentes?",
    "choices": [
      "Cálcio",
      "Vitamina C",
      "Proteína"
    ],
    "answer": 0,
    "feedback": "Cálcio e fósforo participam da estrutura óssea. Vitamina C é vitamina e proteína é macronutriente.",
    "takeaway": "Minerais não são remédios milagrosos: vêm do conjunto da alimentação."
  },
  {
    "id": 14,
    "station": 3,
    "pages": "58–63",
    "title": "Dietas",
    "idea": "Dietas restritivas prometem resultados rápidos, mas costumam ser difíceis de manter e podem gerar culpa e restrição. Não existe dieta milagrosa; mudanças sustentáveis contam com variedade, contexto, apoio e autocuidado, não com força de vontade.",
    "question": "Qual é um problema de uma dieta muito restritiva?",
    "choices": [
      "Nunca muda nada e por isso é fácil.",
      "Pode ser difícil de manter e gerar mais culpa e restrição.",
      "Só serve para pessoas adultas."
    ],
    "answer": 1,
    "feedback": "Não prescreva dietas nem comente o peso de colegas. Se houver sofrimento relacionado a comida ou corpo, procure apoio profissional.",
    "takeaway": "Cuidar da alimentação é diferente de cumprir uma regra severa."
  },
  {
    "id": 15,
    "station": 3,
    "pages": "64–65",
    "title": "As escolhas certas na alimentação",
    "idea": "Não existe um único alimento certo nem uma lista universal de escolhas. A alimentação é influenciada por acesso, renda, tempo, cultura, prazer e desejos. Escolhas possíveis são mais realistas do que escolhas perfeitas.",
    "question": "O que ajuda a pensar em escolhas alimentares de forma mais realista?",
    "choices": [
      "Levar em conta contexto, acesso, cultura e o que é possível mudar.",
      "Julgar as escolhas como certas ou erradas.",
      "Só copiar uma dieta da internet."
    ],
    "answer": 0,
    "feedback": "A pergunta não é quem quer mais, mas o que é possível, prazeroso e sustentável para cada pessoa e família.",
    "takeaway": "Contexto importa mais do que rótulos de certo e errado."
  },
  {
    "id": 16,
    "station": 3,
    "pages": "66–69",
    "title": "O que é reeducação alimentar?",
    "idea": "Reeducação alimentar não é começar do zero nem passar fome: é construir mudanças possíveis aos poucos, ampliando conhecimentos e hábitos sem culpa. O corpo e a relação com a comida mudam ao longo do tempo; não há prazo único.",
    "question": "Qual interpretação combina com reeducação alimentar?",
    "choices": [
      "Cortar alimentos de uma vez para sempre.",
      "Construir mudanças sustentáveis ao longo do tempo, com informação e sem culpa.",
      "Trocar refeições por suplementos."
    ],
    "answer": 1,
    "feedback": "Mudanças duradouras podem ser pequenas e feitas com apoio. O objetivo não é punição.",
    "takeaway": "Reeducar é aprender e ajustar, não recomeçar do zero nem se privar."
  },
  {
    "id": 17,
    "station": 3,
    "pages": "70–71",
    "title": "O enfrentamento da obesidade",
    "idea": "O peso corporal é influenciado por muitos fatores — genéticos, sociais, econômicos, psicológicos e ambientais. Obesidade não é falta de caráter; julgamentos e piadas não ajudam. O cuidado envolve saúde geral, acolhimento e apoio profissional, sem perseguir um peso ideal.",
    "question": "Qual visão sobre obesidade é mais cuidadosa?",
    "choices": [
      "É falta de força de vontade.",
      "É uma condição influenciada por vários fatores; o cuidado deve ser acolhedor e profissional.",
      "É preciso elogiar a magreza e culpar quem tem sobrepeso."
    ],
    "answer": 1,
    "feedback": "Evite diagnosticar ou comentar corpos. Quando o tema surgir, trate com respeito, ouça e encaminhe dúvidas de saúde para profissionais.",
    "takeaway": "Peso não mede valor, caráter nem saúde sozinho."
  },
  {
    "id": 18,
    "station": 3,
    "pages": "72–73",
    "title": "Uso de suplementos alimentares na adolescência",
    "idea": "Suplementos não são alimentos mágicos. Alguns são indicados em situações específicas, após avaliação profissional; em geral, uma alimentação variada já fornece os nutrientes. Uso sem orientação pode trazer riscos e custos desnecessários.",
    "question": "Qual afirmação é mais adequada sobre suplementos?",
    "choices": [
      "Todo adolescente deve usar whey e creatina.",
      "Só se usa quando há indicação profissional, depois de avaliar se falta algum nutriente.",
      "Suplemento substitui a alimentação quando é natural."
    ],
    "answer": 1,
    "feedback": "A publicidade promete muito; saúde não se compra em pote. Não prescreva nem sugira suplementos sem contexto e orientação.",
    "takeaway": "Suplemento é recurso pontual com orientação, não atalho ou sinal de saúde."
  },
  {
    "id": 19,
    "station": 3,
    "pages": "74–75",
    "title": "A nossa relação com os alimentos",
    "idea": "Comida também é emoção, memória, afeto, identidade e convivência. Relações com os alimentos variam; culpa e regras rígidas podem atrapalhar. Comer está ligado a prazer e cuidado, não só a nutrientes.",
    "question": "Qual ideia combina com o capítulo?",
    "choices": [
      "Comer só serve para nutrir o corpo; emoção é exagero.",
      "A comida também envolve memórias, afeto, cultura e prazer.",
      "Alimentos que dão prazer são proibidos."
    ],
    "answer": 1,
    "feedback": "Reconhecer o prazer não significa ignorar necessidades. A relação com a comida pode ser acolhida sem julgamento.",
    "takeaway": "Comida é cultura, afeto e prática; não é só combustível nem culpa."
  },
  {
    "id": 20,
    "station": 3,
    "pages": "76–77",
    "title": "Alimentos ultraprocessados",
    "idea": "Ultraprocessados são produtos industriais com muitos ingredientes e pouco ou nenhum alimento in natura — salgadinhos, refrigerantes, biscoitos recheados, embutidos e outros. Podem ser convenientes, mas são fáceis de consumir em excesso. O contexto e a frequência importam.",
    "question": "Qual é uma característica dos ultraprocessados?",
    "choices": [
      "São sempre naturais e integrais.",
      "Passam por muitas etapas industriais e têm pouco ou nenhum alimento in natura.",
      "Não precisam ter rótulo."
    ],
    "answer": 1,
    "feedback": "O Guia Alimentar alerta sobre o consumo regular desses produtos; isso não significa demonizar quem os come.",
    "takeaway": "Classificar ajuda a escolher; não substitui o contexto e não deve virar julgamento."
  },
  {
    "id": 21,
    "station": 3,
    "pages": "78–81",
    "title": "O que é compulsão alimentar?",
    "idea": "Compulsão alimentar é um cuidado de saúde: episódios com sensação de perda de controle, comer muito e rápido, culpa ou vergonha. Não é frescura nem falta de vontade. O tema deve ser tratado com seriedade e privacidade.",
    "question": "Qual abordagem é mais adequada?",
    "choices": [
      "Brincar com quem come demais em pouco tempo.",
      "Tratar o tema com seriedade e procurar profissionais quando há sofrimento ou sinais persistentes.",
      "Dizer que é só falta de força de vontade."
    ],
    "answer": 1,
    "feedback": "Não peça que colegas contem como comem. Compaixão, privacidade e encaminhamento profissional são prioridades.",
    "takeaway": "Transtorno alimentar não é brincadeira; busca-se cuidado com respeito."
  },
  {
    "id": 22,
    "station": 3,
    "pages": "82–85",
    "title": "Como o seu cérebro se relaciona com a alimentação?",
    "idea": "O cérebro participa de fome, saciedade, desejo, prazer e memória ligada à comida. Sabor, cheiro, hábitos, sono, estresse e convivência influenciam o comer. Não é só escolha: o corpo e o ambiente também puxam.",
    "question": "O que ajuda a entender fome e saciedade?",
    "choices": [
      "Só a coragem individual.",
      "Sinais do corpo e fatores como sono, estresse, hábitos e ambiente.",
      "Apenas a vontade de comer doces."
    ],
    "answer": 1,
    "feedback": "Fome não é inimiga e saciedade não é disciplina. Comer com atenção pode ajudar a perceber os sinais do corpo.",
    "takeaway": "O cérebro usa sinais do corpo e do ambiente; escolhas não são só força de vontade."
  },
  {
    "id": 23,
    "station": 3,
    "pages": "86–87",
    "title": "Hidratação é saúde!",
    "idea": "A água é essencial e participa de quase tudo no corpo. As necessidades variam com idade, atividade, calor e outros fatores; a sede e outros sinais ajudam a orientar. Bebidas açucaradas não são a melhor fonte de hidratação.",
    "question": "Qual hábito ajuda a se hidratar?",
    "choices": [
      "Beber água ao longo do dia e atender aos sinais de sede.",
      "Beber apenas refrigerante.",
      "Só beber água quando estiver com dor."
    ],
    "answer": 0,
    "feedback": "Não há um número único que sirva para todo mundo. A sede e o contexto ajudam a orientar.",
    "takeaway": "Água é cuidado diário; sob calor ou atividade, a necessidade aumenta."
  },
  {
    "id": 24,
    "station": 4,
    "pages": "88–89",
    "title": "Momento da refeição",
    "idea": "A refeição é também um momento de convivência, atenção e cultura. Comer com calma, sem tela e com quem gostamos pode tornar o momento mais prazeroso. Arrumar a mesa, conversar e experimentar novas comidas são formas de cuidado.",
    "question": "Qual ideia combina com o capítulo?",
    "choices": [
      "A refeição serve só para repor energia.",
      "A refeição pode ser um momento de convivência, calma e atenção.",
      "Comer rápido é sempre melhor."
    ],
    "answer": 1,
    "feedback": "Tempo, companhia e atenção não são regras rígidas, mas podem transformar a experiência de comer.",
    "takeaway": "Comer é também um momento social e cultural."
  },
  {
    "id": 25,
    "station": 4,
    "pages": "90–91",
    "title": "Desenvolver habilidades culinárias na adolescência",
    "idea": "Cozinhar ensina higiene, planejamento, autonomia, medidas, transformações, cultura e cuidado com os outros. Pode começar com receitas simples e crescer, com responsabilidade e apoio. Não é obrigação de gênero nem precisa ser perfeito.",
    "question": "Que habilidade pode ser aprendida cozinhando?",
    "choices": [
      "Apenas gastar mais dinheiro.",
      "Planejar, medir, higienizar, conhecer alimentos e cuidar de si e dos outros.",
      "Não serve para a escola."
    ],
    "answer": 1,
    "feedback": "Cozinhar também envolve segurança, higiene, paciência e erros que viram aprendizado.",
    "takeaway": "Cozinhar é uma habilidade para a vida, não uma obrigação de gênero."
  },
  {
    "id": 26,
    "station": 4,
    "pages": "92–93",
    "title": "Qual a forma de preparo mais saudável?",
    "idea": "O preparo muda sabor, textura e nutrientes. Assar, cozinhar no vapor, grelhar e refogar podem fazer parte de uma alimentação variada; fritar em imersão e queimar aumentam gordura e perdem alguns nutrientes. Não existe método único sempre melhor: depende do alimento, da cultura e do objetivo.",
    "question": "Qual afirmação é mais adequada?",
    "choices": [
      "O mesmo método é o mais saudável para todos os alimentos.",
      "A forma de preparo influencia; o ideal é variar e evitar excessos e queimaduras.",
      "Fritar tudo é saudável."
    ],
    "answer": 1,
    "feedback": "Comer bem não é só o que está no prato; também é como se prepara, no tempo e na segurança.",
    "takeaway": "Forma de preparo importa, mas não existe um único método mágico."
  },
  {
    "id": 27,
    "station": 4,
    "pages": "94–95",
    "title": "Motivos para você ir à feira",
    "idea": "Feiras podem oferecer alimentos frescos, sazonais, locais e variados; também são espaço de convivência e de conhecer quem produz. Podem contribuir para a economia local, mas nem sempre são possíveis ou mais baratas. Acesso, tempo e preço variam.",
    "question": "Qual é um motivo para conhecer a feira?",
    "choices": [
      "Encontrar alimentos variados e frescos e conversar com quem produz.",
      "Comprar só salgadinhos.",
      "Evitar qualquer contato com pessoas."
    ],
    "answer": 0,
    "feedback": "Ir à feira não é obrigação: contexto, preço, tempo e acesso contam. Mercados e outros lugares também podem oferecer alimentos frescos.",
    "takeaway": "Comprar comida também é um ato de cultura e comunidade."
  },
  {
    "id": 28,
    "station": 4,
    "pages": "96–97",
    "title": "Lista de compras",
    "idea": "Planejar a compra com uma lista pode orientar escolhas, usar melhor o dinheiro, considerar o que já existe em casa e reduzir desperdícios. A lista precisa respeitar orçamento, acesso, preferências e necessidades da família.",
    "question": "Para que uma lista de compras ajuda?",
    "choices": [
      "Para gastar mais sem pensar.",
      "Para planejar e evitar compras desnecessárias, sem esquecer o contexto da família.",
      "Para proibir alimentos gostosos."
    ],
    "answer": 1,
    "feedback": "Lista é ferramenta, não regra: pode ser flexível, feita em família, com orçamento e preferências.",
    "takeaway": "Planejar as compras pode diminuir desperdício e ampliar a variedade."
  },
  {
    "id": 29,
    "station": 4,
    "pages": "98–101",
    "title": "Como ler o rótulo dos alimentos?",
    "idea": "Rótulos trazem nome, ingredientes, alergênicos, tabela nutricional, prazo e outras informações. A ordem dos ingredientes indica quantidade; é importante olhar porções e perceber sal, açúcar, gorduras e publicidade. Um selo de natural ou fit não é atestado automático de saúde.",
    "question": "Qual informação do rótulo ajuda a comparar alimentos?",
    "choices": [
      "O nome da marca.",
      "A lista de ingredientes e a tabela nutricional, considerando a porção.",
      "Só a figura da embalagem."
    ],
    "answer": 1,
    "feedback": "Ingredientes são listados em ordem de quantidade; a porção da tabela pode ser diferente do pacote inteiro. Leia com calma.",
    "takeaway": "Ler rótulos é uma habilidade de cidadania: não é sobre certo e errado, mas sobre escolher com informação."
  }
];
  const TOTAL = MISSIONS.length;
  const STORAGE_KEY = 'expedicao-bem-estar-livro6-v1';
  const LETTERS = 'ABCDEFGH';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  let state = loadState();
  let currentMission = null;
  let storageOK = testStorage();

  function defaultState() { return { v: 1, done: [], answers: {} }; }

  function loadState() {
    const clean = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clean;
      const data = JSON.parse(raw);
      if (!data || data.v !== 1) return clean;
      const answers = {};
      const done = [];
      MISSIONS.forEach((m) => {
        const ans = data.answers ? data.answers[m.id] : undefined;
        if (Number.isInteger(ans) && ans >= 0 && ans < m.choices.length) {
          answers[m.id] = ans;
          if (ans === m.answer) done.push(m.id);
        }
      });
      return { v: 1, answers, done };
    } catch (_) { return clean; }
  }

  function testStorage() {
    try {
      const key = '__expedicao_livro6_teste__';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }

  function saveState() {
    if (!storageOK) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function scrollTop() { try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (_) { scrollTop(); } }

  function stationOf(id) { return STATIONS.find((s) => s.id === id); }
  function missionOf(id) { return MISSIONS.find((m) => m.id === id); }
  function isDone(id) { return state.done.includes(id); }

  function updateProgress() {
    const done = state.done.length;
    $('#progressText').textContent = `${done} de ${TOTAL}`;
    $('#progressChip').setAttribute('aria-label', `${done} de ${TOTAL} missões concluídas`);
    const first = MISSIONS.find((m) => !isDone(m.id));
    const start = $('#startBtn');
    if (start) start.textContent = done === TOTAL ? 'Ver meu passaporte' : (first ? (done === 0 ? 'Começar pelo capítulo 1' : `Continuar pelo capítulo ${first.id}`) : 'Continuar');
    const fill = $('#passportFill');
    if (fill) fill.style.width = `${Math.round(done / TOTAL * 100)}%`;
  }

  function cardFor(m) {
    const done = isDone(m.id);
    return `<li><button type="button" class="mission-card${done ? ' is-done' : ''}" data-mission="${m.id}" aria-label="Capítulo ${m.id}: ${esc(m.title)}. ${done ? 'Concluído.' : 'Não concluído.'}"><span class="mission-num" aria-hidden="true">${pad(m.id)}</span><span class="mission-copy"><span class="mission-title">${esc(m.title)}</span><span class="mission-pages">p. ${esc(m.pages)}</span></span><span class="mission-state" aria-hidden="true">${done ? '✓' : '→'}</span></button></li>`;
  }

  function renderMap() {
    const host = $('#stations');
    host.innerHTML = STATIONS.map((st) => {
      const list = MISSIONS.filter((m) => m.station === st.id).map(cardFor).join('');
      return `<section class="station" data-station="${st.id}" aria-labelledby="station-title-${st.id}"><header class="station-head"><span class="station-num" aria-hidden="true">${pad(st.id)}</span><div><p class="eyebrow">${esc(st.kicker)}</p><h3 id="station-title-${st.id}">${esc(st.title)}</h3><p>${esc(st.summary)}</p></div></header><ol class="mission-grid">${list}</ol></section>`;
    }).join('');
    updateProgress();
  }

  function renderChoices(m, solved) {
    const host = $('#missionChoices');
    host.innerHTML = '';
    m.choices.forEach((choice, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-choice';
      b.dataset.choice = String(i);
      b.innerHTML = `<span class="choice-letter" aria-hidden="true">${LETTERS[i]}</span><span>${esc(choice)}</span>`;
      if (solved) {
        b.disabled = true;
        if (i === m.answer) {
          b.classList.add('is-correct');
          b.setAttribute('aria-label', 'Resposta correta: ' + choice);
        }
      } else {
        b.addEventListener('click', () => answerChoice(i));
      }
      host.appendChild(b);
    });
  }

  function showFeedback(ok, text) {
    const el = $('#missionFeedback');
    el.textContent = text;
    el.classList.toggle('is-correct', ok);
    el.classList.toggle('is-wrong', !ok);
  }

  function answerChoice(index) {
    const m = missionOf(currentMission);
    if (!m || isDone(m.id)) return;
    if (index === m.answer) {
      state.answers[m.id] = index;
      if (!state.done.includes(m.id)) state.done.push(m.id);
      saveState();
      updateProgress();
      renderMap();
      renderChoices(m, true);
      showFeedback(true, 'Correto! ' + m.feedback);
      $('#missionFeedback').focus({ preventScroll: true });
      $('#missionTakeaway').hidden = false;
      $('#missionTakeawayText').textContent = m.takeaway;
      const status = $('#srStatus');
      if (status) { status.textContent = ''; window.setTimeout(() => { status.textContent = 'Capítulo ' + m.id + ' concluído. ' + m.takeaway; }, 30); }
    } else {
      const button = $('#missionChoices [data-choice="' + index + '"]');
      if (button) { button.classList.add('is-wrong'); button.setAttribute('aria-label', 'Resposta incorreta: ' + m.choices[index]); }
      showFeedback(false, 'Ainda não. Releia a ideia-chave e tente outra alternativa.');
    }
  }

  function pausePodcast() {
    const v = $('#podcastPlayer');
    if (v) { try { v.pause(); } catch (_) {} }
  }

  function openMission(id, opts) {
    const m = missionOf(Number(id));
    if (!m) return;
    currentMission = m.id;
    const st = stationOf(m.station);
    $('#mapView').hidden = true;
    $('#passportView').hidden = true;
    $('#missionView').hidden = false;

    $('#missionStation').textContent = st.kicker + ' · ' + st.title;
    $('#missionProgress').textContent = `Capítulo ${m.id} de ${TOTAL}`;
    $('#missionTitle').textContent = m.title;
    $('#missionMeta').textContent = `Capítulo ${m.id} • p. ${m.pages}`;
    $('#missionIdea').textContent = m.idea;
    $('#missionQuestion').textContent = m.question;
    $('#missionFeedback').textContent = '';
    $('#missionFeedback').className = 'quiz-feedback';
    const solved = isDone(m.id);
    renderChoices(m, solved);
    $('#missionTakeaway').hidden = !solved;
    $('#missionTakeawayText').textContent = solved ? m.takeaway : '';
    if (solved) showFeedback(true, 'Você já concluiu esta missão. ' + m.feedback);

    const opening = $('#openingPodcast');
    if (opening) {
      opening.hidden = m.id !== 1;
      if (m.id !== 1) pausePodcast();
    }
    $('#prevMission').disabled = m.id === 1;
    $('#nextMission').textContent = m.id === TOTAL ? 'Ver passaporte →' : 'Próximo capítulo →';
    document.title = `Capítulo ${m.id} — ${m.title} • Livro 6 ANO`;
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#missionTitle')?.focus({ preventScroll: true }), 50);
  }

  function showMap(opts) {
    currentMission = null;
    pausePodcast();
    $('#missionView').hidden = true;
    $('#passportView').hidden = true;
    $('#mapView').hidden = false;
    renderMap();
    document.title = 'Livro 6 ANO — Expedição Bem-Estar';
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#mapTitle')?.focus({ preventScroll: true }), 50);
  }

  function showPassport() {
    currentMission = null;
    pausePodcast();
    $('#mapView').hidden = true;
    $('#missionView').hidden = true;
    $('#passportView').hidden = false;
    const done = state.done.length;
    $('#passportCount').textContent = done === 0 ? 'Você ainda não concluiu nenhum capítulo. Escolha uma missão no mapa para começar.' : `Você visitou e concluiu ${done} de ${TOTAL} capítulos.`;
    $('#passportFill').style.width = `${Math.round(done / TOTAL * 100)}%`;
    const list = $('#passportList');
    if (done === 0) {
      list.innerHTML = '<p class="passport-empty">Seu passaporte está em branco por enquanto. Cada desafio concluído deixa uma marca aqui.</p>';
    } else {
      const doneMissions = MISSIONS.filter((m) => isDone(m.id));
      list.innerHTML = '<h2 class="passport-list-title">Capítulos do seu percurso</h2><ol class="passport-list">' + doneMissions.map((m) => `<li><span class="passport-check" aria-hidden="true">✓</span><span><strong>${esc(m.title)}</strong> <span>(${esc(m.pages)})</span></span></li>`).join('') + '</ol>';
    }
    document.title = 'Meu passaporte • Livro 6 ANO';
    scrollTop();
    window.setTimeout(() => $('#passportTitle')?.focus({ preventScroll: true }), 50);
  }

  function renderAnswerKey() {
    const host = $('#answerKey');
    if (!host) return;
    host.innerHTML = STATIONS.map((st) => {
      const items = MISSIONS.filter((m) => m.station === st.id).map((m) => {
        return `<li><strong>${m.id}. ${esc(m.title)}</strong> — resposta <strong>${LETTERS[m.answer]}</strong> (${esc(m.choices[m.answer])}). ${esc(m.feedback)}</li>`;
      }).join('');
      return `<details class="teacher-details"><summary>${esc(st.kicker)} — ${esc(st.title)} (${MISSIONS.filter((m) => m.station === st.id).length} capítulos)</summary><ol class="answer-list">${items}</ol></details>`;
    }).join('');
  }

  function switchView(view) {
    if (view !== 'student' && view !== 'teacher') return;
    const isTeacher = view === 'teacher';
    $('#view-student').hidden = isTeacher;
    $('#view-teacher').hidden = !isTeacher;
    $('#tab-student').setAttribute('aria-selected', String(!isTeacher));
    $('#tab-teacher').setAttribute('aria-selected', String(isTeacher));
    $('#tab-student').tabIndex = isTeacher ? -1 : 0;
    $('#tab-teacher').tabIndex = isTeacher ? 0 : -1;
    const toggle = $('#mobileViewToggle');
    toggle.textContent = isTeacher ? 'Aluno(a)' : 'Professor(a)';
    toggle.setAttribute('aria-label', isTeacher ? 'Voltar à visão do aluno' : 'Abrir área do professor');
    document.body.dataset.view = view;
    if (isTeacher) pausePodcast();
    scrollTop();
    if (isTeacher) window.setTimeout(() => $('#teacherTitle')?.focus({ preventScroll: true }), 50);
    else window.setTimeout(() => ($('#missionView').hidden ? $('#mapTitle') : $('#missionTitle'))?.focus({ preventScroll: true }), 50);
  }

  function openReset() {
    const dialog = $('#resetDialog');
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else if (window.confirm('Apagar seu progresso neste dispositivo?')) resetAll();
  }

  function resetAll() {
    state = defaultState();
    saveState();
    renderMap();
    showMap({focus: false});
    switchView('student');
    const toast = $('#toast');
    if (toast) { toast.textContent = 'Expedição reiniciada. Um novo caminho espera por você.'; toast.classList.add('is-visible'); window.setTimeout(() => toast.classList.remove('is-visible'), 4200); }
  }

  function initEvents() {
    $('#brandHome').addEventListener('click', () => { switchView('student'); showMap(); });
    $('#tab-student').addEventListener('click', () => switchView('student'));
    $('#tab-teacher').addEventListener('click', () => switchView('teacher'));
    $('#mobileViewToggle').addEventListener('click', () => switchView(document.body.dataset.view === 'teacher' ? 'student' : 'teacher'));
    const tabList = $('.view-tabs');
    if (tabList) {
      tabList.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const target = event.key === 'ArrowLeft' || event.key === 'Home' ? 'student' : 'teacher';
        switchView(target);
        (target === 'teacher' ? $('#tab-teacher') : $('#tab-student')).focus();
      });
    }

    $('#stations').addEventListener('click', (event) => {
      const card = event.target.closest('[data-mission]');
      if (card) openMission(Number(card.dataset.mission));
    });
    $('#startBtn').addEventListener('click', () => {
      if (state.done.length === TOTAL) showPassport();
      else {
        const next = MISSIONS.find((m) => !isDone(m.id)) || MISSIONS[0];
        openMission(next.id);
      }
    });
    $('#passportBtn').addEventListener('click', showPassport);
    $('#passportBack').addEventListener('click', () => showMap());
    $('#backToMap').addEventListener('click', () => showMap());
    $('#prevMission').addEventListener('click', () => { if (currentMission && currentMission > 1) openMission(currentMission - 1); });
    $('#nextMission').addEventListener('click', () => { if (!currentMission) return; if (currentMission < TOTAL) openMission(currentMission + 1); else showPassport(); });
    $('#missionChoices').addEventListener('click', (event) => {
      const b = event.target.closest('button[data-choice]');
      if (b && !b.disabled) answerChoice(Number(b.dataset.choice));
    });
    $('#printPassportBtn').addEventListener('click', () => { document.body.classList.add('printing-passport'); window.print(); });
    window.addEventListener('afterprint', () => document.body.classList.remove('printing-passport'));

    $('#resetBtn').addEventListener('click', openReset);
    $('#cancelReset').addEventListener('click', () => $('#resetDialog').close('cancel'));
    $('#confirmReset').addEventListener('click', () => { $('#resetDialog').close('confirm'); resetAll(); });
    $('#resetDialog').addEventListener('click', (event) => { if (event.target === event.currentTarget) event.currentTarget.close('cancel'); });

    $('#podcastPlayer').addEventListener('ended', () => {});
  }

  function init() {
    if (!storageOK) $('#storageNotice').hidden = false;
    renderMap();
    renderAnswerKey();
    initEvents();
    document.documentElement.dataset.app = 'ready';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
