/* Expedição Bem-Estar — Livro 6 ANO. Versão aprofundada, offline, sem dependências externas. */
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
    "objectives": [
      "Explicar que a alimentação fornece energia e materiais e também se liga a cultura, prazer e convivência.",
      "Reconhecer que saúde depende de vários fatores e que nenhum alimento isolado garante saúde."
    ],
    "reading": [
      {
        "title": "Comida é mais do que combustível",
        "paras": [
          "O corpo trabalha o tempo todo: mantém a temperatura, respira, bombeia sangue, cresce, repara tecidos, move-se e permite que você pense e aprenda. Os alimentos fornecem energia e matéria-prima para esses processos. Carboidratos, proteínas e gorduras são macronutrientes; vitaminas e minerais são micronutrientes. Água e fibras completam esse conjunto.",
          "Mas alimentar-se não é só abastecer uma máquina. A comida carrega memórias, tradições e afetos: um prato pode lembrar a casa de uma avó, uma festa ou um lugar. Escolhas alimentares também expressam cultura, religião e identidade. Comer dá prazer e reúne pessoas — isso não é um detalhe, faz parte do cuidado."
        ]
      },
      {
        "title": "Saúde é uma rede, não uma nota",
        "paras": [
          "Alimentação é importante, mas não explica sozinha o estado de saúde. Sono, movimento, emoções, condições de vida, acesso a serviços e relações também participam. Por isso, culpar uma pessoa por tudo o que come apaga desigualdades reais, como falta de dinheiro para comprar comida ou de tempo para cozinhar.",
          "Também não existe alimento milagroso. Uma fruta boa não apaga o efeito de uma alimentação pouco variada, e um alimento específico não garante saúde. O que ajuda é olhar o conjunto do que se come ao longo do tempo, as condições que tornam certas escolhas possíveis e o que cada alimento oferece. Informação confiável ajuda; promessas de cura perfeita pedem desconfiança."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Alimentação",
        "definition": "Prática social e cotidiana que fornece nutrientes e envolve sabor, cultura, afeto e acesso."
      },
      {
        "term": "Macronutriente",
        "definition": "Nutriente necessário em maior quantidade: carboidrato, proteína ou gordura."
      },
      {
        "term": "Fator de saúde",
        "definition": "Condição que influencia a saúde, como alimentação, sono, movimento, ambiente e acesso a cuidados."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre o cuidado com a alimentação está mais adequada?",
        "choices": [
          "Um alimento milagroso pode compensar uma alimentação pouco variada.",
          "O cuidado vem do conjunto das escolhas, das condições de vida e do prazer de comer.",
          "Uma pessoa é responsável sozinha pela saúde, independentemente do que tem disponível."
        ],
        "answer": 1,
        "feedback": "Nenhum alimento sozinho faz o trabalho de todos. Saúde também depende de acesso, sono, movimento, apoio e contexto — não só de esforço individual."
      },
      {
        "question": "Numa escola, que ação combina mais com a ideia de saúde como uma rede de fatores?",
        "choices": [
          "Proibir lanches e culpar as famílias por não oferecer apenas comida fresca.",
          "Ouvir os estudantes sobre o que comem, o que gostam e o que conseguem acessar antes de planejar mudanças.",
          "Dar uma vitamina diferente para cada estudante e considerar a alimentação resolvida."
        ],
        "answer": 1,
        "feedback": "Mudanças bem pensadas partem do contexto. Ouvir as pessoas ajuda a criar opções possíveis e respeito às diferenças."
      },
      {
        "question": "Qual afirmação combina com a ideia de alimentação saudável apresentada no livro?",
        "choices": [
          "Comer apenas alimentos que prometem limpar o corpo.",
          "Ter variedade, prazer e condições para se alimentar bem, dentro da nossa vida.",
          "Repetir a mesma comida todos os dias para não errar."
        ],
        "answer": 1,
        "feedback": "Alimentação saudável não é prova de virtude nem dieta milagrosa. Ela envolve escolhas, cultura, prazer e condições reais de vida."
      }
    ],
    "care": [
      "Observar como o meu corpo se sente ao longo do dia, sem transformar isso em nota.",
      "Conversar sobre alimentação sem comentar o corpo ou os hábitos de colegas.",
      "Ouvir uma dica de alimentação e perguntar: de onde vem essa informação?",
      "Reconhecer prazer e convivência nas refeições como parte do cuidado."
    ],
    "takeaway": "Cuidar da alimentação é cuidar de várias partes do corpo e da mente ao mesmo tempo.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "EF05CI08",
      "EF69LP33"
    ]
  },
  {
    "id": 2,
    "station": 1,
    "pages": "10–11",
    "title": "Alimentar-se de forma equilibrada",
    "objectives": [
      "Entender equilíbrio como variedade, regularidade e contexto, não como ponto fixo entre alimentos bons e ruins.",
      "Avaliar situações alimentares sem transformar uma escolha isolada em sentença sobre o sujeito."
    ],
    "reading": [
      {
        "title": "Equilíbrio é direção, não platô",
        "paras": [
          "No prato, equilíbrio não significa comer sempre a metade de tudo nem nunca sair de uma regra. Significa combinar alimentos diferentes ao longo dos dias, com quantidades que façam sentido para cada pessoa e cada contexto. Uma refeição mais indulgente não “estraga” a saúde; o padrão habitual conta mais do que um único episódio.",
          "Também não é útil dividir os alimentos em “bons” e “ruins” para sempre. Um alimento pode ter mais açúcar e ser apreciado numa festa; outro pode ser nutritivo e estar indisponível para algumas famílias. Chamar alguém de “fraco por não resistir” ignora sabor, preço, publicidade, tempo e emoções. O que ajuda é olhar o conjunto e perguntar o que pode ser acrescentado."
        ]
      },
      {
        "title": "O que cabe no seu prato real?",
        "paras": [
          "O Guia Alimentar para a População Brasileira propõe preferir alimentos in natura e minimamente processados, usar processados com atenção e evitar o consumo habitual de ultraprocessados. Essa orientação é sobre frequência e padrão, não uma proibição de tudo o que é industrializado nem uma promessa de cura.",
          "Para avaliar o que é possível, entram dinheiro, tempo, transporte, moradia, quem cozinha e o que a família gosta de comer. Mudar algo pequeno — colocar uma fruta, aumentar as cores, dividir o preparo — pode ser mais viável do que copiar um cardápio perfeito da internet. Equilíbrio também combina prazer: comer sem medo e sem culpa faz parte de uma relação saudável com a comida."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Equilíbrio alimentar",
        "definition": "Combinação variada, regular e suficiente de alimentos, considerando o contexto de cada pessoa."
      },
      {
        "term": "In natura",
        "definition": "Alimento obtido diretamente de plantas ou animais, sem ter passado por processamento."
      },
      {
        "term": "Padrão alimentar",
        "definition": "Aquilo que se come com mais frequência ao longo do tempo."
      }
    ],
    "quiz": [
      {
        "question": "Depois de comer bastante doce numa festa, qual pensamento é mais cuidadoso?",
        "choices": [
          "Já estraguei o dia; agora só volto à boa alimentação amanhã.",
          "Um episódio isolado não define minha saúde; eu sigo cuidando das próximas refeições.",
          "Preciso fazer jejum no dia seguinte para compensar."
        ],
        "answer": 1,
        "feedback": "Compensar com jejum ou restrição reforça a culpa e não é necessário. O padrão das refeições ao longo do tempo importa mais."
      },
      {
        "question": "Por que a ideia de alimento bom ou ruim é insuficiente para avaliar a alimentação?",
        "choices": [
          "Porque não existe nenhuma informação nutricional válida.",
          "Porque o tipo, a quantidade, a frequência, a combinação e o contexto mudam o que um alimento significa.",
          "Porque todos os alimentos têm exatamente os mesmos nutrientes."
        ],
        "answer": 1,
        "feedback": "Um alimento pode ser rico em energia e ser apreciado sem culpa; outro pode ser saudável e ainda assim estar fora do alcance de uma família. O contexto evita julgamentos simplistas."
      },
      {
        "question": "Qual atitude combina com alimentar-se de forma equilibrada?",
        "choices": [
          "Nunca comer um alimento de que gosto.",
          "Variar os alimentos e não julgar uma única refeição como certa ou errada.",
          "Seguir a mesma regra rígida para todas as pessoas."
        ],
        "answer": 1,
        "feedback": "Equilíbrio é flexível e relativo: as combinações e mudanças ao longo dos dias contam mais do que uma refeição isolada."
      }
    ],
    "care": [
      "Deixar a próxima refeição com uma cor, um alimento ou um tempero diferente.",
      "Comer com atenção em uma refeição, sem tela ao mesmo tempo.",
      "Trocar “não posso comer isso” por “como isso cabe no meu dia?”.",
      "Evitar fazer comentários sobre o prato ou o corpo de outras pessoas."
    ],
    "takeaway": "Não existe um único prato perfeito; equilíbrio é direção e variedade, não ponto fixo.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "EF05CI08",
      "EF69LP33"
    ]
  },
  {
    "id": 3,
    "station": 1,
    "pages": "12–13",
    "title": "Transformando os alimentos em energia",
    "objectives": [
      "Descrever como a digestão mecânica e a química quebram os alimentos em partes absorvíveis.",
      "Relacionar nutrientes aos principais trechos do trato digestório e à absorção que comporta o corpo."
    ],
    "reading": [
      {
        "title": "Para aproveitar, é preciso quebrar",
        "paras": [
          "Você não aproveita um pedaço de pão inteiro quando ele passa pelo corpo. As moléculas do alimento precisam ser quebradas em unidades menores, capazes de atravessar a parede do intestino e entrar no sangue. A digestão mecânica começa nos dentes e na língua, que trituram e misturam o alimento com a saliva. Depois, movimentos do esôfago e dos intestinos levam o bolo adiante.",
          "A digestão química acontece pela ação de enzimas e de outras substâncias. Na boca, a amilase salivar começa a quebrar amido. No estômago, ácido clorídrico e pepsina atuam principalmente sobre proteínas. No intestino delgado, enzimas do pâncreas e da parede intestinal continuam a quebra de carboidratos, proteínas e gorduras, enquanto a bile ajuda a emulsificar gorduras. O intestino grosso absorve sobretudo água e sais."
        ]
      },
      {
        "title": "Da absorção ao corpo inteiro",
        "paras": [
          "O intestino delgado é o principal local de digestão e absorção. Suas paredes têm dobras e milhões de projeções minúsculas, as vilosidades, que aumentam a superfície de contato. Os nutrientes atravessam essa parede e são levados pelo sangue para as células. Proteínas viram aminoácidos, carboidratos viram glicose e outros açúcares simples, gorduras viram ácidos graxos e glicerol.",
          "Nem todo componente é absorvido do mesmo jeito: as fibras, por exemplo, não são digeridas pelas enzimas humanas, mas servem de alimento a bactérias do intestino e ajudam o funcionamento intestinal. Isso mostra que “digerir” não é transformar tudo em açúcar. Cada alimento é uma mistura e cada etapa tem função própria."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Enzima",
        "definition": "Proteína que acelera uma reação química do corpo, como a quebra de um nutriente."
      },
      {
        "term": "Vilosidade",
        "definition": "Pequena projeção da parede do intestino delgado que amplia a superfície de absorção."
      },
      {
        "term": "Absorção",
        "definition": "Passagem de nutrientes para o sangue ou a linfa atravessando a parede digestória."
      }
    ],
    "quiz": [
      {
        "question": "Qual alternativa explica por que a digestão é necessária?",
        "choices": [
          "Para que o alimento passe mais rápido pelo estômago.",
          "Para quebrar moléculas grandes em partes menores que possam ser absorvidas.",
          "Para que o corpo produza vitaminas que não estão nos alimentos."
        ],
        "answer": 1,
        "feedback": "A absorção depende de partículas pequenas o suficiente para atravessar a parede intestinal. Fibras são a exceção: não são quebradas pelas enzimas humanas."
      },
      {
        "question": "Em que sequência a digestão química costuma acontecer?",
        "choices": [
          "Boca → estômago → intestino delgado → intestino grosso",
          "Intestino grosso → intestino delgado → estômago → boca",
          "Só no estômago → intestino grosso"
        ],
        "answer": 0,
        "feedback": "A amilase começa na boca, o estômago atua sobretudo em proteínas e o intestino delgado continua a quebra e absorve; o grosso absorve água e sais."
      },
      {
        "question": "O que a digestão faz?",
        "choices": [
          "Transforma os nutrientes em partes menores para que sejam absorvidos.",
          "Faz o alimento desaparecer sem deixar nada.",
          "Só começa quando a comida chega ao estômago."
        ],
        "answer": 0,
        "feedback": "A digestão começa na boca e envolve vários órgãos e sucos digestivos. Ela prepara os nutrientes para a absorção."
      }
    ],
    "care": [
      "Mastigar com calma e perceber o sabor em pelo menos uma refeição.",
      "Beber água ao longo do dia, sem substituí-la por bebidas açucaradas.",
      "Lavar as mãos antes de comer e cuidar da higiene dos alimentos.",
      "Evitar conclusões do tipo “o intestino não funciona”: dúvidas pedem profissional, não autodiagnóstico."
    ],
    "takeaway": "O corpo não usa o alimento inteiro: ele precisa ser quebrado e absorvido.",
    "bncc": [
      "CG2",
      "CG7",
      "EF05CI06",
      "EF05CI07",
      "EF69LP33"
    ]
  },
  {
    "id": 4,
    "station": 1,
    "pages": "14–15",
    "title": "A energia da vida",
    "objectives": [
      "Justificar a relação entre digestão, circulação e respiração na obtenção de energia pelas células.",
      "Diferenciar respiração pulmonar (troca de gases) da respiração celular (liberação de energia)."
    ],
    "reading": [
      {
        "title": "A energia chega às células",
        "paras": [
          "O alimento digerido não fica esperando no intestino. A glicose e outros nutrientes entram no sangue e circulam pelo corpo; o oxigênio também chega pelo sangue, depois de ser captado nos pulmões. Nas células, a glicose pode ser transformada em outras moléculas e, em um processo chamado respiração celular, liberar energia útil.",
          "Essa energia é usada para contrair músculos, manter a temperatura, transportar sinais e produzir novas moléculas. Uma parte dela pode ficar disponível em uma molécula chamada ATP, que funciona como uma moeda energética. O processo libera gás carbônico e água. O gás carbônico volta pelo sangue até os pulmões e é eliminado na expiração."
        ]
      },
      {
        "title": "Respirar não é o mesmo que respirar celularmente",
        "paras": [
          "A respiração pulmonar é a entrada e a saída de ar: o oxigênio é levado ao sangue e o gás carbônico é eliminado. A respiração celular é o conjunto de reações no interior das células que retira energia da glicose com participação do oxigênio. Por isso, uma pessoa que para de respirar sofre em poucos minutos: as células ficam sem oxigênio para continuar produzindo energia.",
          "Digestão, circulação e respiração trabalham em conjunto. Se um deles não funciona bem, o corpo todo sente. Mas obter energia não depende de comer mais ou de tomar um “suplemento energético”: depende de comida, ar e de um corpo em funcionamento. Quando essa máquina pede ajuda, ela é avaliada por profissionais, não por um teste caseiro."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Respiração celular",
        "definition": "Reações das células que liberam energia a partir de nutrientes, com participação do oxigênio."
      },
      {
        "term": "ATP",
        "definition": "Molécula que guarda e fornece energia utilizável em processos celulares."
      },
      {
        "term": "Gás carbônico",
        "definition": "Substância produzida na respiração celular e eliminada pelo corpo, sobretudo na expiração."
      }
    ],
    "quiz": [
      {
        "question": "Qual frase descreve corretamente a respiração celular?",
        "choices": [
          "É o movimento dos pulmões ao inspirar e expirar.",
          "É um conjunto de reações que libera energia a partir de nutrientes, com uso de oxigênio.",
          "É a passagem do alimento do esôfago para o estômago."
        ],
        "answer": 1,
        "feedback": "A respiração celular acontece dentro das células, não nos pulmões. Os pulmões e a circulação levam o oxigênio e retiram o gás carbônico."
      },
      {
        "question": "Por que digestão, circulação e respiração precisam trabalhar juntas?",
        "choices": [
          "Porque a digestão precisa do ar para empurrar o alimento.",
          "Porque a digestão fornece nutrientes, o sangue os transporta e a respiração fornece oxigênio para as células liberarem energia.",
          "Porque cada uma dessas funções serve apenas para o coração."
        ],
        "answer": 1,
        "feedback": "Os sistemas são interdependentes: sem nutrientes ou sem oxigênio, as células não conseguem continuar suas reações."
      },
      {
        "question": "Em que trecho acontece a maior parte da digestão e da absorção dos alimentos?",
        "choices": [
          "Boca",
          "Estômago",
          "Intestino delgado"
        ],
        "answer": 2,
        "feedback": "O intestino delgado recebe secreções do fígado e do pâncreas e tem dobras que aumentam a absorção. O intestino grosso absorve água e eletrólitos."
      }
    ],
    "care": [
      "Perceber quando uma refeição fica muito pesada e comer com mais calma na próxima vez.",
      "Praticar movimento de que você gosta, sem transformar exercício em castigo.",
      "Evitar “testes” de respiração ou exercícios extremos para medir energia.",
      "Lembrar: cansaço persistente é assunto de saúde, não motivo de julgamento."
    ],
    "takeaway": "Mastigar ajuda, mas a digestão química e a absorção dependem de um trabalho conjunto de vários órgãos.",
    "bncc": [
      "CG2",
      "CG7",
      "EF05CI06",
      "EF05CI07",
      "EF06CI05",
      "EF06CI06"
    ]
  },
  {
    "id": 5,
    "station": 1,
    "pages": "16–17",
    "title": "Taxa metabólica basal",
    "objectives": [
      "Definir taxa metabólica basal como estimativa do gasto em repouso e distinguir esse gasto do total diário.",
      "Reconhecer que a TMB varia entre pessoas e que não é uma ferramenta para comparar corpos ou prescrever dietas."
    ],
    "reading": [
      {
        "title": "Energia para manter o corpo ligado",
        "paras": [
          "Mesmo parada, uma pessoa gasta energia. O coração bate, os pulmões trabalham, o cérebro mantém atividades, o fígado processa substâncias e a temperatura do corpo é regulada. A taxa metabólica basal — TMB — é uma estimativa da energia usada para manter essas funções básicas em condições de repouso.",
          "O gasto total do dia é maior que a TMB: inclui digestão dos alimentos, atividade física, crescimento e reparo. Por isso, dizer que “a pessoa tem metabolismo lento” com base em um número isolado é pouco informativo. O metabolismo não é uma personalidade nem uma escolha moral."
        ]
      },
      {
        "title": "Números que pedem contexto",
        "paras": [
          "A TMB varia com tamanho do corpo, quantidade de massa muscular, idade, sexo, genética e estado de saúde. Ela pode mudar ao longo da vida. Existem equações para estimá-la, mas erram para pessoas individuais e foram feitas para contextos de pesquisa ou atendimento. Em adolescentes, o corpo está em crescimento: não há por que calcular para decidir quanto comer.",
          "O que é útil para a vida é entender a ideia: o corpo precisa de energia básica e de mais energia conforme as atividades. Comer pouco constantemente não “acelera” o metabolismo de forma saudável. Sono, movimento prazeroso, alimentação suficiente e acompanhamento quando há sintomas são mais seguros do que perseguir um número em aplicativo."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Taxa metabólica basal (TMB)",
        "definition": "Estimativa da energia usada em repouso para manter funções vitais."
      },
      {
        "term": "Metabolismo",
        "definition": "Conjunto de reações que transformam energia e matéria no corpo."
      },
      {
        "term": "Gasto energético total",
        "definition": "Energia gasta pelo corpo num período, somando repouso, digestão, crescimento e atividade."
      }
    ],
    "quiz": [
      {
        "question": "Qual situação mostra que há gasto de energia mesmo em repouso?",
        "choices": [
          "Dormindo, os pulmões e o coração continuam funcionando e o corpo mantém sua temperatura.",
          "Sentado, o cérebro para completamente as atividades.",
          "Em jejum, o corpo não usa nenhuma energia."
        ],
        "answer": 0,
        "feedback": "As funções básicas continuam em um corpo em repouso. É isso que a TMB procura estimar."
      },
      {
        "question": "Qual atitude é mais adequada ao estudar a TMB?",
        "choices": [
          "Usar a equação para definir exatamente quanto cada colega deve comer.",
          "Entender que é uma estimativa que varia entre pessoas e não serve para comparar corpos.",
          "Calcular a própria TMB todos os dias e reduzir a comida até o valor cair."
        ],
        "answer": 1,
        "feedback": "A TMB não é uma meta de consumo nem um diagnóstico. Valores individuais exigem contexto e avaliação profissional."
      },
      {
        "question": "O que é a TMB?",
        "choices": [
          "A energia gasta nos exercícios do dia.",
          "A energia mínima de funcionamento em repouso.",
          "O peso ideal para cada altura."
        ],
        "answer": 1,
        "feedback": "Atividade física e digestão acrescentam gasto. A TMB é uma estimativa de repouso, não uma meta nem uma obrigação de cálculo."
      }
    ],
    "care": [
      "Evitar comparar quanta comida ou energia um colega precisa.",
      "Dormir e se mover de um jeito que faça sentido para a sua vida.",
      "Desconfiar de sites que prometem “acelerar o metabolismo” com truques ou remédios.",
      "Levar cansaço persistente ou mudanças de peso sem explicação para um profissional de saúde."
    ],
    "takeaway": "A TMB é uma medida aproximada de gasto em repouso, não um veredito sobre corpo ou saúde.",
    "bncc": [
      "CG2",
      "CG7",
      "EF05CI08",
      "EF69LP32",
      "EF06MA03"
    ]
  },
  {
    "id": 6,
    "station": 1,
    "pages": "18–19",
    "title": "Do que nosso corpo precisa?",
    "objectives": [
      "Identificar os grupos de nutrientes, a água e as fibras de que o corpo precisa.",
      "Explicar por que necessidades variam e por que suplementos isolados não substituem uma alimentação variada."
    ],
    "reading": [
      {
        "title": "Um conjunto, não um superalimento",
        "paras": [
          "O corpo precisa de carboidratos, proteínas e gorduras em quantidades maiores; vitaminas e minerais em quantidades pequenas; água e fibras para o funcionamento do organismo. As fibras não são digeridas pelas enzimas humanas, mas alimentam bactérias do intestino, ajudam no trânsito intestinal e contribuem para a saciedade. A água participa do transporte de substâncias, da regulação da temperatura e de reações químicas.",
          "Não existe um único alimento que forneça tudo de que precisamos em toda a nossa vida. Leguminosas, cereais integrais, tubérculos, frutas, hortaliças, ovos, leites e outros alimentos se complementam. Comer variado é mais importante do que escolher o “melhor” alimento da lista e abandonar os demais."
        ]
      },
      {
        "title": "Necessidades que mudam",
        "paras": [
          "As quantidades necessárias variam com idade, fase de crescimento, tamanho, atividade, saúde e contexto. Não é produtivo comparar o prato de um colega com o seu. Também existem diferenças de acesso e cultura: um alimento pode ser comum e gostoso em uma família e raro em outra. Respeitar isso é parte de aprender a cuidar.",
          "Suplementos podem ser indicados em situações específicas, mas não substituem refeições variadas. Tomar vitaminas ou minerais sem orientação pode causar excessos e interferências. O caminho é juntar comida de verdade, água, higiene e sono, com auxílio profissional quando necessário."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Micronutriente",
        "definition": "Nutriente necessário em menor quantidade, como vitaminas e minerais."
      },
      {
        "term": "Fibra alimentar",
        "definition": "Parte dos alimentos vegetais que o corpo humano não digere, mas que ajuda o intestino e a microbiota."
      },
      {
        "term": "Variedade alimentar",
        "definition": "Presença de diferentes grupos de alimentos ao longo dos dias."
      }
    ],
    "quiz": [
      {
        "question": "Que afirmação sobre fibras e água está correta?",
        "choices": [
          "Fibras fornecem toda a energia de que o corpo precisa.",
          "Fibras não são digeridas pelas enzimas humanas e a água participa de funções importantes do organismo.",
          "Água e fibras são a mesma coisa e podem ser substituídas por vitamina C."
        ],
        "answer": 1,
        "feedback": "As fibras ajudam o funcionamento intestinal e a microbiota; a água é essencial para transporte, temperatura e reações."
      },
      {
        "question": "Por que uma vitamina isolada não pode substituir a alimentação?",
        "choices": [
          "Porque vitaminas não existem em alimentos.",
          "Porque o corpo precisa de um conjunto de nutrientes, água e fibras que atuam juntos, e não só de uma substância.",
          "Porque a alimentação não fornece vitaminas."
        ],
        "answer": 1,
        "feedback": "Suplementos são indicados em situações específicas, mas não fornecem o conjunto de energia, estrutura, fibras e água de que o corpo precisa. Também não incentivamos o uso por conta própria."
      },
      {
        "question": "Que conjunto melhor representa do que o corpo precisa?",
        "choices": [
          "Só macronutrientes.",
          "Macronutrientes, vitaminas, minerais, água e fibras, em quantidade variada.",
          "Só vitaminas e minerais."
        ],
        "answer": 1,
        "feedback": "As fibras ajudam o intestino e participam da saciedade; a água é essencial. Uma alimentação variada serve a muitas necessidades ao mesmo tempo."
      }
    ],
    "care": [
      "Acrescentar uma fruta, verdura ou leguminosa em uma refeição que já faz parte da sua rotina.",
      "Levar uma garrafa de água para a escola.",
      "Conhecer um alimento típico de outra família ou região sem julgá-lo.",
      "Perguntar a um profissional antes de começar qualquer suplemento."
    ],
    "takeaway": "O corpo não precisa de um superalimento: precisa de um conjunto de alimentos e cuidados.",
    "bncc": [
      "CG2",
      "CG8",
      "EF05CI08"
    ]
  },
  {
    "id": 7,
    "station": 1,
    "pages": "20–21",
    "title": "Índice glicêmico",
    "objectives": [
      "Explicar o que o índice glicêmico mede e por que ele é relativo.",
      "Analisar o efeito de preparo, combinação e porção em vez de rotular um alimento pelo IG."
    ],
    "reading": [
      {
        "title": "O que o índice glicêmico mede",
        "paras": [
          "Depois de comer um alimento com carboidrato, a glicose no sangue tende a subir. O pâncreas libera insulina, que ajuda as células a captar glicose e permite que o fígado e os músculos a armazenem. O índice glicêmico (IG) compara a velocidade com que a glicose sanguínea sobe após uma quantidade fixa de carboidrato disponível, em relação a um alimento de referência (geralmente a glicose ou o pão branco).",
          "Por isso o IG é uma razão experimental, não uma nota de saúde. Um alimento com IG alto não é “vilão” e um com IG baixo não é automaticamente “bom”. O IG não considera os outros nutrientes nem a porção que uma pessoa realmente come; isso é mais bem avaliado pela carga glicêmica em uma refeição."
        ]
      },
      {
        "title": "O prato inteiro muda a resposta",
        "paras": [
          "Fibras, proteínas e gorduras podem atrasar o esvaziamento do estômago e a absorção de carboidratos. O preparo também interfere: um carboidrato muito cozido é digerido mais rápido; a comida menos processada, com fibras, costuma liberar glicose devagar. A presença de feijão, ovos, salada ou peixe muda a resposta do arroz; a quantidade de arroz também.",
          "Para a maioria das pessoas, não há motivo para decorar listas de IG e proibir frutas ou tubérculos. Pessoas com diabetes contam com orientação individual. Para o restante, o IG lembra que alimentos não atuam isolados e que o contexto da refeição importa mais do que um número isolado em tabela."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Glicose",
        "definition": "Açúcar simples usado pelas células como fonte de energia."
      },
      {
        "term": "Insulina",
        "definition": "Hormônio que ajuda a conduzir a glicose do sangue para as células e a armazená-la."
      },
      {
        "term": "Índice glicêmico",
        "definition": "Medida experimental da velocidade da resposta glicêmica a um carboidrato, comparada a uma referência."
      }
    ],
    "quiz": [
      {
        "question": "O que pode diminuir a velocidade de absorção de um carboidrato numa refeição?",
        "choices": [
          "Comer só o carboidrato, bem cozido e sem nada.",
          "Combinar o carboidrato com fibras, proteínas e gorduras, como feijão e salada.",
          "Beber refrigerante junto."
        ],
        "answer": 1,
        "feedback": "A combinação com fibras, proteínas e gorduras modera o esvaziamento do estômago e a absorção. O preparo e a porção também contam."
      },
      {
        "question": "Qual uso do IG é adequado para o dia a dia?",
        "choices": [
          "Transformar o IG em lista de alimentos proibidos.",
          "Lembrar que alimentos diferentes e a combinação da refeição influenciam a resposta glicêmica.",
          "Dizer que uma pessoa com IG baixo está “de dieta” e saudável."
        ],
        "answer": 1,
        "feedback": "O IG é uma pista para entender respostas do corpo. Não classifica uma pessoa nem substitui a análise do conjunto da alimentação."
      },
      {
        "question": "O que o índice glicêmico mede?",
        "choices": [
          "A quantidade total de vitaminas do alimento.",
          "A velocidade da resposta da glicose comparada a um alimento de referência.",
          "Se o alimento é gorduroso."
        ],
        "answer": 1,
        "feedback": "Um alimento com IG mais alto pode fazer parte de uma refeição equilibrada. O IG não classifica sozinho a qualidade da alimentação."
      }
    ],
    "care": [
      "Observar o que acompanha o carboidrato na sua refeição — uma leguminosa, legumes ou uma proteína.",
      "Escolher versões com fibras quando fizer sentido para o seu contexto.",
      "Não usar o IG para proibir frutas ou alimentos preferidos.",
      "Discutir gráficos e porcentagens com calma, perguntando o que exatamente está sendo medido."
    ],
    "takeaway": "Medidas de laboratório não substituem o olhar para o prato inteiro e para a alimentação ao longo do tempo.",
    "bncc": [
      "CG2",
      "CG7",
      "EF05CI08",
      "EF69LP32",
      "EF06MA13"
    ]
  },
  {
    "id": 8,
    "station": 2,
    "pages": "22–27",
    "title": "Carboidratos",
    "objectives": [
      "Diferenciar tipos de carboidratos e explicar suas funções no corpo.",
      "Reconhecer fibras e escolhas variadas em lugar de classificar carboidratos como “o vilão”."
    ],
    "reading": [
      {
        "title": "Uma família com muitos membros",
        "paras": [
          "Carboidratos são moléculas formadas por carbono, hidrogênio e oxigênio. Os mais simples são os monossacarídeos, como glicose, frutose e galactose. Dois açúcares simples ligados formam dissacarídeos: sacarose (açúcar comum), lactose (do leite) e maltose. Polissacarídeos são cadeias longas, como o amido dos cereais e tubérculos, o glicogênio armazenado no fígado e nos músculos e a celulose, uma fibra vegetal.",
          "O corpo digere o amido e o transforma em glicose. Já a celulose e outras fibras não são quebradas pelas enzimas humanas; ainda assim, são valiosas porque alimentam bactérias intestinais, retêm água e colaboram para o trânsito do intestino. Chamar todos os carboidratos de “açúcar” esconde essa diversidade."
        ]
      },
      {
        "title": "Energia, reserva e contexto",
        "paras": [
          "A glicose é uma fonte importante, sobretudo para o cérebro e para músculos em atividade. Quando sobra, o corpo guarda parte como glicogênio no fígado e nos músculos; quantidades extras podem ser convertidas em gordura. Isso não é motivo para cortar carboidratos: o que importa é quantidade, tipo e combinação.",
          "Arroz, pão, macarrão, batata, mandioca e cereais fornecem amido; frutas e leite trazem outros açúcares; feijões, lentilhas, aveia, frutas e hortaliças fornecem fibras. Uma alimentação com mais integrais e leguminosas tende a oferecer mais fibras e uma absorção mais gradual. Mas restrições radicais podem tirar fontes de energia e de fibra e são especialmente arriscadas em quem está crescendo."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Monossacarídeo",
        "definition": "Carboidrato simples, como glicose e frutose."
      },
      {
        "term": "Amido",
        "definition": "Polissacarídeo de reserva dos vegetais, presente em cereais, tubérculos e leguminosas."
      },
      {
        "term": "Glicogênio",
        "definition": "Forma de armazenamento de glicose no fígado e nos músculos."
      },
      {
        "term": "Fibra",
        "definition": "Carboidrato vegetal que o corpo humano não digere, com funções no intestino e na saciedade."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação diferencia corretamente amido e fibra?",
        "choices": [
          "Ambos são digeridos do mesmo modo e viram glicose.",
          "O amido é quebrado em glicose; a fibra não é digerida pelas enzimas humanas e ajuda o intestino.",
          "A fibra só existe em alimentos açucarados."
        ],
        "answer": 1,
        "feedback": "O amido fornece glicose; as fibras têm funções digestivas e prebióticas, mesmo sem serem absorvidas como nutriente energético."
      },
      {
        "question": "Uma refeição só de pão e suco é uma escolha de carboidratos. Qual leitura é mais cuidadosa?",
        "choices": [
          "É proibida para qualquer pessoa.",
          "Fornece energia, mas convém variar e incluir fibras, proteínas e outros alimentos quando possível.",
          "Não contém carboidratos porque o pão não é doce."
        ],
        "answer": 1,
        "feedback": "A crítica não é “carboidrato faz mal”, e sim variedade e combinação. Pão e suco são uma parte do cardápio, não o cardápio inteiro."
      },
      {
        "question": "Qual afirmação sobre carboidratos é mais adequada?",
        "choices": [
          "São todos iguais e devem ser evitados.",
          "São uma família de nutrientes com fontes diferentes e várias funções.",
          "Só existem nos doces."
        ],
        "answer": 1,
        "feedback": "Cereais, tubérculos, frutas, leguminosas e fibras também fornecem carboidratos ou fibras. O tipo, a quantidade e o preparo importam."
      }
    ],
    "care": [
      "Incluir feijão, lentilha, aveia ou fruta em uma refeição do dia.",
      "Comparar duas embalagens de cereal pela lista de ingredientes e pelas fibras.",
      "Evitar chamar alguém de “viciado em carboidrato”.",
      "Escolher uma versão integral ou menos doce quando ela couber no seu orçamento e no seu gosto."
    ],
    "takeaway": "Evitar a categoria inteira de carboidratos tira fontes de energia e fibra; variedade é o melhor caminho.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "EF05CI08",
      "EF69LP33"
    ]
  },
  {
    "id": 9,
    "station": 2,
    "pages": "28–33",
    "title": "Proteínas",
    "objectives": [
      "Explicar que proteínas são formadas por aminoácidos e participam da construção e do funcionamento do corpo.",
      "Comparar fontes animais e vegetais sem transformar “tipo de proteína” em marca de saúde."
    ],
    "reading": [
      {
        "title": "Tijolos e ferramentas do corpo",
        "paras": [
          "Proteínas são cadeias de aminoácidos. O corpo usa alguns como material para crescer e reparar músculos, pele, ossos e outros tecidos; outros formam enzimas, anticorpos, hormônios e transportadores. O corpo precisa de cerca de 20 aminoácidos diferentes. Alguns são chamados essenciais porque temos de obtê-los dos alimentos; outros conseguimos produzir.",
          "Uma proteína é chamada de completa quando fornece quantidades adequadas dos aminoácidos essenciais. Leite, ovos, carnes, peixes e soja são exemplos. Muitas plantas têm poucos aminoácidos em uma proteína, mas isso não as torna inúteis: feijão e arroz, por exemplo, se complementam. Uma alimentação variada de leguminosas, cereais, sementes e vegetais atende às necessidades de quem escolhe não comer carne."
        ]
      },
      {
        "title": "Além do músculo e do pote",
        "paras": [
          "Proteína não serve só para “ganhar massa”. Ela age em processos que escapam à academia: defesa, formação de enzimas, transporte reparo. A necessidade varia com idade, crescimento, treino e estado de saúde. A maioria das pessoas que come com variedade obtém o suficiente sem precisar de suplementos.",
          "Os rótulos “alto valor biológico” podem incentivar julgamentos: alimento de origem animal não é automaticamente melhor e vegetal não é sinônimo de deficiente. O que importa é o padrão alimentar, a quantidade total, os aminoácidos presentes e a possibilidade de combinar fontes. Excesso de proteína não vira músculo automaticamente; pode ser usado como energia e, em algumas situações, exigir mais trabalho do corpo."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Aminoácido",
        "definition": "Unidade que forma as proteínas; muitos deles precisam vir da alimentação."
      },
      {
        "term": "Proteína completa",
        "definition": "Proteína que fornece todos os aminoácidos essenciais em quantidade adequada."
      },
      {
        "term": "Valor biológico",
        "definition": "Medida de aproveitamento de uma proteína pelo corpo; depende da composição de aminoácidos e da digestão."
      }
    ],
    "quiz": [
      {
        "question": "Por que a combinação arroz + feijão costuma ser destacada na alimentação brasileira?",
        "choices": [
          "Porque os dois juntos formam um carboidrato simples.",
          "Porque fontes vegetais diferentes se complementam em aminoácidos.",
          "Porque o feijão impede a digestão do arroz."
        ],
        "answer": 1,
        "feedback": "Cereais e leguminosas têm perfis de aminoácidos complementares. Combinar alimentos é uma estratégia usual em dietas vegetarianas e na culinária brasileira."
      },
      {
        "question": "Qual mensagem é mais adequada sobre suplementos de proteína em adolescentes?",
        "choices": [
          "São necessários para todo mundo que quer ser saudável.",
          "Só podem ser usados com avaliação profissional; comida variada costuma ser suficiente.",
          "Eles substituem qualquer refeição sem prejuízo."
        ],
        "answer": 1,
        "feedback": "Proteína de suplemento não é atalho. Antes de pensar nela, é necessário avaliar alimentação, saúde e necessidade individual com profissional."
      },
      {
        "question": "Qual ideia é mais adequada sobre fontes de proteína?",
        "choices": [
          "Só carne permite ter proteína suficiente.",
          "Proteína está em alimentos animais e vegetais, e a variedade ajuda a atender às necessidades.",
          "Toda pessoa precisa de suplementos proteicos para ser saudável."
        ],
        "answer": 1,
        "feedback": "Carnes, ovos, leite, peixes, soja, leguminosas, cereais e outros vegetais contribuem. Suplementos dependem de avaliação individual, nunca de regra geral."
      }
    ],
    "care": [
      "Incluir uma leguminosa em uma refeição regular.",
      "Conhecer uma receita de feijão, lentilha ou grão-de-bico e participar do preparo.",
      "Evitar julgar quem come ou não carne.",
      "Perguntar a um profissional antes de usar qualquer suplemento proteico."
    ],
    "takeaway": "Proteínas participam de muitos trabalhos do corpo; sua origem pode ser animal ou vegetal.",
    "bncc": [
      "CG2",
      "CG7",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 10,
    "station": 2,
    "pages": "34–37",
    "title": "Vegetarianismo",
    "objectives": [
      "Distinguir tipos de vegetarianismo e reconhecer que eles podem ser saudáveis com planejamento.",
      "Identificar nutrientes que merecem atenção e valorizar escolhas alimentares sem julgamento."
    ],
    "reading": [
      {
        "title": "Muitos jeitos de ser vegetariano",
        "paras": [
          "Vegetarianismo é o conjunto de práticas que exclui carnes, mas os tipos variam. Ovolactovegetarianos consomem ovos, leite e derivados; lactovegetarianos consomem leite, mas não ovos; ovovegetarianos consomem ovos, mas não leite; veganos excluem todos os produtos de origem animal. As motivações podem estar ligadas a ética animal, saúde, religião, cultura, ambiente ou combinação de fatores.",
          "A dieta vegetariana pode atender às necessidades de uma pessoa em crescimento, mas não basta “retirar a carne”. É preciso planejar variedade, quantidade, energia e fontes de nutrientes que costumam vir de produtos animais. Feijões, grão-de-bico, lentilha, soja, cereais, sementes, castanhas e verduras são protagonistas."
        ]
      },
      {
        "title": "Nutrientes que merecem atenção",
        "paras": [
          "Vitaminas B12 é o ponto mais conhecido: ela não é normalmente produzida por plantas e costuma ser obtida em ovos, leite, peixes e carnes. Veganos precisam de alimentos fortificados ou suplemento orientado por profissional. Ferro, cálcio, zinco, ômega-3 e proteínas também merecem atenção. Ferro vegetal é menos absorvido; combinar com vitamina C, presente em frutas cítricas e outras, ajuda.",
          "Algumas pessoas vegetarianas ouvem que sua comida é “incompleta” ou que “um dia vão adoecer”. Isso é desinformação e desrespeito. Por outro lado, substituir toda a carne por queijos, frituras e ultraprocessados “vegetarianos” também não garante equilíbrio. A pergunta é como compor uma alimentação variada que caiba no orçamento, na cultura e no prazer. Se houver dúvida, um profissional pode ajudar."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Vegetariano",
        "definition": "Quem exclui carnes da alimentação; os tipos variam quanto ao consumo de ovos e leite."
      },
      {
        "term": "Vegano",
        "definition": "Quem exclui todos os alimentos e produtos de origem animal da alimentação e de outras escolhas."
      },
      {
        "term": "Vitamina B12",
        "definition": "Vitamina essencial para o sangue e o sistema nervoso; não costuma ser encontrada em vegetais."
      },
      {
        "term": "Ômega-3",
        "definition": "Família de gorduras ligadas, entre outras funções, à saúde do coração e do cérebro."
      }
    ],
    "quiz": [
      {
        "question": "Qual cuidado é particularmente importante para uma pessoa vegana?",
        "choices": [
          "Comer mais carne uma vez por semana.",
          "Planejar variedade e buscar orientação sobre vitamina B12 e outros nutrientes.",
          "Só comer saladas."
        ],
        "answer": 1,
        "feedback": "B12 costuma exigir alimentos fortificados ou suplemento com orientação. Ferro, cálcio, zinco, ômega-3 e proteína também devem ser acompanhados."
      },
      {
        "question": "Um estudante diz que “vegetariano não tem proteína suficiente”. Qual resposta é mais correta?",
        "choices": [
          "Ele está certo: só carne tem proteína.",
          "Combinações de leguminosas, cereais, soja e outros vegetais podem fornecer proteínas adequadas.",
          "Vegetarianos não precisam comer proteínas."
        ],
        "answer": 1,
        "feedback": "Fontes vegetais diferentes se complementam. A necessidade depende do padrão alimentar e do planejamento."
      },
      {
        "question": "Qual cuidado é importante em uma alimentação vegetariana?",
        "choices": [
          "Basta tirar a carne e comer qualquer coisa.",
          "Planejar variedade e conversar sobre nutrientes como a vitamina B12.",
          "Toda pessoa vegetariana precisa de carne uma vez por semana."
        ],
        "answer": 1,
        "feedback": "B12 merece atenção, e proteínas, ferro, cálcio e ômega-3 também podem ser acompanhados. Escolher vegetarianismo não é erro."
      }
    ],
    "care": [
      "Conhecer a história e os motivos de uma escolha alimentar diferente da sua.",
      "Experimentar uma receita vegetariana e conversar sobre seu preparo.",
      "Se você segue dieta vegetariana, anotar dúvidas para conversar com profissional e familiares.",
      "Não chamar uma escolha ética ou religiosa de “moda”."
    ],
    "takeaway": "Escolhas alimentares são culturais e éticas; informação sem julgamento é o caminho.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 11,
    "station": 2,
    "pages": "38–43",
    "title": "Lipídios ou gorduras",
    "objectives": [
      "Explicar funções das gorduras e distinguir os principais tipos.",
      "Avaliar fontes e preparos com base em qualidade, quantidade e contexto, sem tratar gordura como inimiga."
    ],
    "reading": [
      {
        "title": "Gordura também é nutriente",
        "paras": [
          "Lipídios fornecem energia, isolam e protegem órgãos, compõem membranas celulares e ajudam na absorção das vitaminas A, D, E e K. Também transportam aromas e dão paladar e textura à comida. Sem nenhuma gordura, a vida não funciona. Por isso, “comer gordura engorda” é uma simplificação cruel e incorreta: o corpo usa e armazena energia independentemente da origem dos nutrientes.",
          "A qualidade e a quantidade importam. Gorduras insaturadas aparecem em azeite, abacate, castanhas, sementes e peixes, entre outros. As saturadas predominam em carnes, leite e derivados e em alguns óleos. As trans, especialmente as industriais, foram associadas a risco cardiovascular e seu consumo deve ser muito limitado. Políticas públicas e regras de rotulagem tentaram reduzir sua presença em alimentos industrializados."
        ]
      },
      {
        "title": "O prato e a embalagem",
        "paras": [
          "Um alimento não vira saudável ou doentio só pela gordura que contém. Nozes e castanhas são nutritivas, mas concentram energia; peixes podem ser fonte de proteína e de ômega-3, dependendo da espécie e do preparo. Frituras e produtos recheados podem combinar muita gordura, sal e açúcar, o que não significa que uma pessoa que os come seja “descontrolada”.",
          "Para escolher, olhe a quantidade, a frequência e o que acompanha. Cozinhar, temperar com azeite e experimentar alimentos diferentes costuma ajudar. Também vale desconfiar de rótulos “zero gordura” que prometem saúde: podem ter mais açúcar ou sal e não são melhores só por isso."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Lipídio",
        "definition": "Nome abrangente para gorduras e substâncias semelhantes, como óleos e colesterol."
      },
      {
        "term": "Gordura insaturada",
        "definition": "Tipo de gordura predominante em azeite, abacate, castanhas e peixes."
      },
      {
        "term": "Gordura trans",
        "definition": "Tipo de gordura associado a risco cardiovascular; o consumo habitual deve ser evitado."
      }
    ],
    "quiz": [
      {
        "question": "Qual função os lipídios NÃO têm?",
        "choices": [
          "Ajudar na absorção de vitaminas A, D, E e K.",
          "Fornecer energia e compor estruturas do corpo.",
          "Fornecer todos os aminoácidos essenciais sem precisar de proteína."
        ],
        "answer": 2,
        "feedback": "Aminoácidos são fornecidos pelas proteínas. Os lipídios têm funções próprias e não substituem as proteínas."
      },
      {
        "question": "Ao escolher entre dois alimentos parecidos, qual estratégia ajuda mais?",
        "choices": [
          "Escolher sempre o que diz “sem gordura”.",
          "Comparar ingredientes, porção e tipo de gordura, evitando julgar só pelo rótulo.",
          "Eliminar todas as gorduras do dia."
        ],
        "answer": 1,
        "feedback": "Olhar o conjunto e as quantidades evita decisões precipitadas. “Sem gordura” não significa automaticamente mais saudável."
      },
      {
        "question": "Qual frase é mais adequada sobre gorduras?",
        "choices": [
          "Qualquer gordura deve ser eliminada para ter saúde.",
          "Gorduras são necessárias em quantidades e tipos adequados; não são todas iguais.",
          "Só a manteiga tem gordura."
        ],
        "answer": 1,
        "feedback": "Abacate, castanhas, azeite, peixes, leite e outros alimentos têm gorduras diferentes. Quantidade, tipo e variedade importam."
      }
    ],
    "care": [
      "Experimentar um combo diferente de gordura: azeite, castanhas ou abacate em vez de fritura, quando fizer sentido.",
      "Ler a ordem dos ingredientes de um salgadinho e de uma castanha.",
      "Não chamar alimentos de “proibidos”.",
      "Cuidar da quantidade de sal e açúcar que acompanha o que você escolhe."
    ],
    "takeaway": "Nutriente não é personalidade: gordura não é boa nem má sozinha.",
    "bncc": [
      "CG2",
      "CG7",
      "EF05CI08",
      "EF69LP33"
    ]
  },
  {
    "id": 12,
    "station": 2,
    "pages": "44–51",
    "title": "Vitaminas",
    "objectives": [
      "Explicar que vitaminas são micronutrientes com funções específicas e que variam em solubilidade.",
      "Avaliar o papel da alimentação variada e os riscos de suplementação por conta própria."
    ],
    "reading": [
      {
        "title": "Pequenas quantidades, funções grandes",
        "paras": [
          "Vitaminas não fornecem energia como os macronutrientes, mas participam das reações que permitem usá-la. São necessárias em pequenas quantidades. A vitamina A participa da visão e da manutenção de tecidos; a D ajuda na absorção e uso de cálcio e fósforo; a C atua na formação de colágeno e na defesa antioxidante; as vitaminas do complexo B participam de reações de produção de energia e de outras funções.",
          "Há vitaminas hidrossolúveis, como C e as do complexo B, que o corpo excreta em parte pela urina, e lipossolúveis, como A, D, E e K, que dependem de gorduras para serem absorvidas e podem se acumular no organismo. Por isso, “quanto mais vitamina, melhor” não é verdade: megadoses podem fazer mal."
        ]
      },
      {
        "title": "Alimentação antes da cápsula",
        "paras": [
          "Frutas, hortaliças, carnes, ovos, leite, peixes, legumes e grãos oferecem combinações de vitaminas. Alimentos fortificados, como certos leites e farinhas, ajudam a prevenir carências em populações. Nenhuma dessas fontes é milagrosa: o que previne a falta é a variedade e o acesso a uma alimentação suficiente; a suplementação é indicada por profissional quando há deficiência confirmada ou alto risco.",
          "Cansar-se, ter quedas de cabelo ou dores nas articulações pode ter várias causas e não autoriza autodiagnóstico de falta de vitamina. Também não se deve introduzir suplementos sem conversar com responsáveis e profissionais. Suplemento não é vitamina de brinquedo: pode interagir com outros medicamentos e trazer riscos."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Vitamina hidrossolúvel",
        "definition": "Vitamina que se dissolve em água; as do complexo B e a C fazem parte desse grupo."
      },
      {
        "term": "Vitamina lipossolúvel",
        "definition": "Vitamina que se dissolve em gordura, como A, D, E e K; depende da absorção de gorduras."
      },
      {
        "term": "Suplemento",
        "definition": "Produto que complementa a alimentação em situações específicas; não é remédio nem garantia de saúde."
      }
    ],
    "quiz": [
      {
        "question": "Por que tomar megadoses de vitamina A ou D pode ser mais arriscado do que tomar vitamina C em excesso?",
        "choices": [
          "Porque as vitaminas A e D são lipossolúveis e podem se acumular no corpo.",
          "Porque a vitamina C não pode ser obtida em alimentos.",
          "Porque as vitaminas A e D não são encontradas em alimentos."
        ],
        "answer": 0,
        "feedback": "Vitamina A, D, E e K são lipossolúveis e armazenadas. Excesso pode trazer riscos. Qualquer suplemento exige orientação."
      },
      {
        "question": "Qual afirmação está mais adequada?",
        "choices": [
          "Toda pessoa que se sente cansada deve tomar um multivitamínico.",
          "Uma alimentação variada oferece vitaminas; sintomas persistentes devem ser avaliados por profissionais.",
          "Vitaminas são fontes de energia."
        ],
        "answer": 1,
        "feedback": "Vitaminas participam das reações, mas não são combustível. Cansaço tem muitas causas e suplemento não é resposta automática."
      },
      {
        "question": "Como ter vitaminas suficientes no dia a dia?",
        "choices": [
          "Tomar um multivitamínico todos os dias sem orientação.",
          "Comer alimentos variados e, se houver dúvida, procurar orientação profissional.",
          "Beber apenas sucos de frutas."
        ],
        "answer": 1,
        "feedback": "A suplementação em excesso pode trazer riscos, e nenhum suplemento substitui avaliação profissional quando há sintomas."
      }
    ],
    "care": [
      "Incluir uma fruta ou hortaliça de cor diferente no prato.",
      "Ler no rótulo se o alimento é fortificado e conversar sobre isso.",
      "Não tomar multivitamínico por conta própria.",
      "Evitar testar sintomas na internet e procurar um profissional quando houver incômodo persistente."
    ],
    "takeaway": "Variedade de alimentos costuma oferecer uma combinação de micronutrientes; mais não é sempre melhor.",
    "bncc": [
      "CG2",
      "CG8",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 13,
    "station": 2,
    "pages": "52–57",
    "title": "Minerais",
    "objectives": [
      "Explicar funções de alguns minerais e reconhecer suas principais fontes alimentares.",
      "Compreender por que suplementos minerais podem ser perigosos quando usados sem orientação."
    ],
    "reading": [
      {
        "title": "Minerais em cada canto do corpo",
        "paras": [
          "Cálcio e fósforo participam da estrutura de ossos e dentes; ferro compõe a hemoglobina, que transporta oxigênio no sangue; zinco participa do sistema imune, do crescimento e de reações enzimáticas; magnésio e potássio atuam em músculos e nervos; o sódio participa do equilíbrio de água no corpo. São exemplos de minerais essenciais, necessários em quantidades pequenas e variadas.",
          "As fontes também variam. Cálcio aparece no leite e derivados, em vegetais verdes escuros e em tofu; ferro, em carnes, feijões, lentilhas e vegetais escuros; zinco, em carnes, castanhas e leguminosas. O corpo absorve melhor o ferro de origem animal, mas a presença de vitamina C na refeição ajuda a aproveitar o ferro vegetal."
        ]
      },
      {
        "title": "A dose certa não é “mais”",
        "paras": [
          "Muitos minerais competem entre si e participam de processos delicados. Excesso de ferro, zinco ou selênio pode intoxicar o corpo; excesso de sódio aparece em produtos industrializados e temperos prontos e se relaciona à pressão arterial. Já a falta de cálcio por longos períodos prejudica os ossos, a de ferro causa anemia e a de zinco pode afetar crescimento e defesa.",
          "Por isso, suplementos de ferro e outros minerais só devem ser usados com indicação e acompanhamento. Não é correto “tomar ferro porque estou cansada” nem competir para ver quem toma mais. A prioridade é uma alimentação variada, suficiente e segura, com água potável e acesso a avaliação quando houver sintomas."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Mineral",
        "definition": "Nutriente inorgânico necessário em pequenas quantidades, como ferro, cálcio e zinco."
      },
      {
        "term": "Hemoglobina",
        "definition": "Proteína do sangue que transporta oxigênio; contém ferro."
      },
      {
        "term": "Sódio",
        "definition": "Mineral presente no sal de cozinha e em muitos alimentos industrializados; tem relação com pressão arterial."
      }
    ],
    "quiz": [
      {
        "question": "Qual mineral faz parte da hemoglobina e ajuda a transportar oxigênio?",
        "choices": [
          "Ferro",
          "Cálcio",
          "Sódio"
        ],
        "answer": 0,
        "feedback": "O ferro é componente da hemoglobina. Fontes incluem carnes, feijões, lentilhas e vegetais escuros; a vitamina C ajuda na absorção do ferro vegetal."
      },
      {
        "question": "Por que não é seguro começar um suplemento de ferro por conta própria?",
        "choices": [
          "Porque ferro não é encontrado em alimentos.",
          "Porque o excesso de ferro pode ser tóxico e a carência exige diagnóstico.",
          "Porque ferro só serve para adultos."
        ],
        "answer": 1,
        "feedback": "A suplementação precisa de avaliação: excesso e falta de ferro fazem mal. Exames e sintomas fora do comum devem ser vistos por profissionais."
      },
      {
        "question": "Qual é um exemplo de mineral importante para ossos e dentes?",
        "choices": [
          "Cálcio",
          "Vitamina C",
          "Proteína"
        ],
        "answer": 0,
        "feedback": "Cálcio e fósforo participam da estrutura óssea. Vitamina C é vitamina e proteína é macronutriente."
      }
    ],
    "care": [
      "Combinar feijão ou verdura com uma fruta cítrica na refeição.",
      "Incluir laticínio, vegetal verde escuro ou tofu nas possibilidades do dia.",
      "Usar menos temperos prontos quando for possível, sentindo o sabor dos alimentos.",
      "Levar dúvidas sobre cansaço ou segurança da água para um adulto de confiança."
    ],
    "takeaway": "Minerais não são remédios milagrosos: vêm do conjunto da alimentação.",
    "bncc": [
      "CG2",
      "CG8",
      "EF05CI08"
    ]
  },
  {
    "id": 14,
    "station": 3,
    "pages": "58–63",
    "title": "Dietas",
    "objectives": [
      "Distinguir padrão alimentar de dieta restritiva e reconhecer as promessas rápidas.",
      "Explicar por que mudanças duradouras devem ser sustentáveis e respeitar contexto e saúde emocional."
    ],
    "reading": [
      {
        "title": "“Dieta” pode significar coisas diferentes",
        "paras": [
          "Em ciência, dieta é a aquisição habitual de alimentos por uma pessoa ou grupo. Na vida cotidiana, a palavra costuma designar um plano alimentar destinado a perder peso, quase sempre com restrições: sem carboidrato, sem gordura, sem jantar, “detox”, jejuns longos. Muitas dessas propostas prometem resultados em poucos dias e exigem uma disciplina que quase ninguém sustenta.",
          "Quando a restrição é severa, o corpo pode sentir fome, energia, tontura ou ansiedade. A pessoa tende a abandonar, comer em excesso e recuperar o peso, o que alimenta culpa. Isso não é falta de vontade: é o efeito de um plano que não se encaixa na vida e que, muitas vezes, ignora acesso, trabalho, sono, emoções e saúde."
        ]
      },
      {
        "title": "O que ajuda de verdade",
        "paras": [
          "O que funciona para uma pessoa pode não funcionar para outra. Em vez de escolher a dieta mais da moda, vale olhar o que é possível manter: refeições regulares, variedade, prazer, exercício agradável, sono, apoio e acompanhamento quando há doença. Em condições como anorexia, bulimia ou binge eating, restrições por conta própria podem agravar o quadro; é preciso ajuda especializada.",
          "Desconfie de promessas guarnecidas por antes e depois, chás milagrosos, “detox” e números absolutos de quilos. Se um plano exige que você deixe de comer grupos inteiros, evite convivências e se sinta culpada, isso é um sinal de alerta. A relação com a comida não precisa ser uma guerra."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Dieta",
        "definition": "Em sentido amplo, padrão habitual de alimentação. Em linguagem popular, plano com restrições, nem sempre baseado em evidências."
      },
      {
        "term": "Efeito rebote",
        "definition": "Recuperação de peso e retorno de hábitos após uma restrição difícil de manter."
      },
      {
        "term": "Dieta milagrosa",
        "definition": "Proposta que promete resultado rápido ou cura sem evidência; costuma restringir alimentos."
      },
      {
        "term": "Autocuidado",
        "definition": "Conjunto de ações que contribuem para a saúde e o bem-estar, sem punição."
      }
    ],
    "quiz": [
      {
        "question": "Qual é uma consequência comum de dietas muito rígidas?",
        "choices": [
          "Aumentam a quantidade de alimentos disponíveis na família.",
          "São difíceis de sustentar e podem gerar culpa e ciclos de restrição e exagero.",
          "Impedem qualquer aprendizado sobre nutrição."
        ],
        "answer": 1,
        "feedback": "A restrição severa não corrige dificuldades da vida. Ela pode agravar a relação com a comida e aumentar o sofrimento."
      },
      {
        "question": "Qual pergunta crítica é mais útil diante de um anúncio de “detox”?",
        "choices": [
          "Qual famoso usa esse produto?",
          "Quem pagou o estudo? A promessa é compatível com o que a ciência diz?",
          "Quantos seguidores tem a pessoa que divulgou?"
        ],
        "answer": 1,
        "feedback": "Todo anúncio tem interesses. Dietas milagrosas raramente demonstram o que prometem e costumam ignorar a evidência."
      },
      {
        "question": "Qual é um problema de uma dieta muito restritiva?",
        "choices": [
          "Nunca muda nada e por isso é fácil.",
          "Pode ser difícil de manter e gerar mais culpa e restrição.",
          "Só serve para pessoas adultas."
        ],
        "answer": 1,
        "feedback": "Não prescreva dietas nem comente o peso de colegas. Se houver sofrimento relacionado a comida ou corpo, procure apoio profissional."
      }
    ],
    "care": [
      "Fazer refeições com alguma regularidade, sem transformar a comida em punição.",
      "Sair de conversas que ridiculam dietas, corpos ou “força de vontade”.",
      "Conhecer histórias de dietas e perguntar quem lucra com elas.",
      "Se comer ou o corpo estiver causando sofrimento, conversar com adulto de confiança e profissional."
    ],
    "takeaway": "Cuidar da alimentação é diferente de cumprir uma regra severa.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "CG10",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 15,
    "station": 3,
    "pages": "64–65",
    "title": "As escolhas certas na alimentação",
    "objectives": [
      "Reconhecer que escolhas alimentares são atravessadas por acesso, renda, tempo e cultura.",
      "Substituir a ideia de escolha perfeita por mudanças possíveis, sem culpa."
    ],
    "reading": [
      {
        "title": "Escolher não acontece no vazio",
        "paras": [
          "A mensagem de que “basta ter força de vontade” esconde condições concretas. Para escolher legumes frescos, é preciso que eles existam perto de casa, caibam no orçamento, possam ser transportados e que haja tempo para lavar e cozinhar. Em famílias que trabalham muitas horas, o prato pode depender de quem cozinha ou do que está disponível no momento.",
          "Renda, transporte, moradia, segurança, publicidade, cultura e acesso à informação moldam o que chega à mesa. Isso não tira a responsabilidade de pessoas e governos por criar ambientes mais saudáveis, mas impede culpar quem tem menos recursos por não seguir um cardápio ideal. Comida é também território de cultura: o que é comum em uma região pode ser raro em outra."
        ]
      },
      {
        "title": "Do “certo” para o possível",
        "paras": [
          "O Guia Alimentar evita listas de alimentos proibidos e propõe um caminho: procure variedade e priorize alimentos in natura e minimamente processados, sem esquecer o prazer e o convívio. Em vez de perguntar “qual é a escolha perfeita?”, pergunte: “o que posso acrescentar, variar ou preparar de forma diferente hoje, dentro das minhas condições?”.",
          "Essa pergunta pode gerar mudanças pequenas: uma fruta no café, mais cores no prato, um prato de feijão com arroz e salada, comparar dois rótulos, partilhar o preparo. A cultura e o prazer entram como critérios, não como prêmios que aparecem depois da obediência. Assim, cuidar da alimentação deixa de ser prova moral e vira aprendizagem."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Escolha alimentar possível",
        "definition": "Decisão que considera o que cada pessoa e família têm acesso, tempo e condições de realizar."
      },
      {
        "term": "Segurança alimentar",
        "definition": "Situação em que as pessoas têm acesso permanente a alimentos suficientes, seguros e adequados à sua cultura."
      },
      {
        "term": "Padrão alimentar",
        "definition": "Conjunto do que se come com mais frequência, não uma refeição isolada."
      }
    ],
    "quiz": [
      {
        "question": "Um estudante diz que não come salada porque não é barata onde mora. Qual resposta é mais adequada?",
        "choices": [
          "“É só se esforçar mais.”",
          "“Faz sentido; acesso e preço influenciam. Vamos conhecer opções que caibam no seu contexto.”",
          "“Então você nunca poderá ser saudável.”"
        ],
        "answer": 1,
        "feedback": "Acesso e preço são reais e precisam entrar no plano. Alimentação saudável não é uma competição individual."
      },
      {
        "question": "Qual pergunta ajuda a melhorar uma refeição sem gerar culpa?",
        "choices": [
          "O que eu proíbo na próxima semana?",
          "O que eu consigo acrescentar ou variar hoje, com o que está disponível?",
          "Por que todos os outros comem melhor que eu?"
        ],
        "answer": 1,
        "feedback": "Pequenos acréscimos possíveis são mais sustentáveis do que metas perfeitas e inalcançáveis."
      },
      {
        "question": "O que ajuda a pensar em escolhas alimentares de forma mais realista?",
        "choices": [
          "Levar em conta contexto, acesso, cultura e o que é possível mudar.",
          "Julgar as escolhas como certas ou erradas.",
          "Só copiar uma dieta da internet."
        ],
        "answer": 0,
        "feedback": "A pergunta não é quem quer mais, mas o que é possível, prazeroso e sustentável para cada pessoa e família."
      }
    ],
    "care": [
      "Pensar em uma coisa simples que pode ser acrescentada à próxima refeição.",
      "Reconhecer uma diferença de acesso entre pessoas e evitar julgamentos.",
      "Experimentar um alimento culturalmente próximo de você ou de outra pessoa.",
      "Compartilhar uma dúvida sobre rótulo ou receita com alguém de confiança."
    ],
    "takeaway": "Contexto importa mais do que rótulos de certo e errado.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10",
      "EF05CI08"
    ]
  },
  {
    "id": 16,
    "station": 3,
    "pages": "66–69",
    "title": "O que é reeducação alimentar?",
    "objectives": [
      "Entender reeducação alimentar como construção de hábitos, não como “começar do zero”.",
      "Identificar atitudes sustentáveis e respeitosas em vez de restrições punitivas."
    ],
    "reading": [
      {
        "title": "Aprender e ajustar, não recomeçar",
        "paras": [
          "A palavra reeducação sugere que a pessoa precisa “corrigir” algo que fazia errado. Mas ninguém nasce sabendo planejar compras, cozinhar, cuidar do tempo ou lidar com emoções. A alimentação é aprendida ao longo da vida, com a família, a escola, a cultura e as condições disponíveis. Reeducar é atualizar esse repertório, e não apagar tudo e começar de novo a cada segunda-feira.",
          "Mudanças duradouras costumam ser pequenas, progressivas e negociadas com a vida real. Experimentar um alimento, planejar uma refeição, colocar água na mesa, aprender uma receita, observar a fome e a saciedade são aprendizados. Nada disso precisa de prazo rígido, contagem de calorias ou promessa de um corpo diferente."
        ]
      },
      {
        "title": "Sem culpa, com cuidado",
        "paras": [
          "A relação com a comida pode carregar regras familiares, medo de engordar, memórias de infância e cobranças. Por isso, um ajuste não é só técnico: envolve acolher o que se sente. Chamar-se de “fraco” depois de comer um bolo não ajuda a mudar hábito nenhum. Também não é necessário compensar com jejum, treino punitivo ou “detox”.",
          "Se a comida, o peso ou a imagem do corpo ocupam muito espaço e causam sofrimento, o melhor é buscar ajuda de profissional e de pessoas de confiança. Reeducação alimentar não é diagnóstico, dieta nem obrigação moral: é um processo de cuidado. Quem apresenta restrições alimentares, alergias, diabetes ou outra condição precisa de plano individual e acompanhamento."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Reeducação alimentar",
        "definition": "Processo gradual de aprender, ajustar e sustentar hábitos ligados à alimentação, respeitando a vida real."
      },
      {
        "term": "Hábito",
        "definition": "Comportamento que se repete de forma regular e que costuma variar com contexto, prática e apoio."
      },
      {
        "term": "Culpa alimentar",
        "definition": "Sentimento de punição por ter comido; costuma aumentar a ansiedade e não ajuda a mudar hábitos."
      }
    ],
    "quiz": [
      {
        "question": "Qual atitude combina com reeducação alimentar?",
        "choices": [
          "Deletar tudo o que você comeu e começar uma dieta severa nesta segunda-feira.",
          "Aprender mudanças possíveis e sustentá-las aos poucos, ajustando conforme o contexto.",
          "Tomar um suplemento que substitui refeições."
        ],
        "answer": 1,
        "feedback": "A reeducação é um processo e não uma punição. Não há prazo único nem começo obrigatoriamente perfeito."
      },
      {
        "question": "Depois de comer um doce que ama, a pessoa diz: “Estraguei minha semana, vou comer tudo”. O que isso revela?",
        "choices": [
          "Que ela não tem caráter.",
          "Um ciclo de culpa e restrição que pode dificultar o cuidado e pede acolhimento.",
          "Que o doce é proibido para todos."
        ],
        "answer": 1,
        "feedback": "A ideia de que um episódio “estraga tudo” é parte de uma relação punitiva com a comida. Cuidar das próximas refeições é suficiente."
      },
      {
        "question": "Qual interpretação combina com reeducação alimentar?",
        "choices": [
          "Cortar alimentos de uma vez para sempre.",
          "Construir mudanças sustentáveis ao longo do tempo, com informação e sem culpa.",
          "Trocar refeições por suplementos."
        ],
        "answer": 1,
        "feedback": "Mudanças duradouras podem ser pequenas e feitas com apoio. O objetivo não é punição."
      }
    ],
    "care": [
      "Trocar uma meta rígida por uma mudança pequena que faça sentido nesta semana.",
      "Comer com atenção em uma refeição e perceber fome e saciedade.",
      "Falar de comida sem usar “fraqueza” ou “pecado”.",
      "Se comer virar sofrimento, procurar um adulto de confiança e ajuda profissional."
    ],
    "takeaway": "Reeducar é aprender e ajustar, não recomeçar do zero nem se privar.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 17,
    "station": 3,
    "pages": "70–71",
    "title": "O enfrentamento da obesidade",
    "objectives": [
      "Reconhecer a obesidade como condição multifatorial e rejeitar explicações baseadas em culpa.",
      "Identificar estigma de peso e defender um cuidado respeitoso, sem comentários sobre corpos."
    ],
    "reading": [
      {
        "title": "Obesidade não é falta de caráter",
        "paras": [
          "Obesidade é uma condição de saúde com muitos fatores: genética, ambiente obesogênico (onde ultraprocessados são abundantes e a vida ativa é difícil), sono, estresse, medicamentos, informações e condições sociais. A relação com o peso não se explica por um único comportamento. Por isso, dizer que “a pessoa é preguiçosa” ou “não se cuida” é ao mesmo tempo incorreto e cruel.",
          "O peso também não é uma medida de valor humano. Pessoas de todos os corpos podem ter hábitos de cuidado diferentes e enfrentam saúde de formas distintas. Ter obesidade não garante uma doença, assim como ter um corpo magro não garante saúde. Números isolados, como a balança, não contam a história toda."
        ]
      },
      {
        "title": "Estigma e cuidado",
        "paras": [
          "O estigma de peso é a depreciação de alguém por causa do corpo. Ele aparece em piadas, bullying, pressões nos esportes, comentários sobre a comida dos outros e até em atendimentos de saúde que ignoram queixas. Essas situações podem levar à ansiedade, à evitação de cuidados e à restrição alimentar. Estigma não motiva saúde; ele machuca.",
          "Cuidar de uma pessoa com obesidade inclui escutar, respeitar e oferecer acesso a uma equipe que avalie saúde de modo amplo. Não é papel da escola diagnosticar, comentar peso ou propor “desafios de emagrecimento”. É papel de todos evitar piadas, acolher e encaminhar dúvidas de saúde para profissionais. Se o tema do peso aparecer, separar pessoas de corpos: “pessoas com obesidade” soa diferente de “as obesas”."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Obesidade",
        "definition": "Condição de saúde multifatorial associada ao excesso de gordura corporal e a outras alterações; não é falha moral."
      },
      {
        "term": "Estigma de peso",
        "definition": "Julgamento e depreciação de alguém por causa de seu corpo ou peso."
      },
      {
        "term": "Ambiente obesogênico",
        "definition": "Contexto que favorece o consumo exagerado de alimentos ultraprocessados e dificulta a atividade física."
      },
      {
        "term": "Pessoa com obesidade",
        "definition": "Forma de linguagem que coloca a pessoa antes da condição."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre obesidade é mais respeitosa e correta?",
        "choices": [
          "É resultado de falta de caráter e de preguiça.",
          "É uma condição multifatorial e deve ser cuidada sem julgamento, junto com outros aspectos da saúde.",
          "Ser magro é a única prova de saúde possível."
        ],
        "answer": 1,
        "feedback": "Peso não mede caráter nem saúde sozinho. O cuidado envolve condições sociais, emocionais, genéticas e de acesso a serviços."
      },
      {
        "question": "Um colega faz uma piada com o corpo de outro estudante. Qual atitude é mais adequada?",
        "choices": [
          "Rir, pois é só brincadeira.",
          "Interromper com respeito e lembrar que corpo não é motivo de piada; procurar um adulto se a situação continuar.",
          "Publicizar a foto da pessoa para denunciar."
        ],
        "answer": 1,
        "feedback": "Estigma não é brincadeira. Interromper e buscar apoio numa relação segura protege quem está sendo exposto, sem expor ainda mais a pessoa."
      },
      {
        "question": "Qual visão sobre obesidade é mais cuidadosa?",
        "choices": [
          "É falta de força de vontade.",
          "É uma condição influenciada por vários fatores; o cuidado deve ser acolhedor e profissional.",
          "É preciso elogiar a magreza e culpar quem tem sobrepeso."
        ],
        "answer": 1,
        "feedback": "Evite diagnosticar ou comentar corpos. Quando o tema surgir, trate com respeito, ouça e encaminhe dúvidas de saúde para profissionais."
      }
    ],
    "care": [
      "Evitar comentários e piadas sobre corpos, inclusive o meu.",
      "Usar “pessoa com obesidade” em vez de rótulos pejorativos.",
      "Interromper uma situação de bullying com apoio de um adulto.",
      "Levar dúvidas sobre peso ou saúde a um profissional, sem autodiagnóstico."
    ],
    "takeaway": "Peso não mede valor, caráter nem saúde sozinho.",
    "bncc": [
      "CG7",
      "CG8",
      "CG10",
      "EF69LP32"
    ]
  },
  {
    "id": 18,
    "station": 3,
    "pages": "72–73",
    "title": "Uso de suplementos alimentares na adolescência",
    "objectives": [
      "Diferenciar suplemento de alimento, medicamento e “fórmula mágica”.",
      "Avaliar quando a suplementação pede orientação profissional e questionar a publicidade."
    ],
    "reading": [
      {
        "title": "O que é suplemento?",
        "paras": [
          "Suplemento alimentar é um produto que complementa a dieta com um ou mais nutrientes — vitaminas, minerais, proteínas, aminoácidos, ácidos graxos — ou outras substâncias. Ele não é um remédio nem um alimento completo. Pode ser útil quando a alimentação não atende a uma necessidade específica, como uma deficiência diagnosticada, uma restrição alimentar ou um período de maior demanda; isso exige avaliação individual.",
          "No Brasil, a Anvisa regula esses produtos, mas regulamentação não significa que sejam necessários para todos. Rótulos prometem “energia”, “performance”, “imunidade” e “corpo saudável”. Tais alegações vendem um imaginário de controle e sucesso que a ciência raramente sustenta para uma pessoa adolescente saudável que se alimenta de forma variada."
        ]
      },
      {
        "title": "O que o corpo faz com os suplementos",
        "paras": [
          "Whey é uma proteína do soro do leite; creatina é um composto que participa da reserva de energia muscular; multivitamínicos contêm vitaminas e minerais em doses variadas. Alguns têm evidência em situações. Mas suplementos podem causar desconfortos, interagir com medicamentos e sobrecarregar órgãos; em adolescentes, atleta amador, objetivos de corpo e comparar-se a influenciadores não justificam uso por conta própria.",
          "Tomar suplemento sem orientação pode substituir a oportunidade de melhorar refeições e sono e ainda custar caro. A pergunta não é “qual suplemento comprar?”, mas “o que está faltando na minha alimentação e na minha vida, e isso precisa de algum suplemento?”. Quem decide isso é um profissional de saúde, junto da pessoa e da família."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Suplemento alimentar",
        "definition": "Produto que complementa a dieta; não é medicamento nem alimento completo."
      },
      {
        "term": "Whey protein",
        "definition": "Proteína extraída do soro do leite, usada como suplemento proteico."
      },
      {
        "term": "Creatina",
        "definition": "Composto envolvido no metabolismo energético muscular, vendido como suplemento."
      },
      {
        "term": "Alegação de saúde",
        "definition": "Promessa sobre benefício à saúde feita em embalagem ou propaganda; nem toda promessa tem evidência."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre suplementos é mais correta?",
        "choices": [
          "Todo adolescente deve usar whey para crescer saudável.",
          "Pode ser indicado em situações específicas, depois de avaliação profissional, não como regra.",
          "Suplemento é remédio e cura doenças."
        ],
        "answer": 1,
        "feedback": "A indicação depende de necessidade, alimentação, exames e contexto. Não é sinal de cuidado usar por conta própria."
      },
      {
        "question": "Qual pergunta é mais útil diante de um anúncio de suplemento que promete “melhorar o desempenho”?",
        "choices": [
          "Quem publicou o anúncio lucra com essa promessa?",
          "O frasco é bonito?",
          "Quantas curtidas o influenciador tem?"
        ],
        "answer": 0,
        "feedback": "Publicidade tem interesses comerciais. Compare a promessa com fontes confiáveis e desconfie de resultados mágicos e antes/depois."
      },
      {
        "question": "Qual afirmação é mais adequada sobre suplementos?",
        "choices": [
          "Todo adolescente deve usar whey e creatina.",
          "Só se usa quando há indicação profissional, depois de avaliar se falta algum nutriente.",
          "Suplemento substitui a alimentação quando é natural."
        ],
        "answer": 1,
        "feedback": "A publicidade promete muito; saúde não se compra em pote. Não prescreva nem sugira suplementos sem contexto e orientação."
      }
    ],
    "care": [
      "Observar refeições e sono antes de pensar em comprar um suplemento.",
      "Levar o rótulo de um suplemento para conversar com profissional.",
      "Completar a alimentação com comida, não substituir refeições por pó.",
      "Não incentivar amigos a usar suplementos ou substâncias por conta própria."
    ],
    "takeaway": "Suplemento é recurso pontual com orientação, não atalho ou sinal de saúde.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 19,
    "station": 3,
    "pages": "74–75",
    "title": "A nossa relação com os alimentos",
    "objectives": [
      "Reconhecer a comida como prática cultural, afetiva e emocional, além de fonte de nutrientes.",
      "Acolher emoções ligadas ao comer sem classificá-las como falha e sem incentivar autodiagnóstico."
    ],
    "reading": [
      {
        "title": "Comida carrega histórias",
        "paras": [
          "O prato da família pode lembrar festas, o cuidado de quem cozinhou, uma cidade, uma religião ou uma migração. Sentimos desejo ao sentir cheiro de comida; lembramos de pessoas ao provar um sabor. Essa dimensão afetiva não é um acessório irracional da nutrição: é parte do que nos faz humanos e ajuda a explicar por que a comida não deveria ser uma planilha.",
          "Comer pode ser uma forma de celebrar, de consolar, de pertencer. Às vezes comemos sem fome física por tédio, ansiedade, tristeza, alegria ou desejo de recompensa. Isso é frequente e não faz de ninguém “fraco”. Difícil é quando a comida se torna a única forma de lidar com o que sentimos ou quando a culpa depois de comer domina o pensamento."
        ]
      },
      {
        "title": "Cuidar da relação",
        "paras": [
          "Regras rígidas do tipo “alimento bom = virtude” e “alimento ruim = pecado” aumentam culpa e podem levar a restrições e exageros. Em vez de proibir, ajuda reconhecer o que a fome física pede e o que uma emoção está tentando dizer. Comer com atenção, sem tela, pode ajudar a perceber sabores e sinais do corpo. Mas isso não é uma cobrança: não há problema em comer por prazer ou em celebrar com uma comida.",
          "A relação com a comida é construída socialmente e pode ser atravessada por comentários de família, modelos midiáticos e experiências com restrição. Se comer causa culpa intensa, medo, comer às escondidas ou sofrimento, procure um adulto de confiança e apoio profissional. Ninguém deve tentar corrigir isso sozinho, e menos ainda com uma dieta restritiva."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Fome emocional",
        "definition": "Vontade de comer ligada a emoções ou situações; existe, é comum e não é uma falha pessoal."
      },
      {
        "term": "Culpa alimentar",
        "definition": "Sentimento de punição por comer; pode reforçar ciclos de restrição e exagero."
      },
      {
        "term": "Cultura alimentar",
        "definition": "Conjunto de saberes, rituais, receitas e significados de um grupo e do qual a comida faz parte."
      }
    ],
    "quiz": [
      {
        "question": "Qual ideia é mais adequada sobre o comer por emoção?",
        "choices": [
          "É sempre doença e deve ser eliminado.",
          "Pode acontecer com qualquer pessoa; torna-se preocupante quando é a única estratégia e causa sofrimento.",
          "Só acontece com quem não se cuida."
        ],
        "answer": 1,
        "feedback": "Emoções fazem parte de comer. O cuidado aumenta quando a comida é a principal ou única forma de lidar com elas, ou quando a relação fica intensamente sofrida."
      },
      {
        "question": "Por que a regra “alimento bom é virtude, alimento ruim é pecado” pode ser prejudicial?",
        "choices": [
          "Porque transforma a relação com a comida em recompensa e culpa.",
          "Porque todas as comidas são exatamente iguais.",
          "Porque proíbe toda celebração cultural."
        ],
        "answer": 0,
        "feedback": "Essa moralização pode gerar restrição, ansiedade e esconder o que o corpo e a vida pedem. É mais útil olhar contexto e prazer."
      },
      {
        "question": "Qual ideia combina com o capítulo?",
        "choices": [
          "Comer só serve para nutrir o corpo; emoção é exagero.",
          "A comida também envolve memórias, afeto, cultura e prazer.",
          "Alimentos que dão prazer são proibidos."
        ],
        "answer": 1,
        "feedback": "Reconhecer o prazer não significa ignorar necessidades. A relação com a comida pode ser acolhida sem julgamento."
      }
    ],
    "care": [
      "Comer uma refeição com atenção, sem tela, e notar o sabor.",
      "Reconhecer uma comida que lembra uma pessoa ou lugar e conversar sobre isso.",
      "Trocar “estou me comportando” por “como estou me sentindo?”.",
      "Se me sinto mal ou sinto sofrimento com comida, falar com alguém de confiança."
    ],
    "takeaway": "Comida é cultura, afeto e prática; não é só combustível nem culpa.",
    "bncc": [
      "CG8",
      "CG10",
      "EF69LP32"
    ]
  },
  {
    "id": 20,
    "station": 3,
    "pages": "76–77",
    "title": "Alimentos ultraprocessados",
    "objectives": [
      "Reconhecer a classificação NOVA e identificar características dos ultraprocessados.",
      "Analisar custo, conveniência, publicidade e contexto sem transformar consumo em julgamento de caráter."
    ],
    "reading": [
      {
        "title": "O que o grau de processamento informa",
        "paras": [
          "O Guia Alimentar organiza os alimentos em quatro grupos: in natura ou minimamente processados (frutas, arroz, feijão, carnes frescas); processados (conservas, queijos, pães simples, frutas em calda); e ultraprocessados. Esses últimos passam por muitas etapas industriais e levam ingredientes usados pouco na cozinha: xaropes, isolados proteicos, aditivos, substâncias para dar aroma, cor e textura. Exemplos: refrigerantes, salgadinhos, biscoitos recheados, embutidos, produtos prontos de marca.",
          "“Ultraprocessado” é uma categoria do grau de processamento, não sinônimo de todo alimento industrializado. Um arroz pré-cozido congelado pode ser um processado simples; um iogurte natural é seguro e nutritivo. O que o Guia orienta é evitar o consumo habitual de ultraprocessados, pois eles tendem a ser ricos em sódio, açúcares e gorduras, pobres em fibras e consumidos em excesso."
        ]
      },
      {
        "title": "Por que ocupam tanto o dia?",
        "paras": [
          "Eles não vencem pela “tentação das pessoas”, e sim por um sistema: custam pouco em relação à quantidade, duram meses, exigem nenhum preparo, estão em todos os lugares, têm publicidade e sabores formulados para dar prazer rápido. Em comunidades sem feira ou supermercado acessível, podem ser a opção disponível. Por isso, julgar quem os consome deixa de fora a estrutura e a desigualdade.",
          "A resposta não é declarar guerra a pessoas nem fazer demonstrações de pureza. Vale ler os rótulos, decidir com calma a frequência, incluir alimentos frescos e trocar hábitos em que o consumo ultrapassa o deleite e vira rotina sem graça. Se você gosta de biscoito, isso não é falha moral. O cuidado é assumir o contexto: o que aquele alimento traz junto?"
        ]
      }
    ],
    "glossary": [
      {
        "term": "Alimento in natura",
        "definition": "Obtido diretamente de planta ou animal sem processamento, como fruta, ovo ou carne fresca."
      },
      {
        "term": "Alimento ultraprocessado",
        "definition": "Produto industrial com muitos ingredientes e pouco ou nenhum alimento in natura."
      },
      {
        "term": "Aditivo",
        "definition": "Substância adicionada ao alimento para dar cor, sabor, textura ou conservação."
      },
      {
        "term": "Classificação NOVA",
        "definition": "Sistema que agrupa alimentos pelo grau e finalidade de processamento."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre alimentos industrializados é correta?",
        "choices": [
          "Todo produto industrial é ultraprocessado e faz mal.",
          "Alguns alimentos industrializados são minimamente processados ou processados e podem fazer parte de uma alimentação variada.",
          "Ultraprocessado significa alimento produzido em casa."
        ],
        "answer": 1,
        "feedback": "NOVA distingue processamentos simples de ultraprocessamento. O grau de processamento é uma informação, mas o contexto da alimentação também conta."
      },
      {
        "question": "Por que culpar o individual pouco ajuda a explicar o consumo de ultraprocessados?",
        "choices": [
          "Porque ninguém escolhe comida.",
          "Porque é ignorar preço, conveniência, publicidade, tempo e acesso.",
          "Porque ultraprocessados não são vendidos."
        ],
        "answer": 1,
        "feedback": "O ambiente alimentar influencia o consumo. Falar só de força de vontade esconde as condições estruturais."
      },
      {
        "question": "Qual é uma característica dos ultraprocessados?",
        "choices": [
          "São sempre naturais e integrais.",
          "Passam por muitas etapas industriais e têm pouco ou nenhum alimento in natura.",
          "Não precisam ter rótulo."
        ],
        "answer": 1,
        "feedback": "O Guia Alimentar alerta sobre o consumo regular desses produtos; isso não significa demonizar quem os come."
      }
    ],
    "care": [
      "Ler a lista de ingredientes de um produto que você costuma comer.",
      "Planejar uma troca simples por um alimento fresco que esteja disponível.",
      "Evitar chamar alguém de “sucrilhos” ou dizer que comeu “lixo”.",
      "Conhecer o Guia Alimentar e usá-lo como referência."
    ],
    "takeaway": "Classificar ajuda a escolher; não substitui o contexto e não deve virar julgamento.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 21,
    "station": 3,
    "pages": "78–81",
    "title": "O que é compulsão alimentar?",
    "objectives": [
      "Diferenciar um excesso ocasional de comida de um episódio de compulsão alimentar.",
      "Reconhecer sinais de sofrimento e encaminhar com respeito, sem diagnóstico ou exposição."
    ],
    "reading": [
      {
        "title": "Comer demais às vezes é diferente de compulsão",
        "paras": [
          "Em festas, feriados ou dias difíceis, pode-se comer mais do que o habitual e sentir estufamento. Isso não é, por si só, compulsão. Compulsão alimentar é caracterizada por episódios de consumo de uma quantidade grande de comida em pouco tempo, com a sensação de perda de controle, mesmo sem fome física, e frequentemente com vergonha, culpa ou mal-estar. Pode acontecer em qualquer corpo e não é sinônimo de “gordura”.",
          "O transtorno de compulsão alimentar é reconhecido pela medicina e envolve sofrimento e prejuízo. Também existem anorexia nervosa e bulimia, com características distintas. Filmes e redes sociais costumam reduzir esses quadros a falta de vontade ou a “comer muito”. São condições de saúde que pedem avaliação profissional."
        ]
      },
      {
        "title": "O que ajuda e o que atrapalha",
        "paras": [
          "Comentários sobre a comida de alguém, piadas, placas de “controle”, dietas restritivas e balanças em público não curam: podem aumentar a vergonha e levar a comer às escondidas. Quem vive esses episódios precisa de acolhimento, privacidade e uma rede de profissionais — saúde, psicologia, nutrição — que trate o conjunto. Falar com adrenalina e culpa não é cuidado.",
          "Na escola, evite desafios de comer, perguntas como “você comeu tudo isso?” e registros de refeições. Não identifique ninguém como “compulsivo”. Se uma pessoa contar que está sofrendo, ouça sem pedir detalhes, não prometa segredo sobre risco, leve a um adulto de confiança e cuide para que seja encaminhada. A conversa sobre prevenção pode acontecer em geral, com respeito."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Compulsão alimentar",
        "definition": "Episódio de comer grande quantidade com sensação de perda de controle e sofrimento."
      },
      {
        "term": "Perda de controle",
        "definition": "Dificuldade de parar de comer mesmo querendo; faz parte da experiência de um episódio."
      },
      {
        "term": "Transtorno alimentar",
        "definition": "Condição de saúde que envolve comportamento alimentar e sofrimento significativo; exige avaliação profissional."
      }
    ],
    "quiz": [
      {
        "question": "Qual característica é mais associada a um episódio de compulsão alimentar?",
        "choices": [
          "Comer mais numa festa porque a comida estava boa.",
          "Comer grande quantidade em pouco tempo com sensação de perda de controle e desconforto.",
          "Seguir uma receita complicada."
        ],
        "answer": 1,
        "feedback": "O excesso ocasional não basta para caracterizar compulsão. Perda de controle, intensidade e sofrimento são pontos relevantes — e o diagnóstico é profissional."
      },
      {
        "question": "O que NÃO ajuda uma pessoa que relata sofrimento com a comida?",
        "choices": [
          "Acolher com discrição e encaminhar para apoio.",
          "Fazer piadas e cobrar mais força de vontade.",
          "Evitar comentar o corpo e a forma como ela come."
        ],
        "answer": 1,
        "feedback": "Piadas e cobranças aumentam a vergonha e afastam do cuidado. Acolhimento e encaminhamento são mais seguros."
      },
      {
        "question": "Qual abordagem é mais adequada?",
        "choices": [
          "Brincar com quem come demais em pouco tempo.",
          "Tratar o tema com seriedade e procurar profissionais quando há sofrimento ou sinais persistentes.",
          "Dizer que é só falta de força de vontade."
        ],
        "answer": 1,
        "feedback": "Não peça que colegas contem como comem. Compaixão, privacidade e encaminhamento profissional são prioridades."
      }
    ],
    "care": [
      "Evitar comentários sobre a quantidade que cada pessoa come.",
      "Não incentivar desafios ou testes alimentares em grupo.",
      "Responder com escuta e sem sensacionalismo a um relato de sofrimento.",
      "Levar o assunto de saúde mental e alimentação a um adulto de confiança e à equipe da escola."
    ],
    "takeaway": "Transtorno alimentar não é brincadeira; busca-se cuidado com respeito.",
    "bncc": [
      "CG8",
      "CG10",
      "EF69LP32"
    ]
  },
  {
    "id": 22,
    "station": 3,
    "pages": "82–85",
    "title": "Como o seu cérebro se relaciona com a alimentação?",
    "objectives": [
      "Descrever como cérebro, sentidos, hormônios e ambiente participam da fome e da saciedade.",
      "Reconhecer que escolhas alimentares não dependem só de força de vontade e que hábitos podem ser aprendidos."
    ],
    "reading": [
      {
        "title": "O cérebro participa de quem está com fome",
        "paras": [
          "Fome e saciedade são reguladas por sinais entre o intestino, o pâncreas, o tecido adiposo e o sistema nervoso. O cérebro recebe informações sobre disponibilidade de energia e orienta comportamento alimentar. Sinais como cheiro, visão e gosto da comida ativam a vontade de comer antes mesmo de o corpo precisar de energia. Memórias (“o bolo da vó”) e horários aprendidos também mudam a resposta.",
          "O sistema de recompensa, com a dopamina em papel importante, faz com que alimentos muito saborosos possam aumentar o desejo e reforçar o hábito de repetir. Isso não significa que comer seja um vício nem que quem comeu muito seja sem caráter. Somos afetados por ambiente, publicidade, sono e emoções."
        ]
      },
      {
        "title": "Comer com atenção",
        "paras": [
          "Dormir mal, estresse e refeições apressadas podem alterar a percepção de fome e saciedade e dificultar escolhas. Comer devagar, sem tela, aumenta a chance de perceber o sabor e os sinais do corpo; não é uma regra obrigatória, mas um apoio. Mudar hábitos leva tempo e ganha força com repetição, ambiente favorável e apoio, não com atos de acusação.",
          "O cérebro também aprende por comparação e recompensa: se comer é sempre um prêmio ou um castigo, essas associações se reforçam. Conversar sobre o que se sente, buscar sono e descanso e viver situações prazerosas que não envolvam comida ajuda. Comer não é uma batalha entre “você” e “seu cérebro”: é um sistema em que corpo, história e ambiente estão em jogo."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Saciedade",
        "definition": "Sensação de satisfação que ajuda a interromper a refeição por um período."
      },
      {
        "term": "Sistema de recompensa",
        "definition": "Circuito cerebral que associa comportamentos a prazer e reforço, importante para o aprendizado."
      },
      {
        "term": "Dopamina",
        "definition": "Substância química que participa de motivação, recompensa e aprendizado, entre várias funções."
      },
      {
        "term": "Grelina",
        "definition": "Hormônio que sinaliza fome; outros sinais também participam da regulação."
      }
    ],
    "quiz": [
      {
        "question": "O que influencia a fome e a saciedade?",
        "choices": [
          "Somente a decisão individual.",
          "Sinais do corpo, sono, estresse, hábitos, ambiente, cheiro e visão da comida.",
          "Apenas o número de refeições do dia."
        ],
        "answer": 1,
        "feedback": "Fome não é só estômago vazio. Sinais metabólicos, sensoriais, emocionais e sociais participam."
      },
      {
        "question": "Qual afirmação sobre a dopamina é mais adequada?",
        "choices": [
          "É o hormônio da felicidade que só atua na comida.",
          "Participa de motivação, recompensa e aprendizado; não explica sozinha o comportamento alimentar.",
          "Não tem relação com hábitos."
        ],
        "answer": 1,
        "feedback": "A dopamina é uma mensageira química versátil. Explicar tudo por ela ou por falta de vontade é simplista."
      },
      {
        "question": "O que ajuda a entender fome e saciedade?",
        "choices": [
          "Só a coragem individual.",
          "Sinais do corpo e fatores como sono, estresse, hábitos e ambiente.",
          "Apenas a vontade de comer doces."
        ],
        "answer": 1,
        "feedback": "Fome não é inimiga e saciedade não é disciplina. Comer com atenção pode ajudar a perceber os sinais do corpo."
      }
    ],
    "care": [
      "Comer uma refeição com atenção e identificar os sinais de fome e saciedade.",
      "Tentar regularizar o sono e criar pausas ao longo do dia.",
      "Não usar “eu não tenho força de vontade” como explicação para tudo.",
      "Conversar sobre uma emoção difícil com alguém em vez de se criticar em silêncio."
    ],
    "takeaway": "O cérebro usa sinais do corpo e do ambiente; escolhas não são só força de vontade.",
    "bncc": [
      "CG2",
      "CG8",
      "EF06CI07"
    ]
  },
  {
    "id": 23,
    "station": 3,
    "pages": "86–87",
    "title": "Hidratação é saúde!",
    "objectives": [
      "Explicar funções da água e reconhecer que a necessidade varia entre pessoas e situações.",
      "Avaliar bebidas e sinais de hidratação com informações confiáveis, sem “detox”."
    ],
    "reading": [
      {
        "title": "Água participa de quase tudo",
        "paras": [
          "A água é o componente mais abundante do corpo humano e participa de transporte de substâncias, regulação da temperatura, digestão, lubrificação de articulações e reações químicas. Perdemos água pela urina, pelas fezes, pela respiração e pelo suor; por isso é preciso repor regularmente ao longo do dia.",
          "Não existe um número único de copos que sirva para todas as pessoas. A necessidade varia com idade, tamanho, atividade, temperatura, alimentação e saúde. Frutas e hortaliças, sopas e outras preparações também fornecem água. Em dias quentes ou de atividade intensa, o corpo pede mais. Sede forte, urina muito escura, boca e pele secas e tontura podem indicar queda de hidratação; esses sinais não substituem avaliação profissional quando causam mal-estar."
        ]
      },
      {
        "title": "Qual bebida escolher?",
        "paras": [
          "Água potável é a melhor fonte para a maior parte das pessoas na maior parte dos dias. Bebidas açucaradas — refrigerantes, sucos industrializados, achocolatados — oferecem água, mas também podem trazer bastante açúcar. Energéticos e bebidas com cafeína em excesso não são necessários para adolescentes. “Água aromatizada”, sucos de fruta e água de coco podem variar o gosto, desde que você saiba o que está tomando.",
          "A ideia de que beber água com limão ou chá “desintoxica” o corpo não tem base: os rins e o fígado já realizam a eliminação de resíduos. O que o corpo precisa é de água suficiente, não de “detox”. Também não faz sentido forçar litros de água de uma vez ou beber apenas quando a sede está extrema. Leve uma garrafa, faça pausas e ouça os sinais do corpo."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Hidratação",
        "definition": "Reposição da água perdida pelo corpo, necessária para seu funcionamento."
      },
      {
        "term": "Desidratação",
        "definition": "Perda de água maior do que a reposição, causando mal-estar e problemas de saúde."
      },
      {
        "term": "Sódio",
        "definition": "Mineral que participa do equilíbrio de água no corpo; também está no sal e em ultraprocessados."
      },
      {
        "term": "Detox",
        "definition": "Termo popular para tratamentos que prometem limpar o corpo; não há comprovação de necessidade."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre a quantidade de água é mais adequada?",
        "choices": [
          "Todas as pessoas precisam exatamente de 2 litros por dia.",
          "A necessidade varia com atividade, clima, alimentação e outras condições; a sede e a urina ajudam a orientar.",
          "Quanto mais água de uma vez, melhor."
        ],
        "answer": 1,
        "feedback": "Não há número universal. O contexto e os sinais do corpo importam; beba água ao longo do dia."
      },
      {
        "question": "Por que dizer que suco com limão “desintoxica” é problemático?",
        "choices": [
          "Porque rins e fígado já cumprem a eliminação de resíduos e não precisam de um “detox”.",
          "Porque a água não faz parte do corpo.",
          "Porque todas as frutas são tóxicas."
        ],
        "answer": 0,
        "feedback": "O corpo tem sistemas próprios de excreção. O que ele pede é água e alimentação variada, não promessas mágicas."
      },
      {
        "question": "Qual hábito ajuda a se hidratar?",
        "choices": [
          "Beber água ao longo do dia e atender aos sinais de sede.",
          "Beber apenas refrigerante.",
          "Só beber água quando estiver com dor."
        ],
        "answer": 0,
        "feedback": "Não há um número único que sirva para todo mundo. A sede e o contexto ajudam a orientar."
      }
    ],
    "care": [
      "Manter uma garrafa de água ao alcance e beber ao longo do dia.",
      "Trocar uma bebida açucarada por água em uma ocasião.",
      "Perceber a cor da urina e a sede como pistas, não como julgamento.",
      "Em calor ou atividade intensa, aumentar a água e avisar um adulto se houver tontura."
    ],
    "takeaway": "Água é cuidado diário; sob calor ou atividade, a necessidade aumenta.",
    "bncc": [
      "CG2",
      "CG8",
      "EF05CI08"
    ]
  },
  {
    "id": 24,
    "station": 4,
    "pages": "88–89",
    "title": "Momento da refeição",
    "objectives": [
      "Reconhecer a refeição como prática social e cultural, além de necessidade biológica.",
      "Avaliar hábitos de atenção e convivência sem transformá-los em regras rígidas ou culpabilizantes."
    ],
    "reading": [
      {
        "title": "Comer é encontrar, lembrar e pertencer",
        "paras": [
          "Uma refeição não é apenas a ingestão de nutrientes. Em cada cultura há horários, pratos, modos de preparar e regras de convivência: quem cozinha, quem é servido primeiro, o que se diz à mesa, que comida acompanha festas e rituais. Em algumas famílias, conversar à mesa é fundamental; em outras, o silêncio ou a televisão fazem parte do hábito. Não existe uma única forma correta de fazer isso.",
          "Comer com outras pessoas pode fortalecer vínculos e criar pertencimento; comer sozinho também pode ser prazeroso e tranquilo. Nem todo mundo tem uma família que se reúne ou tempo para refeições longas. Por isso, não transforme “refeição em família” em mais uma cobrança. Pense em possibilidades: dividir uma fruta com alguém, fazer um lanche coletivo, cozinhar com um amigo ou ligar para alguém durante o café."
        ]
      },
      {
        "title": "Atenção ao tempo e ao corpo",
        "paras": [
          "Comer com calma, mastigar e prestar atenção ao sabor podem ajudar a perceber quando a fome passou. Tela e velocidade podem atrapalhar essa percepção. Mas não há uma regra universal de “não usar celular”: cada pessoa e contexto são diferentes. Se olhar para o celular em todas as refeições e isso trazer dispersão ou desconforto, vale testar uma pausa. O mesmo vale para conversar sobre assuntos difíceis à mesa: a refeição pode ser um espaço acolhedor, não um tribunal sobre comida ou corpo.",
          "A mesa é lugar de histórias, afetos e disputas também. Quem cozinha pode ter sido ensinado a oferecer amor; quem não pode comer um alimento pode sentir tristeza ou vergonha. Conversar sobre preferências, alergias, crenças e acessibilidade no espaço de convívio é forma de cuidado. O prazer de comer não é menos legítimo que o valor nutricional."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Comensalidade",
        "definition": "Ato de comer junto, compartilhando a refeição e seus significados sociais."
      },
      {
        "term": "Cultura alimentar",
        "definition": "Crenças, receitas, modos de preparar e rituais ligados à comida em um grupo."
      },
      {
        "term": "Atenção plena",
        "definition": "Prática de observar o momento com atenção, sem julgamento; pode ser aplicada a técnicas de comer com atenção."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação reconhece a diversidade das refeições?",
        "choices": [
          "Só é saudável comer em família, sem telas e em silêncio.",
          "Há modos diferentes de compartilhar refeições; contexto e afeto importam e não existe uma única forma correta.",
          "Comer sozinho é sempre sinal de problema."
        ],
        "answer": 1,
        "feedback": "As regras de convivência variam. O importante é tornar a refeição possível e acolhedora, sem novas cobranças."
      },
      {
        "question": "Comer com mais atenção pode ajudar porque:",
        "choices": [
          "Faz o alimento perder calorias.",
          "Permite notar melhor sabores, sinais de fome e saciedade e o próprio contexto da refeição.",
          "Proíbe conversar durante o lanche."
        ],
        "answer": 1,
        "feedback": "Atenção não é uma dieta. É um recurso possível para perceber o corpo e o momento, sem culpa."
      },
      {
        "question": "Qual ideia combina com o capítulo?",
        "choices": [
          "A refeição serve só para repor energia.",
          "A refeição pode ser um momento de convivência, calma e atenção.",
          "Comer rápido é sempre melhor."
        ],
        "answer": 1,
        "feedback": "Tempo, companhia e atenção não são regras rígidas, mas podem transformar a experiência de comer."
      }
    ],
    "care": [
      "Convidar alguém para um lanche ou refeição sem exigir que seja perfeito.",
      "Desligar a tela em uma refeição para experimentar comer com atenção.",
      "Experimentar uma comida ligada a uma tradição de família ou comunidade.",
      "Evitar falar de peso ou dieta à mesa."
    ],
    "takeaway": "Comer é também um momento social e cultural.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10",
      "EF69LP33"
    ]
  },
  {
    "id": 25,
    "station": 4,
    "pages": "90–91",
    "title": "Desenvolver habilidades culinárias na adolescência",
    "objectives": [
      "Relacionar habilidades culinárias a higiene, planejamento, medidas, segurança e autonomia.",
      "Reconhecer a cozinha como espaço de aprendizagem e cuidado, sem associá-la a um gênero."
    ],
    "reading": [
      {
        "title": "Cozinhar também é aprender",
        "paras": [
          "Cozinhar envolve mais do que seguir uma receita. É planejar o que vai preparar, calcular quanto de cada ingrediente, comparar quantidades e preços, organizar tempo, higienizar as mãos e os alimentos, usar facas e fogo com segurança, perceber transformações como o amolecimento e o sabor, e reduzir sobras. Essas aprendizagens são matemáticas, científicas, linguísticas e de cuidado com a vida.",
          "A cozinha pode ser um espaço de autonomia e de convivência. Quem cozinha cuida de si e de outras pessoas e participa das decisões do lar. Isso não é obrigação de meninas nem um talento raro: é uma habilidade que se aprende. Comece com receitas simples, use instrumentos adequados à sua idade e tenha um adulto por perto naquelas que envolvem faca, fogo ou água quente."
        ]
      },
      {
        "title": "Segurança e aprendizado sem pressa",
        "paras": [
          "Higienização, separar alimentos crus dos cozidos, cozinhar bem carnes e ovos e evitar recipientes quebrados são cuidados importantes. Erros fazem parte: um bolo que não cresceu pode ensinar sobre medidas e temperatura. O importante é não estar sozinho em situações de risco e não usar a cozinha para competir com colegas em “comida saudável”.",
          "Cozinhar também permite viver a alimentação de outra forma: escolher alimentos frescos, conhecer seus nomes e origens, reconhecer a cultura de quem preparou e diminuir o desperdício. Não é sinônimo de “comida sem graça”; tempero, sabor, cor e afeto contam. Se aprender a cozinhar é uma dúvida, pode ser um espaço de autonomia e de solidariedade."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Habilidade culinária",
        "definition": "Capacidade de planejar, higienizar, medir, preparar e conservar alimentos com segurança."
      },
      {
        "term": "Segurança alimentar",
        "definition": "Cuidados que evitam contaminação e acidentes no preparo e na conservação dos alimentos."
      },
      {
        "term": "Higienização",
        "definition": "Limpeza adequada de mãos, superfícies e alimentos para reduzir micro-organismos."
      },
      {
        "term": "Desperdício alimentar",
        "definition": "Uso inadequado ou perda de alimentos que poderiam ser consumidos."
      }
    ],
    "quiz": [
      {
        "question": "Qual atitude demonstra cuidado de higiene antes de preparar uma salada?",
        "choices": [
          "Lavar as mãos e os vegetais com água adequada antes de cortar.",
          "Provar o tempero com o dedo.",
          "Misturar carne crua e folhas na mesma tábua."
        ],
        "answer": 0,
        "feedback": "Higienizar mãos, utensílios e alimentos reduz a contaminação. Carnes cruas precisam ficar separadas dos alimentos prontos."
      },
      {
        "question": "O que pode aprender quem participa de uma receita?",
        "choices": [
          "Só a decorar os nomes dos alimentos.",
          "Medir quantidades, planejar, higienizar, observar transformações e cuidar dos outros.",
          "Somente se cozinhar for uma matéria escolar."
        ],
        "answer": 1,
        "feedback": "A cozinha integra matemática, ciências, linguagem, cultura e responsabilidade."
      },
      {
        "question": "Que habilidade pode ser aprendida cozinhando?",
        "choices": [
          "Apenas gastar mais dinheiro.",
          "Planejar, medir, higienizar, conhecer alimentos e cuidar de si e dos outros.",
          "Não serve para a escola."
        ],
        "answer": 1,
        "feedback": "Cozinhar também envolve segurança, higiene, paciência e erros que viram aprendizado."
      }
    ],
    "care": [
      "Pedir para participar de uma receita simples com um adulto.",
      "Lavar as mãos, os alimentos e cuidar dos utensílios que usar.",
      "Escolher uma receita de família e perguntar sua história.",
      "Evitar dizer que cozinhar é “coisa de mulher” ou de “gente que não tem o que fazer”."
    ],
    "takeaway": "Cozinhar é uma habilidade para a vida, não uma obrigação de gênero.",
    "bncc": [
      "CG2",
      "CG10",
      "EF05CI08",
      "EF06MA03",
      "EF69LP32"
    ]
  },
  {
    "id": 26,
    "station": 4,
    "pages": "92–93",
    "title": "Qual a forma de preparo mais saudável?",
    "objectives": [
      "Explicar como o preparo pode alterar sabor, textura e nutrientes dos alimentos.",
      "Comparar métodos de preparo sem eleger um método único universalmente “mais saudável”."
    ],
    "reading": [
      {
        "title": "Cozinhar transforma os alimentos",
        "paras": [
          "Calor, água, óleo e tempo modificam os alimentos. Cozinhar o feijão amolece as fibras e reduz alguns fatores que dificultam a digestão; assar provoca reações que criam aromas e cores agradáveis. Por outro lado, vitaminas hidrossolúveis, como a C e algumas do complexo B, podem ser perdidas quando ficam muito tempo em água fervente. Fritar em imersão aumenta a quantidade de gordura absorvida; queimar ou tostar demais pode formar compostos indesejáveis.",
          "Nenhum método é o único saudável para todos os alimentos. O vapor preserva bem alguns vegetais, mas pode ficar sem graça; refogar e assar usam menos óleo em certos preparos; uma fritura ocasional não torna uma pessoa doente. O que importa é a frequência, a quantidade de óleo e sal, a temperatura e a combinação com o restante da refeição. Segurança também conta: cozinhar bem carnes e ovos evita contaminação."
        ]
      },
      {
        "title": "Do método à refeição",
        "paras": [
          "Comida saudável não precisa ser cozida no vapor sem sal. Temperos naturais como alho, cebola, ervas, limão e pimenta podem valorizar o sabor. Métodos que usam calor úmido, como ensopar, são úteis para leguminosas; assar e grelhar funcionam para muitos legumes e carnes; saltear rapidamente poupa parte dos nutrientes de hortaliças crocantes. O que escolher depende do alimento, do tempo, do sabor que se deseja e da cultura.",
          "Cuidado com o excesso de calor: óleo que começa a produzir fumaça prolongada pode se degradar e respingar, e panelas esquecidas no fogo são risco de incêndio. Use fogo de forma segura e sob supervisão quando necessário. Preparar alimentos é uma oportunidade de experimentar, não uma prova de virtude. Se algum alimento tem significado cultural, respeito e prazer devem entrar na escolha."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Cocção",
        "definition": "Processo de aquecer e transformar alimentos para torná-los consumíveis e saborosos."
      },
      {
        "term": "Vitaminas hidrossolúveis",
        "definition": "Vitaminas solúveis em água, como a C e as do complexo B, que podem se perder no cozimento longo."
      },
      {
        "term": "Reação de Maillard",
        "definition": "Reação entre açúcares e aminoácidos que cria cor e aroma quando o alimento é tostado."
      },
      {
        "term": "Fritura em imersão",
        "definition": "Preparo em que o alimento fica submerso em óleo quente."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre preparo é mais adequada?",
        "choices": [
          "Só cozinhar no vapor é saudável para todos os alimentos.",
          "O método altera sabor e nutrientes; não existe um único melhor para todo alimento e contexto.",
          "Fritar tudo todos os dias é uma forma de economizar."
        ],
        "answer": 1,
        "feedback": "O preparo importa, mas não o transforma em moralismo. Variar, cuidar da quantidade de óleo e evitar queimar são fins possíveis."
      },
      {
        "question": "Por que evitar queimar alimentos é um cuidado de saúde?",
        "choices": [
          "Porque o queimado sempre retira todas as vitaminas e não há outro efeito.",
          "Porque o excesso de calor pode formar compostos indesejáveis e piorar o sabor.",
          "Porque a fumaça pode ser usada como tempero."
        ],
        "answer": 1,
        "feedback": "Queimar não é sinal de que o alimento ficou mais saudável. Evite excesso de calor e siga cuidados de segurança no preparo."
      },
      {
        "question": "Qual afirmação é mais adequada?",
        "choices": [
          "O mesmo método é o mais saudável para todos os alimentos.",
          "A forma de preparo influencia; o ideal é variar e evitar excessos e queimaduras.",
          "Fritar tudo é saudável."
        ],
        "answer": 1,
        "feedback": "Comer bem não é só o que está no prato; também é como se prepara, no tempo e na segurança."
      }
    ],
    "care": [
      "Testar um tempero natural em vez de um produto pronto.",
      "Observar a quantidade de óleo usada em um preparo e variar o método na próxima vez.",
      "Cuidar da higiene e do fogo com ajuda de adulto quando necessário.",
      "Experimentar um alimento cozido de uma forma que você ainda não conhece."
    ],
    "takeaway": "Forma de preparo importa, mas não existe um único método mágico.",
    "bncc": [
      "CG2",
      "CG7",
      "EF05CI08",
      "EF69LP33"
    ]
  },
  {
    "id": 27,
    "station": 4,
    "pages": "94–95",
    "title": "Motivos para você ir à feira",
    "objectives": [
      "Reconhecer feiras como espaços de alimentos frescos, diversidade, cultura e convivência.",
      "Discutir acesso, preço, sazonalidade e trabalho de quem produz sem romantizar a pobreza."
    ],
    "reading": [
      {
        "title": "A feira é mais que um lugar de compras",
        "paras": [
          "Ir à feira pode ser uma forma de encontrar alimentos frescos e variados, aprender seus nomes, descobrir o que está em cada época e conversar com quem vende e produz. Produtos da estação costumam estar mais saborosos e, às vezes, custam menos. Comprar localmente pode reduzir o percurso dos alimentos e apoiar economias da região.",
          "A feira também é um encontro: tem fregueses fiéis, história, receitas e uma paisagem que faz parte da vida urbana. Mas ir à feira não é obrigação de quem quer se alimentar bem. Nem toda cidade ou bairro tem feira próxima; horários de funcionamento podem coincidir com o trabalho; preços variam; a quantidade vendida pode ser grande demais para pequenas famílias. O acesso é desigual."
        ]
      },
      {
        "title": "Olhares sobre o alimento",
        "paras": [
          "Perguntar procedência, sazonalidade e modo de preparo é uma forma de aprender e valorizar quem produz. Também é importante não romantizar: feirantes enfrentam trabalho duro, carga horária longa e riscos. O que se paga por um produto precisa ser pensado no orçamento familiar. Frutas com pequenas imperfeições podem ter sabor e nutrientes; aparência não é medida de qualidade.",
          "Se ir à feira ainda não é possível, mercados, hortas, diretamente de produtores ou feiras comunitárias podem ser caminhos. Não julgue uma família que compra apenas o que encontra perto de casa. Conhecer e valorizar alternativas de aquisição amplia acesso e dignidade, sem transformar a escolha em competição."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Feira livre",
        "definition": "Espaço de venda de alimentos frescos e variados por agricultores e comerciantes."
      },
      {
        "term": "Sazonalidade",
        "definition": "Período do ano em que um alimento é colhido ou produzido com mais fartura; costuma variar preço e sabor."
      },
      {
        "term": "Circuito curto de comercialização",
        "definition": "Venda mais direta entre quem produz e quem compra, com menos intermediários."
      },
      {
        "term": "Pequena agricultura",
        "definition": "Produção familiar, geralmente de pequena escala, que abastece parte dos mercados locais."
      }
    ],
    "quiz": [
      {
        "question": "Qual é um benefício possível de comprar alimentos da estação?",
        "choices": [
          "Eles são sempre os mais baratos em qualquer lugar.",
          "Eles costumam estar mais saborosos e podem ter menos percurso até o consumidor.",
          "Eles nunca precisam de cuidado na conservação."
        ],
        "answer": 1,
        "feedback": "Sazonalidade pode favorecer sabor e preço, mas não é garantia em todo contexto. O acesso e as necessidades da família também contam."
      },
      {
        "question": "Qual atitude valoriza quem vende na feira e o alimento?",
        "choices": [
          "Perguntar como é preparado e de onde vem.",
          "Comparar o alimento com “lixo” por causa da aparência imperfeita.",
          "Ignorar a pessoa que trabalha no atendimento."
        ],
        "answer": 0,
        "feedback": "Conversar, escutar e respeitar quem produz são aprendizagens de cidadania e cultura alimentar."
      },
      {
        "question": "Qual é um motivo para conhecer a feira?",
        "choices": [
          "Encontrar alimentos variados e frescos e conversar com quem produz.",
          "Comprar só salgadinhos.",
          "Evitar qualquer contato com pessoas."
        ],
        "answer": 0,
        "feedback": "Ir à feira não é obrigação: contexto, preço, tempo e acesso contam. Mercados e outros lugares também podem oferecer alimentos frescos."
      }
    ],
    "care": [
      "Conhecer ou visitar uma feira ou outro espaço de alimentos frescos perto de casa.",
      "Perguntar a um produtor ou responsável como aquela fruta é preparada.",
      "Aceitar um alimento com formato diferente do padrão, se estiver bom.",
      "Evitar dizer que comprar em feira é apenas para quem tem dinheiro."
    ],
    "takeaway": "Comprar comida também é um ato de cultura e comunidade.",
    "bncc": [
      "CG2",
      "CG7",
      "CG10",
      "EF05CI08",
      "EF69LP32"
    ]
  },
  {
    "id": 28,
    "station": 4,
    "pages": "96–97",
    "title": "Lista de compras",
    "objectives": [
      "Explicar como planejar compras com lista pode orientar orçamento, variedade e desperdício.",
      "Reconhecer que planejar compras depende do contexto da família e não é garantia de alimentação saudável."
    ],
    "reading": [
      {
        "title": "Planejar antes de comprar",
        "paras": [
          "Uma lista de compras ajuda a lembrar o que falta, priorizar o que vai ser cozinhado e evitar compras por impulso. Antes de sair, é útil olhar armários e geladeira: o que já existe? O que estraga rápido? Que refeições serão feitas? Frutas, grãos e hortaliças têm tempos diferentes de conservação. Congelar ou aproveitar alimentos maduros pode reduzir desperdício.",
          "A lista não precisa ser a “lista dos alimentos saudáveis”. Ela deve caber no orçamento, incluir as preferências e as restrições da família e ser possível de transportar. Comparar o preço por quilo ou por unidade ajuda a escolher melhor. Levar uma criança ou adolescente ao mercado para aprender a comparar preços e ler rótulos também pode ser uma experiência educativa."
        ]
      },
      {
        "title": "Lista não resolve tudo",
        "paras": [
          "Planejar compras não apaga desigualdades: há pessoas que fazem mercado em lojas distantes, não têm onde armazenar comida ou precisam comprar apenas o que cabe no dinheiro do dia. Em lugares sem cozinha ou energia confiável, a lista pode até não se aplicar. Relembrar isso evita fazer da organização individual mais uma culpa.",
          "Para melhorar o processo, tente: olhar antes de comprar, escolher a demanda real, preferir alimentos da estação, escrever o que é prioridade e deixar espaço para flexibilidade. Se a família tem pouco dinheiro, priorizar alimentos que rendem e combinam — como leguminosas, arroz, ovos, hortaliças acessíveis — pode ajudar. Nenhum plano individual substitui políticas públicas que garantam acesso."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Planejamento de compras",
        "definition": "Organização do que será comprado e cozinhado, considerando orçamento, espaço e necessidades."
      },
      {
        "term": "Desperdício alimentar",
        "definition": "Alimento perdido antes de ser consumido; pode ocorrer por sobra, validade ou armazenamento inadequado."
      },
      {
        "term": "Preço por unidade de medida",
        "definition": "Valor por quilo, litro ou outra unidade; ajuda a comparar produtos de embalagens diferentes."
      },
      {
        "term": "Orçamento familiar",
        "definition": "Quantidade de dinheiro disponível para as despesas da casa em determinado período."
      }
    ],
    "quiz": [
      {
        "question": "Qual atitude ajuda a reduzir o desperdício de alimentos?",
        "choices": [
          "Comprar mais seja qual for a quantidade necessária.",
          "Olhar o que já existe em casa e planejar o que será consumido primeiro.",
          "Usar a lista para comprar apenas alimentos caros."
        ],
        "answer": 1,
        "feedback": "Conhecer a despensa, planejar refeições e dar destino a alimentos maduros reduz perdas e gastos."
      },
      {
        "question": "Qual afirmação sobre lista de compras é mais correta?",
        "choices": [
          "Ela garante alimentação saudável para qualquer família.",
          "Ela é uma ferramenta útil, mas não resolve falta de tempo, dinheiro ou acesso.",
          "Ela deve ser sempre idêntica para todas as famílias."
        ],
        "answer": 1,
        "feedback": "Planejar ajuda, mas não elimina desigualdades. O contexto e o orçamento precisam ser considerados para não gerar culpa."
      },
      {
        "question": "Para que uma lista de compras ajuda?",
        "choices": [
          "Para gastar mais sem pensar.",
          "Para planejar e evitar compras desnecessárias, sem esquecer o contexto da família.",
          "Para proibir alimentos gostosos."
        ],
        "answer": 1,
        "feedback": "Lista é ferramenta, não regra: pode ser flexível, feita em família, com orçamento e preferências."
      }
    ],
    "care": [
      "Olhar o que já existe na despensa antes de fazer uma lista.",
      "Incluir uma leguminosa ou cereal de fácil preparo em uma próxima compra.",
      "Comparar o preço por unidade de dois produtos semelhantes.",
      "Conversar em família sobre o que será possível preparar e consumir."
    ],
    "takeaway": "Planejar as compras pode diminuir desperdício e ampliar a variedade.",
    "bncc": [
      "CG2",
      "CG10",
      "EF05CI08",
      "EF06MA03"
    ]
  },
  {
    "id": 29,
    "station": 4,
    "pages": "98–101",
    "title": "Como ler o rótulo dos alimentos?",
    "objectives": [
      "Identificar as partes de um rótulo e comparar informações por porção.",
      "Reconhecer que publicidade, nome do produto e selos “natural” não substituem evidência."
    ],
    "reading": [
      {
        "title": "Um rótulo é uma fonte — não o texto do rodapé",
        "paras": [
          "A embalagem traz nome, lista de ingredientes, quantidade, prazo de validade, origem, alergênicos e tabela nutricional. A lista de ingredientes é organizada na ordem decrescente de quantidade: o ingrediente que aparece primeiro é o que mais está presente. Palavras diferentes (açúcar, xarope de glicose, mel, açúcar invertido) nem sempre significam a mesma coisa, mas podem indicar muitas fontes de açúcar juntas.",
          "A tabela nutricional informa valores por porção e, em muitos casos, por 100 gramas ou 100 mililitros. A porção considerada no rótulo pode ser pequena em relação ao que a pessoa come: um pacote de biscoitos pode ter três ou mais porções. O percentual de valores diários (%VD) é uma referência para uma dieta de 2.000 kcal, não uma meta individual. Quem tem alergias precisa olhar embalagens e avisos com atenção."
        ]
      },
      {
        "title": "Do rótulo para a escolha",
        "paras": [
          "Rótulos podem ajudar a comparar sódio, açúcares, gorduras e fibras, mas não contam tudo. “Natural”, “fit”, “integral”, “sem gordura”, “orgânico” podem ser informações relevantes em alguns casos; não são automaticamente sinônimo de saudável. Um biscoito “integral” também pode ter muito açúcar. Um produto “sem açúcar” pode ter adoçante. Leia perguntando: por que essa informação está destacada? Quem ganha com essa imagem?",
          "Não é necessário transformar cada compra em investigação exaustiva. A meta é ler melhor, comparar quando fizer sentido e saber que a embalagem tenta orientar sua atenção. Publicidade não é evidência científica. E a leitura de rótulos deve ser ensinada como habilidade de cidadania: consumidores informados pedem informações claras e coerentes com o que compram."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Lista de ingredientes",
        "definition": "Relação dos ingredientes em ordem decrescente de quantidade no produto."
      },
      {
        "term": "Tabela nutricional",
        "definition": "Quadro com quantidades de nutrientes e outros componentes por porção e, às vezes, por 100 g/ml."
      },
      {
        "term": "%VD",
        "definition": "Percentual de valores diários de referência para uma dieta de 2.000 kcal; não é meta individual."
      },
      {
        "term": "Alergênico",
        "definition": "Substância que pode causar reação alérgica e deve ser indicada em advertência no rótulo."
      }
    ],
    "quiz": [
      {
        "question": "Na lista de ingredientes de uma embalagem, qual aparece primeiro?",
        "choices": [
          "O que estiver mais presente no produto.",
          "O que tem a embalagem mais bonita.",
          "O que tem menor preço."
        ],
        "answer": 0,
        "feedback": "A ordem é decrescente de quantidade. Olhar os primeiros ingredientes ajuda a entender do que o produto é feito."
      },
      {
        "question": "Um pacote diz “porção de 30 g” e rende três porções. Se você comer o pacote todo, qual conta é mais cuidadosa?",
        "choices": [
          "Multiplicar os valores da tabela por 3 para saber o que você comeu.",
          "Usar apenas os valores da tabela sem considerar a porção.",
          "Ignorar a tabela; o rótulo é só propaganda."
        ],
        "answer": 0,
        "feedback": "Porção é quantidade de referência. Se você comer mais, multiplique. Olhar por 100 g também ajuda a comparar produtos diferentes."
      },
      {
        "question": "Qual informação do rótulo ajuda a comparar alimentos?",
        "choices": [
          "O nome da marca.",
          "A lista de ingredientes e a tabela nutricional, considerando a porção.",
          "Só a figura da embalagem."
        ],
        "answer": 1,
        "feedback": "Ingredientes são listados em ordem de quantidade; a porção da tabela pode ser diferente do pacote inteiro. Leia com calma."
      }
    ],
    "care": [
      "Comparar dois rótulos parecidos e identificar um ingrediente que aparece primeiro.",
      "Observar a porção indicada na tabela nutricional antes de considerar os valores.",
      "Desconfiar de frases como “100% natural” quando vendem saúde milagrosa.",
      "Levar dúvidas sobre alergênicos e ingredientes para um adulto ou profissional."
    ],
    "takeaway": "Ler rótulos é uma habilidade de cidadania: não é sobre certo e errado, mas sobre escolher com informação.",
    "bncc": [
      "CG2",
      "CG5",
      "CG7",
      "CG8",
      "EF05CI08",
      "EF69LP32",
      "EF69LP33",
      "EF06MA13"
    ]
  }
];
  const BNCC_CODES = {
  "CG2": {
    "code": "CG 2",
    "label": "Competência geral 2",
    "description": "Exercitar a curiosidade intelectual e recorrer à abordagem própria das ciências: investigar, refletir, analisar criticamente, imaginar, criar, testar hipóteses e resolver problemas."
  },
  "CG5": {
    "code": "CG 5",
    "label": "Competência geral 5",
    "description": "Compreender, utilizar e criar tecnologias digitais de informação e comunicação de forma crítica, significativa, reflexiva e ética."
  },
  "CG7": {
    "code": "CG 7",
    "label": "Competência geral 7",
    "description": "Argumentar com base em fatos, dados e informações confiáveis para formular, negociar e defender ideias e decisões."
  },
  "CG8": {
    "code": "CG 8",
    "label": "Competência geral 8",
    "description": "Conhecer-se, apreciar-se e cuidar da própria saúde física e emocional, reconhecendo emoções e compreendendo-se na diversidade humana."
  },
  "CG10": {
    "code": "CG 10",
    "label": "Competência geral 10",
    "description": "Agir pessoal e coletivamente com autonomia, responsabilidade, flexibilidade, resiliência e determinação, tomando decisões com base em princípios éticos, democráticos, inclusivos, sustentáveis e solidários."
  },
  "EF05CI06": {
    "code": "EF05CI06",
    "label": "Ciências · 5º ano — retomada e ampliação",
    "description": "Selecionar argumentos que justifiquem por que os sistemas digestório e respiratório são considerados corresponsáveis pelo processo de nutrição do organismo."
  },
  "EF05CI07": {
    "code": "EF05CI07",
    "label": "Ciências · 5º ano — retomada e ampliação",
    "description": "Justificar a relação entre o funcionamento do sistema circulatório, a distribuição dos nutrientes pelo organismo e a eliminação dos resíduos produzidos."
  },
  "EF05CI08": {
    "code": "EF05CI08",
    "label": "Ciências · 5º ano — retomada e ampliação",
    "description": "Organizar um cardápio equilibrado com base nas características dos grupos alimentares (nutrientes e calorias) e nas necessidades individuais, para a manutenção da saúde do organismo."
  },
  "EF06CI05": {
    "code": "EF06CI05",
    "label": "Ciências · 6º ano",
    "description": "Explicar a organização básica das células e seu papel como unidade estrutural e funcional dos seres vivos."
  },
  "EF06CI06": {
    "code": "EF06CI06",
    "label": "Ciências · 6º ano",
    "description": "Concluir, com base na análise de ilustrações e/ou modelos, que os organismos são um complexo arranjo de sistemas com diferentes níveis de organização."
  },
  "EF06CI07": {
    "code": "EF06CI07",
    "label": "Ciências · 6º ano",
    "description": "Justificar o papel do sistema nervoso na coordenação das ações motoras e sensoriais do corpo, com base na análise de suas estruturas básicas e respectivas funções."
  },
  "EF69LP32": {
    "code": "EF69LP32",
    "label": "Língua Portuguesa · 6º ao 9º ano",
    "description": "Selecionar informações e dados relevantes de fontes diversas, avaliando a qualidade e a utilidade dessas fontes, e organizar as informações em quadros, tabelas ou gráficos."
  },
  "EF69LP33": {
    "code": "EF69LP33",
    "label": "Língua Portuguesa · 6º ao 9º ano",
    "description": "Articular o verbal com os esquemas, infográficos, imagens variadas etc. na (re)construção dos sentidos dos textos de divulgação científica e retextualizar do discursivo para o esquemático."
  },
  "EF06MA03": {
    "code": "EF06MA03",
    "label": "Matemática · 6º ano",
    "description": "Resolver e elaborar problemas que envolvam cálculos (mentais ou escritos, exatos ou aproximados) com números naturais, por meio de estratégias variadas, com compreensão dos processos neles envolvidos, com e sem uso de calculadora."
  },
  "EF06MA13": {
    "code": "EF06MA13",
    "label": "Matemática · 6º ano",
    "description": "Resolver e elaborar problemas que envolvam porcentagens, com base na ideia de proporcionalidade, sem fazer uso da “regra de três”, utilizando estratégias pessoais, cálculo mental e calculadora, em contextos de educação financeira, entre outros."
  }
};
  const TOTAL = MISSIONS.length;
  const STORAGE_KEY = 'expedicao-bem-estar-livro6-v2';
  const LETTERS = 'ABCDEFGH';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const scrollTop = () => { try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (_) { window.scrollTo(0, 0); } };

  let state = loadState();
  let currentMission = null;
  let storageOK = testStorage();

  function defaultState() { return { v: 2, answers: {}, plans: {} }; }

  function testStorage() {
    try {
      const key = '__expedicao_livro6_teste__';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }

  function missionOf(id) { return MISSIONS.find((m) => m.id === id); }
  function stationOf(id) { return STATIONS.find((s) => s.id === id); }

  function loadState() {
    const base = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const data = JSON.parse(raw);
      if (!data || data.v !== 2) return base;
      MISSIONS.forEach((m) => {
        const rawAnswers = data.answers && data.answers[m.id];
        if (rawAnswers && typeof rawAnswers === 'object') {
          const a = {};
          m.quiz.forEach((q, qi) => {
            const chosen = rawAnswers[qi] !== undefined ? rawAnswers[qi] : rawAnswers[String(qi)];
            if (Number.isInteger(chosen) && chosen === q.answer) a[qi] = chosen;
          });
          if (Object.keys(a).length) base.answers[m.id] = a;
        }
        const p = data.plans && data.plans[m.id];
        if (Array.isArray(p)) {
          base.plans[m.id] = [...new Set(p.filter((i) => Number.isInteger(i) && i >= 0 && i < m.care.length))].slice(0, 2);
        }
      });
      return base;
    } catch (_) { return base; }
  }

  function saveState() {
    if (!storageOK) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function correctCount(id) {
    const m = missionOf(id); const a = state.answers[id] || {};
    return m ? m.quiz.filter((q, qi) => a[qi] === q.answer).length : 0;
  }
  function isDone(id) { const m = missionOf(id); return !!m && correctCount(id) === m.quiz.length; }
  function doneCount() { return MISSIONS.filter((m) => isDone(m.id)).length; }

  function updateProgress() {
    const done = doneCount();
    $('#progressText').textContent = `${done} de ${TOTAL}`;
    $('#progressChip').setAttribute('aria-label', `${done} de ${TOTAL} capítulos concluídos`);
    const first = MISSIONS.find((m) => !isDone(m.id));
    const start = $('#startBtn');
    if (start) start.textContent = done === TOTAL ? 'Ver meu passaporte' : (done === 0 ? 'Começar pelo capítulo 1' : (first ? `Continuar pelo capítulo ${first.id}` : 'Ver meu passaporte'));
    const fill = $('#passportFill');
    if (fill) fill.style.width = `${Math.round(done / TOTAL * 100)}%`;
  }

  function cardFor(m) {
    const correct = correctCount(m.id); const done = correct === m.quiz.length;
    return `<li><button type="button" class="mission-card${done ? ' is-done' : ''}" data-mission="${m.id}" aria-label="Capítulo ${m.id}: ${esc(m.title)}. ${correct} de ${m.quiz.length} desafios corretos. ${done ? 'Concluído.' : 'Não concluído.'}"><span class="mission-num" aria-hidden="true">${pad(m.id)}</span><span class="mission-copy"><span class="mission-title">${esc(m.title)}</span><span class="mission-pages">p. ${esc(m.pages)} <span aria-hidden="true">•</span> <span class="mission-count">${correct}/${m.quiz.length} desafios</span></span></span><span class="mission-state" aria-hidden="true">${done ? '✓' : '→'}</span></button></li>`;
  }

  function renderMap() {
    $('#stations').innerHTML = STATIONS.map((st) => {
      const list = MISSIONS.filter((m) => m.station === st.id).map(cardFor).join('');
      return `<section class="station" data-station="${st.id}" aria-labelledby="station-title-${st.id}"><header class="station-head"><span class="station-num" aria-hidden="true">${pad(st.id)}</span><div><p class="eyebrow">${esc(st.kicker)}</p><h3 id="station-title-${st.id}">${esc(st.title)}</h3><p>${esc(st.summary)}</p></div></header><ol class="mission-grid">${list}</ol></section>`;
    }).join('');
    updateProgress();
  }

  function showFeedback(ok, text) {
    const el = $('#missionFeedback');
    el.textContent = text;
    el.classList.toggle('is-correct', ok);
    el.classList.toggle('is-wrong', !ok);
  }

  function renderReading(m) {
    $('#missionObjectives').innerHTML = m.objectives.map((o) => `<li>${esc(o)}</li>`).join('');
    $('#missionReadingPages').textContent = m.pages;
    $('#missionReading').innerHTML = m.reading.map((section) => `<section class="reading-section"><h3>${esc(section.title)}</h3>${section.paras.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`).join('');
    $('#missionGlossary').innerHTML = m.glossary.map((g) => `<div class="glossary-item"><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join('');
    $('#missionBncc').innerHTML = m.bncc.map((key) => {
      const item = BNCC_CODES[key];
      if (!item) return '';
      return `<li class="bncc-item"><span class="bncc-code">${esc(item.code)}</span><span class="bncc-info"><strong>${esc(item.label)}</strong><br>${esc(item.description)}</span></li>`;
    }).join('');
  }

  function renderQuiz(m) {
    const answers = state.answers[m.id] || {};
    $('#missionQuiz').innerHTML = m.quiz.map((q, qi) => {
      const solved = answers[qi] === q.answer;
      const qid = `quiz-${m.id}-${qi}`;
      const choices = q.choices.map((choice, ci) => {
        const correct = solved && ci === q.answer;
        return `<button type="button" class="quiz-choice${correct ? ' is-correct' : ''}" data-question="${qi}" data-choice="${ci}"${solved ? ' disabled' : ''}${correct ? ` aria-label="Resposta correta: ${esc(choice)}"` : ''}><span class="choice-letter" aria-hidden="true">${LETTERS[ci]}</span><span>${esc(choice)}</span>${correct ? '<span class="choice-status" aria-hidden="true">✓</span>' : ''}</button>`;
      }).join('');
      return `<article class="quiz-item${solved ? ' is-solved' : ''}" data-question="${qi}"><div class="quiz-item-head"><span class="quiz-number">Desafio ${qi + 1}</span>${solved ? '<span class="quiz-done">✓ corrigido</span>' : ''}</div><h3 id="${qid}">${esc(q.question)}</h3><div class="quiz-choices" role="group" aria-labelledby="${qid}">${choices}</div>${solved ? `<p class="quiz-item-feedback" tabindex="-1">${esc(q.feedback)}</p>` : ''}</article>`;
    }).join('');
  }

  function renderPlan(m) {
    const chosen = state.plans[m.id] || [];
    $('#missionPlanOptions').innerHTML = m.care.map((text, i) => `<label class="plan-option"><input type="checkbox" data-care="${i}"${chosen.includes(i) ? ' checked' : ''}><span>${esc(text)}</span></label>`).join('');
    updatePlanSummary(m);
  }

  function updatePlanSummary(m, override) {
    const count = (state.plans[m.id] || []).length;
    const el = $('#missionPlanSummary');
    if (override) el.textContent = override;
    else if (count === 0) el.textContent = 'Nenhum cuidado marcado. Você pode voltar depois ou este plano pode ficar em branco.';
    else if (count === 1) el.textContent = 'Você escolheu 1 cuidado. Pode trocar quando quiser.';
    else el.textContent = 'Você escolheu 2 cuidados. Pode trocar quando quiser.';
  }

  function answerQuestion(qi, ci) {
    if (currentMission === null) return;
    const m = missionOf(currentMission); const q = m.quiz[qi];
    const previous = state.answers[m.id] || {};
    if (previous[qi] === q.answer) return;
    if (ci === q.answer) {
      previous[qi] = ci; state.answers[m.id] = previous;
      saveState(); renderQuiz(m); updateProgress(); renderMap();
      const done = isDone(m.id);
      if (done) {
        $('#missionTakeaway').hidden = false;
        $('#missionTakeawayText').textContent = m.takeaway;
        showFeedback(true, `Você concluiu os ${m.quiz.length} desafios! Leia a frase para guardar e escolha um cuidado possível.`);
      } else {
        showFeedback(true, `Desafio ${qi + 1} de ${m.quiz.length} corrigido.`);
      }
      const inline = $('#missionQuiz').querySelector(`.quiz-item[data-question="${qi}"] .quiz-item-feedback`);
      if (inline) inline.focus({ preventScroll: true });
      else $('#missionFeedback').focus({ preventScroll: true });
    } else {
      const button = $('#missionQuiz').querySelector(`[data-question="${qi}"][data-choice="${ci}"]`);
      if (button) { button.classList.add('is-wrong'); button.setAttribute('aria-label', `Resposta incorreta: ${q.choices[ci]}`); }
      showFeedback(false, 'Ainda não. Releia a leitura ampliada e tente outra alternativa.');
    }
  }

  function pausePodcast() {
    $$('.podcast-video, .podcast-audio').forEach((v) => { try { v.pause(); } catch (_) {} });
  }

  function openMission(id, opts) {
    const m = missionOf(Number(id));
    if (!m) return;
    currentMission = m.id;
    const st = stationOf(m.station);
    $('#mapView').hidden = true; $('#passportView').hidden = true; $('#missionView').hidden = false;
    $('#progressChip').hidden = false;
    $('#missionStation').textContent = st.kicker + ' · ' + st.title;
    $('#missionProgress').textContent = `Capítulo ${m.id} de ${TOTAL}`;
    $('#missionTitle').textContent = m.title;
    $('#missionMeta').textContent = `Capítulo ${m.id} • p. ${m.pages} • leitura ampliada e 3 desafios`;
    renderReading(m); renderQuiz(m); renderPlan(m);
    $('#missionGlossaryDetails').open = false;
    $$('.transcript-details').forEach((d) => { d.open = false; });
    $('#missionFeedback').textContent = '';
    $('#missionFeedback').className = 'quiz-feedback';
    const done = isDone(m.id); const solved = correctCount(m.id);
    if (done) showFeedback(true, 'Você já concluiu esta missão. Pode reler e revisar os desafios quando quiser.');
    else if (solved > 0) showFeedback(true, `Você já acertou ${solved} de ${m.quiz.length} desafios. Continue de onde parou.`);
    $('#missionTakeaway').hidden = !done;
    $('#missionTakeawayText').textContent = done ? m.takeaway : '';
    $('#openingPodcast').hidden = m.id !== 1;
    $('#equilibrioPodcast').hidden = m.id !== 2;
    $('#digestaoPodcast').hidden = m.id !== 3;
    $('#arEnergiaPodcast').hidden = m.id !== 4;
    $('#tmbPodcast').hidden = m.id !== 5;
    $('#corpoPrecisaPodcast').hidden = m.id !== 6;
    $('#indicePodcast').hidden = m.id !== 7;
    $('#carboidratosPodcast').hidden = m.id !== 8;
    $('#proteinasPodcast').hidden = m.id !== 9;
    $('#vegetarianismoPodcast').hidden = m.id !== 10;
    $('#lipidiosPodcast').hidden = m.id !== 11;
    $('#vitaminasPodcast').hidden = m.id !== 12;
    $('#mineraisPodcast').hidden = m.id !== 13;
    $('#dietasPodcast').hidden = m.id !== 14;
    $('#escolhasCertasPodcast').hidden = m.id !== 15;
    $('#reeducacaoPodcast').hidden = m.id !== 16;
    $('#obesidadePodcast').hidden = m.id !== 17;
    $('#suplementosPodcast').hidden = m.id !== 18;
    $('#relacaoAlimentosPodcast').hidden = m.id !== 19;
    $('#ultraprocessadosPodcast').hidden = m.id !== 20;
    $('#compulsaoPodcast').hidden = m.id !== 21;
    $('#cerebroPodcast').hidden = m.id !== 22;
    $('#hidratacaoPodcast').hidden = m.id !== 23;
    $('#momentoRefeicaoPodcast').hidden = m.id !== 24;
    $('#habilidadesCulinariasPodcast').hidden = m.id !== 25;
    $('#formaPreparoPodcast').hidden = m.id !== 26;
    $('#feiraPodcast').hidden = m.id !== 27;
    $('#listaComprasPodcast').hidden = m.id !== 28;
    $('#rotuloPodcast').hidden = m.id !== 29;
    pausePodcast();
    $('#prevMission').disabled = m.id === 1;
    $('#nextMission').textContent = m.id === TOTAL ? 'Ver passaporte →' : 'Próximo capítulo →';
    document.title = `Capítulo ${m.id} — ${m.title} • Livro 6 ANO`;
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#missionTitle')?.focus({ preventScroll: true }), 50);
  }

  function showMap(opts) {
    currentMission = null; pausePodcast();
    $('#missionView').hidden = true; $('#passportView').hidden = true; $('#mapView').hidden = false;
    $('#progressChip').hidden = true;
    renderMap();
    document.title = 'Livro 6 ANO — Expedição Bem-Estar';
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#mapTitle')?.focus({ preventScroll: true }), 50);
  }

  function showPassport() {
    currentMission = null; pausePodcast();
    $('#mapView').hidden = true; $('#missionView').hidden = true; $('#passportView').hidden = false;
    $('#progressChip').hidden = false;
    const done = doneCount();
    $('#passportCount').textContent = done === 0 ? 'Você ainda não concluiu nenhum capítulo. Escolha uma missão no mapa para começar.' : `Você visitou e concluiu ${done} de ${TOTAL} capítulos.`;
    $('#passportFill').style.width = `${Math.round(done / TOTAL * 100)}%`;
    const list = $('#passportList');
    if (done === 0) {
      list.innerHTML = '<p class="passport-empty">Seu passaporte está em branco por enquanto. Cada capítulo concluído deixa uma marca aqui.</p>';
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
      const missions = MISSIONS.filter((m) => m.station === st.id);
      const items = missions.map((m) => {
        const questions = m.quiz.map((q, qi) => `<li><p class="answer-question">${esc(q.question)}</p><p><strong>Resposta ${LETTERS[q.answer]}:</strong> ${esc(q.choices[q.answer])}. ${esc(q.feedback)}</p></li>`).join('');
        return `<details class="answer-chapter"><summary>${m.id}. ${esc(m.title)}</summary><ol class="answer-list">${questions}</ol></details>`;
      }).join('');
      return `<details class="teacher-details"><summary>${esc(st.kicker)} — ${esc(st.title)} (${missions.length} capítulos)</summary>${items}</details>`;
    }).join('');
  }

  function switchView(view) {
    if (view !== 'student' && view !== 'teacher') return;
    const isTeacher = view === 'teacher';
    $('#view-student').hidden = isTeacher; $('#view-teacher').hidden = !isTeacher;
    $('#tab-student').setAttribute('aria-selected', String(!isTeacher)); $('#tab-teacher').setAttribute('aria-selected', String(isTeacher));
    $('#tab-student').tabIndex = isTeacher ? -1 : 0; $('#tab-teacher').tabIndex = isTeacher ? 0 : -1;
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
    state = defaultState(); saveState(); renderMap(); showMap({ focus: false }); switchView('student');
    const toast = $('#toast');
    if (toast) { toast.textContent = 'Expedição reiniciada. Um novo caminho espera por você.'; toast.classList.add('is-visible'); window.setTimeout(() => toast.classList.remove('is-visible'), 4200); }
  }

  function initEvents() {
    $('#headerMapBtn').addEventListener('click', () => { switchView('student'); showMap(); });
    $('#tab-student').addEventListener('click', () => switchView('student'));
    $('#tab-teacher').addEventListener('click', () => switchView('teacher'));
    $('#mobileViewToggle').addEventListener('click', () => switchView(document.body.dataset.view === 'teacher' ? 'student' : 'teacher'));
    const tabList = $('.view-tabs');
    if (tabList) tabList.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === 'ArrowLeft' || event.key === 'Home' ? 'student' : 'teacher';
      switchView(target); (target === 'teacher' ? $('#tab-teacher') : $('#tab-student')).focus();
    });
    $('#stations').addEventListener('click', (event) => { const card = event.target.closest('[data-mission]'); if (card) openMission(Number(card.dataset.mission)); });
    $('#startBtn').addEventListener('click', () => {
      if (doneCount() === TOTAL) showPassport();
      else { const next = MISSIONS.find((m) => !isDone(m.id)) || MISSIONS[0]; openMission(next.id); }
    });
    $('#passportBtn').addEventListener('click', showPassport);
    $('#passportBack').addEventListener('click', () => showMap());
    $('#backToMap').addEventListener('click', () => showMap());
    $('#prevMission').addEventListener('click', () => { if (currentMission && currentMission > 1) openMission(currentMission - 1); });
    $('#nextMission').addEventListener('click', () => { if (currentMission === null) return; if (currentMission < TOTAL) openMission(currentMission + 1); else showPassport(); });
    $('#missionQuiz').addEventListener('click', (event) => {
      const b = event.target.closest('button[data-choice]');
      if (b && !b.disabled) answerQuestion(Number(b.dataset.question), Number(b.dataset.choice));
    });
    $('#missionPlanOptions').addEventListener('change', (event) => {
      if (currentMission === null) return;
      const m = missionOf(currentMission); const input = event.target.closest('input[data-care]');
      if (!input) return;
      const chosen = [...(state.plans[m.id] || [])]; const i = Number(input.dataset.care);
      if (input.checked) {
        if (chosen.length >= 2) { input.checked = false; updatePlanSummary(m, 'Você pode escolher no máximo 2 cuidados. Desmarque um para escolher outro.'); return; }
        if (!chosen.includes(i)) chosen.push(i);
      } else { const pos = chosen.indexOf(i); if (pos >= 0) chosen.splice(pos, 1); }
      chosen.sort((a, b) => a - b); state.plans[m.id] = chosen; saveState(); updatePlanSummary(m);
    });
    $('#printPassportBtn').addEventListener('click', () => { document.body.classList.add('printing-passport'); window.print(); });
    window.addEventListener('afterprint', () => document.body.classList.remove('printing-passport'));
    $('#resetBtn').addEventListener('click', openReset);
    $('#cancelReset').addEventListener('click', () => $('#resetDialog').close('cancel'));
    $('#confirmReset').addEventListener('click', () => { $('#resetDialog').close('confirm'); resetAll(); });
    $('#resetDialog').addEventListener('click', (event) => { if (event.target === event.currentTarget) event.currentTarget.close('cancel'); });
  }

  function init() {
    if (!storageOK) $('#storageNotice').hidden = false;
    renderMap(); renderAnswerKey(); initEvents();
    document.documentElement.dataset.app = 'ready';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

// No pacote offline (6-ano/index.html etc.), a marca volta ao portal local.
(function () {
  if (location.protocol !== 'file:' || !/\/[6789]-ano\/index\.html$/i.test(location.pathname)) return;
  document.querySelectorAll('a[data-escola-saudavel]').forEach((link) => {
    link.href = '../index.html#topo';
  });
})();
