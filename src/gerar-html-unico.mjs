// Gera a versão em arquivo único da aula-mãe do LIVRO 6 ANO.
// Uso: npm run mobile  (precisa apenas de Node.js; não depende de npm install)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const dataUri = (file, mime) => `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;

// 1) CSS e fontes.
let css = fs.readFileSync(path.join(root, 'assets/css/aula.css'), 'utf8');
for (const font of ['fredoka-latin-wght-normal.woff2', 'nunito-sans-latin-wght-normal.woff2']) {
  const uri = dataUri(path.join(root, 'assets/fonts', font), 'font/woff2');
  css = css.split(`url(../fonts/${font})`).join(`url(${uri})`);
}
if (css.toLowerCase().includes('</style')) throw new Error('O CSS contém </style>.');
const link = /<link rel="stylesheet" href="assets\/css\/aula\.css(?:\?[^\"]*)?">/;
if (!link.test(html)) throw new Error('Folha de estilo não encontrada no HTML.');
html = html.replace(link, `<style>\n${css}\n</style>`);

// 2) Capa e pôster do podcast.
for (const rel of ['img/capa-livro-6-ano.webp', 'img/podcast/capa-podcast-quadrada.webp', 'img/podcast/capa-equilibrio-quadrada.webp', 'img/podcast/capa-digestao-quadrada.webp', 'img/podcast/capa-ar-energia-quadrada.webp', 'img/podcast/capa-tmb-quadrada.webp', 'img/podcast/capa-corpo-precisa-quadrada.webp', 'img/podcast/capa-indice-glicemico-quadrada.webp', 'img/podcast/capa-carboidratos-quadrada.webp', 'img/podcast/capa-proteinas-quadrada.webp', 'img/podcast/capa-vegetarianismo-quadrada.webp', 'img/podcast/capa-lipidios-quadrada.webp', 'img/podcast/capa-vitaminas-quadrada.webp', 'img/podcast/capa-minerais-quadrada.webp', 'img/podcast/capa-dietas.webp', 'img/podcast/capa-escolhas-certas.webp', 'img/podcast/capa-reeducacao-alimentar.webp', 'img/podcast/capa-obesidade.webp', 'img/podcast/capa-suplementos.webp', 'img/podcast/capa-relacao-alimentos.webp', 'img/podcast/capa-ultraprocessados.webp', 'img/podcast/capa-compulsao-alimentar.webp', 'img/podcast/capa-cerebro-alimentacao.webp', 'img/podcast/capa-hidratacao.webp', 'img/podcast/capa-momento-refeicao.webp', 'img/podcast/capa-habilidades-culinarias.webp', 'img/podcast/capa-forma-preparo.webp', 'img/podcast/capa-motivos-feira.webp', 'img/podcast/capa-lista-compras.webp', 'img/podcast/capa-rotulo-alimentos.webp']) {
  const uri = dataUri(path.join(root, 'assets', rel), 'image/webp');
  if (!html.includes(`assets/${rel}`)) throw new Error('Imagem não encontrada no HTML: ' + rel);
  html = html.split(`assets/${rel}`).join(uri);
}

// 2b) A marca Escola Saudável no cabeçalho.
for (const relLogo of ['img/logo-escola-saudavel.png', 'img/marca-escola-saudavel.png']) {
  const logoUri = dataUri(path.join(root, 'assets', relLogo), 'image/png');
  if (!html.includes(`assets/${relLogo}`)) throw new Error('Logo não encontrada no HTML: ' + relLogo);
  html = html.split(`assets/${relLogo}`).join(logoUri);
}

// 3) Podcasts: quinze episódios em áudio (M4A); os MP4 originais ficam na pasta de assets.
const audioFiles = ['assets/audio/a-corda-verde-da-boa-saude.m4a', 'assets/audio/equilibrio-no-prato-sem-culpa.m4a', 'assets/audio/do-pao-ao-sangue.m4a', 'assets/audio/do-ar-e-do-alimento-a-energia.m4a', 'assets/audio/o-que-a-taxa-metabolica-basal-mede.m4a', 'assets/audio/do-que-nosso-corpo-precisa.m4a', 'assets/audio/indice-glicemico.m4a', 'assets/audio/carboidratos.m4a', 'assets/audio/proteinas.m4a', 'assets/audio/vegetarianismo.m4a', 'assets/audio/lipidios-ou-gorduras.m4a', 'assets/audio/vitaminas.m4a', 'assets/audio/minerais.m4a', 'assets/audio/dietas.m4a', 'assets/audio/escolhas-certas.m4a', 'assets/audio/reeducacao-alimentar.m4a', 'assets/audio/obesidade.m4a', 'assets/audio/suplementos.m4a', 'assets/audio/relacao-alimentos.m4a', 'assets/audio/ultraprocessados.m4a', 'assets/audio/compulsao-alimentar.m4a', 'assets/audio/cerebro-alimentacao.m4a', 'assets/audio/hidratacao.m4a', 'assets/audio/momento-refeicao.m4a', 'assets/audio/habilidades-culinarias.m4a', 'assets/audio/forma-preparo.m4a', 'assets/audio/motivos-feira.m4a', 'assets/audio/lista-compras.m4a', 'assets/audio/rotulo-alimentos.m4a'];
html = html.replace(/<a href="assets\/audio\/[^"]+">Baixe o arquivo MP4<\/a>/g, '<span>Use a versão em pasta para baixar o arquivo MP4.</span>');
html = html.replace(/<a href="assets\/audio\/[^"]+">Baixe o arquivo de áudio \(M4A\)<\/a>/g, '<span>Use a versão em pasta para baixar o arquivo de áudio.</span>');
for (const audioFile of audioFiles) {
  if (!html.includes(audioFile)) throw new Error('Áudio do podcast não encontrado no HTML: ' + audioFile);
  html = html.split(audioFile).join(dataUri(path.join(root, audioFile), audioFile.endsWith('.m4a') ? 'audio/mp4' : 'video/mp4'));
}
const mp4Count = audioFiles.filter((f) => f.endsWith('.mp4')).length;
const m4aCount = audioFiles.filter((f) => f.endsWith('.m4a')).length;
if (html.split('data:video/mp4;base64,').length !== mp4Count + 1) throw new Error('Cada MP4 deveria aparecer uma única vez.');
if (html.split('data:audio/mp4;base64,').length !== m4aCount + 1) throw new Error('Cada M4A deveria aparecer uma única vez.');

// 4) Aplicação JS.
let scripts = 0;
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, rel) => {
  const file = rel.split('?')[0];
  const code = fs.readFileSync(path.join(root, file), 'utf8');
  if (code.toLowerCase().includes('</script')) throw new Error('O script ' + rel + ' contém </script>.');
  scripts += 1;
  return `<script>\n${code}\n</script>`;
});
if (scripts !== 1) throw new Error('Esperado 1 script local; encontrados ' + scripts + '.');

const leftovers = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map((m) => m[1]);
if (leftovers.length) throw new Error('Ainda há recursos externos à pasta: ' + [...new Set(leftovers)].join(', '));

const banner = '<!doctype html>\n<!-- Versão mobile em ARQUIVO ÚNICO. CSS, JavaScript, fontes, capa, podcast e aplicação estão incorporados para abrir diretamente no celular, sem a pasta assets/. -->';
html = html.replace('<!doctype html>', banner);
const out = path.resolve(root, '..', 'Aula_Livro_6_ANO_mobile.html');
fs.writeFileSync(out, html);
console.log(`Arquivo único gerado: ${out} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MiB)`);
