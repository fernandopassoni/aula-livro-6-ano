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
for (const rel of ['img/capa-livro-6-ano.webp', 'img/podcast/capa-podcast.webp', 'img/podcast/capa-equilibrio.webp', 'img/podcast/capa-digestao.webp', 'img/podcast/capa-ar-energia.webp', 'img/podcast/capa-tmb.webp', 'img/podcast/capa-corpo-precisa.webp', 'img/podcast/capa-indice-glicemico.webp', 'img/podcast/capa-carboidratos.webp', 'img/podcast/capa-proteinas.webp', 'img/podcast/capa-vegetarianismo.webp', 'img/podcast/capa-lipidios.webp', 'img/podcast/capa-vitaminas.webp', 'img/podcast/capa-minerais.webp', 'img/podcast/capa-dietas.webp', 'img/podcast/capa-escolhas-certas.webp']) {
  const uri = dataUri(path.join(root, 'assets', rel), 'image/webp');
  if (!html.includes(`assets/${rel}`)) throw new Error('Imagem não encontrada no HTML: ' + rel);
  html = html.split(`assets/${rel}`).join(uri);
}

// 3) Podcasts: treze episódios em vídeo e dois episódios somente em áudio.
const audioFiles = ['assets/audio/a-corda-verde-da-boa-saude.mp4', 'assets/audio/equilibrio-no-prato-sem-culpa.mp4', 'assets/audio/do-pao-ao-sangue.mp4', 'assets/audio/do-ar-e-do-alimento-a-energia.mp4', 'assets/audio/o-que-a-taxa-metabolica-basal-mede.mp4', 'assets/audio/do-que-nosso-corpo-precisa.mp4', 'assets/audio/indice-glicemico.mp4', 'assets/audio/carboidratos.mp4', 'assets/audio/proteinas.mp4', 'assets/audio/vegetarianismo.mp4', 'assets/audio/lipidios-ou-gorduras.mp4', 'assets/audio/vitaminas.mp4', 'assets/audio/minerais.mp4', 'assets/audio/dietas.m4a', 'assets/audio/escolhas-certas.m4a'];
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
