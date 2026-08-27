import fs from 'node:fs';

for (const file of ['index.html', 'css/style.css', 'js/script.js']) {
  let source = fs.readFileSync(file, 'utf8');
  source = source.replace(/assets\/images\/[^'" )]+\.(?:jpg|jpeg|png)/gi, match => {
    const webp = match.replace(/\.(?:jpg|jpeg|png)$/i, '.webp');
    return fs.existsSync(webp) ? webp : match;
  });
  fs.writeFileSync(file, source);
}
