import fs from 'node:fs';

const cssPath='css/style.css';
let css=fs.readFileSync(cssPath,'utf8');
css=css.replaceAll("url('../assets/images/gallery/gallery-01-pool-day.webp')","url('../assets/images/gallery/gallery-02-pool-evening.webp')");
fs.writeFileSync(cssPath,css);

const htmlPath='index.html';
let html=fs.readFileSync(htmlPath,'utf8');
html=html.replaceAll('rel="preload" as="image" href="assets/images/gallery/gallery-01-pool-day.webp"','rel="preload" as="image" href="assets/images/gallery/gallery-02-pool-evening.webp"');
fs.writeFileSync(htmlPath,html);
