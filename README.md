# Livro 6 ANO — Expedição Bem-Estar

**Versão 2.36 — aula aprofundada, com podcasts nos capítulos 2 a 29, player de áudio com capas quadradas, botão “Home” e títulos corrigidos.**

## Publicado

**https://fernandopassoni.github.io/aula-livro-6-ano/**

Repositório: <https://github.com/fernandopassoni/aula-livro-6-ano>

Aula-mãe mobile-first e offline com **29 capítulos do LIVRO 6 ANO — Alimentação saudável**, em quatro estações: Energia e corpo; Os nutrientes em cena; Escolhas, corpo e mente; Da cozinha ao rótulo.

## O que o site contém

- mapa clicável com todos os 29 capítulos e 87 desafios;
- uma missão aprofundada por capítulo: objetivos, leitura ampliada em duas seções, glossário, **três desafios** (87 no total), feedback, BNCC em foco e plano de cuidado;
- progresso local, sem notas, ranking ou cadastro;
- passaporte do livro, com opção de imprimir/salvar PDF;
- guia do professor com plano de 8 encontros, curadoria de temas sensíveis, acessibilidade e gabarito comentado dos 87 desafios;
- vinte e nove podcasts, todos com player de áudio e capa quadrada, transcrição e nota de curadoria: “A corda verde da boa saúde” (capítulo 1, 3 min 19 s), “Equilíbrio no prato, sem culpa” (capítulo 2 da Estação 1 — Energia e corpo, 5 min 33 s), “Do pão ao sangue — A viagem da digestão” (capítulo 3 da Estação 1, 5 min 53 s), “Do ar e do alimento à energia” (capítulo 4 da Estação 1, 5 min 34 s) e “O que a taxa metabólica basal mede” (capítulo 5 da Estação 1, 5 min 53 s) e “Do que nosso corpo precisa?” (capítulo 6 da Estação 1, 5 min 27 s) e “Índice glicêmico” (capítulo 7 da Estação 1, 5 min 46 s) e “Carboidratos” (capítulo 8, 6 min 16 s) e “Proteínas” (capítulo 9, 5 min 47 s) e “Vegetarianismo” (capítulo 10, 5 min 46 s) e “Lipídios ou gorduras” (capítulo 11, 5 min 48 s) e “Vitaminas” (capítulo 12, 6 min 01 s) e “Minerais” (capítulo 13, 5 min 26 s), na Estação 2 — Os nutrientes em cena, e “Dietas” (capítulo 14, 5 min 42 s, em áudio) “As escolhas certas na alimentação” (capítulo 15, 5 min 37 s, em áudio) “O que é reeducação alimentar?” (capítulo 16, 5 min 19 s, em áudio) “O enfrentamento da obesidade” (capítulo 17, 5 min 43 s, em áudio) “Uso de suplementos alimentares na adolescência” (capítulo 18, 5 min 44 s, em áudio) “A nossa relação com os alimentos” (capítulo 19, 5 min 17 s, em áudio) “Alimentos ultraprocessados” (capítulo 20, 6 min 13 s, em áudio) “O que é compulsão alimentar?” (capítulo 21, 6 min 11 s, em áudio) “Como o seu cérebro se relaciona com a alimentação?” (capítulo 22, 5 min 40 s, em áudio) “Hidratação é saúde!” (capítulo 23, 5 min 29 s, em áudio), na Estação 3 — Escolhas, corpo e mente, “Momento da refeição” (capítulo 24, 5 min 29 s, em áudio) “Desenvolver habilidades culinárias na adolescência” (capítulo 25, 5 min 41 s, em áudio) “Qual a forma de preparo mais saudável?” (capítulo 26, 5 min 35 s, em áudio) “Motivos para você ir à feira” (capítulo 27, 5 min 14 s, em áudio) “Lista de compras” (capítulo 28, 5 min 50 s, em áudio) e “Como ler o rótulo dos alimentos?” (capítulo 29, 5 min 14 s, em áudio), na Estação 4 — Da cozinha ao rótulo.

- todos os vinte e nove episódios também estão disponíveis como áudio M4A em `assets/audio/`; o pacote [Podcasts_Livro_6_ANO_m4a.zip](https://github.com/fernandopassoni/aula-livro-6-ano/releases/latest/download/Podcasts_Livro_6_ANO_m4a.zip) reúne os 29 arquivos e um índice; por ultrapassar 100 MiB, ele está no GitHub Releases.
- a página usa as versões M4A nos 29 players; os vídeos MP4 originais continuam no repositório. As capas dos capítulos 1 a 13 foram redesenhadas no formato quadrado dos episódios 14 e 15.

A página foi testada em celular e computador, sem rede. Usa caminhos relativos, portanto funciona também em subpasta do GitHub Pages.

## Como atualizar

Edite os arquivos e envie o commit:

```bash
git add -A
git commit -m "Atualizar aula"
git push
```

O GitHub Pages refaz o deploy a cada push na branch `main`. A configuração usada é **Settings → Pages → Deploy from a branch → main → / (root)**. O arquivo `.nojekyll` evita o processamento como Jekyll.

Se for necessário recriar a publicação: crie um repositório público vazio, adicione o remoto, envie `main` e ative o Pages nessa configuração.

## Observação

A hospedagem é estática e pública: qualquer pessoa com a URL pode abrir. O progresso fica apenas no `localStorage` do navegador de cada dispositivo. O livro-base e o PDF original não são redistribuídos; consulte `CREDITOS.md`.
