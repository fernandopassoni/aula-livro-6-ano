# Expedição Bem-Estar — Livro 6 ANO

**Aula-mãe mobile-first e offline com todos os capítulos do Livro 6 ANO — Alimentação saudável.**

Esta é a aula integrada do livro inteiro: **29 capítulos** do sumário organizados em **4 estações**, com uma missão curta por capítulo, progresso local, passaporte do percurso e um guia do professor. O material foi criado a partir de `LIVRO 6 ANO.pdf`; as quatro versões provisórias de aulas anteriores não foram usadas.

## Como abrir

1. Abra `index.html` em um navegador atualizado (Chrome, Edge, Firefox ou Safari).
2. Não é necessário instalar nada, iniciar servidor ou estar conectado à internet.
3. Para levar ao celular como um arquivo, use **`Aula_Livro_6_ANO_mobile.html`** (na pasta `aulas/6ano/`) ou o ZIP.
4. O progresso fica salvo no armazenamento local do navegador usado. Não há cadastro, ranking, nota ou envio de dados.

## O que tem dentro

- **Mapa do livro:** 29 cartões clicáveis em quatro estações — Energia e corpo; Os nutrientes em cena; Escolhas, corpo e mente; Da cozinha ao rótulo.
- **29 missões:** cada capítulo tem uma ideia-chave, um desafio de três alternativas, feedback explicativo e uma frase “Para guardar”.
- **Progresso local:** quantos capítulos já foram concluídos (sem ranking, sem notas). O botão de reiniciar apaga apenas este percurso.
- **Passaporte:** lista dos capítulos visitados e uma versão para imprimir ou salvar em PDF.
- **Guia do professor:** proposta de 7 encontros, critérios de curadoria para temas sensíveis, adaptações de acessibilidade, respostas comentadas e fontes.
- **Podcast de abertura:** “A corda verde da boa saúde” (Audio Overview, 3 min 19 s), com player, transcrição e nota de curadoria, integrado ao capítulo 1. Os demais capítulos ainda não têm podcast.
- **Capa do livro** e identidade visual desta coleção, com fontes locais.

## Curadoria

O livro é o ponto de partida, não um roteiro para ensinar sem mediação. A aula adapta a linguagem e evita transformar trechos sobre “tentações”, “alimentos bons/ruins”, peso, dietas e suplementos em regras. Leia a seção **Cuidados com o conteúdo** na aba Professor(a) antes de aplicar.

## Estrutura

```text
livro-6-ano/
├── index.html                    # aplicação completa (aluno + professor)
├── LEIA-ME.md
├── CREDITOS.md
├── mapa-do-livro.md              # mapa pedagógico dos 29 capítulos
├── previa-aula.png
├── package.json
├── src/
│   ├── estilo.css                # fonte dos estilos (Tailwind v4)
│   └── gerar-html-unico.mjs
└── assets/
    ├── css/aula.css
    ├── fonts/                    # Fredoka e Nunito Sans locais + licenças
    ├── js/app.js                 # dados, mapa, missões e progresso
    ├── img/capa-livro-6-ano.webp
    ├── img/podcast/capa-podcast.webp
    └── audio/a-corda-verde-da-boa-saude.mp4
```

## Editar e regenerar

Use `npm install` e `npm run css` para recompilar o CSS Tailwind; `npm run mobile` gera o arquivo único `Aula_Livro_6_ANO_mobile.html` na pasta `aulas/6ano/`. Todo o funcionamento é offline e os arquivos não usam CDNs. Os dados das 29 missões estão no início de `assets/js/app.js`.

## Publicação

Endereço previsto para a publicação: https://fernandopassoni.github.io/aula-livro-6-ano/

Versão 1.0 — aula integrada do livro — 24 de dezembro de 2026.
