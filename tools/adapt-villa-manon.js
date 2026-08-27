const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, value) => fs.writeFileSync(path.join(root, file), value, 'utf8');

let html = read('index.html');
const replacements = [
  [/Elena Paradise Villa/g, 'Villa Manon'],
  [/ELENA PARADISE/g, 'VILLA MANON'],
  [/Elena Paradise/g, 'Villa Manon'],
  [/https:\/\/elenaparadisevilla\.com\//g, 'https://villamanon-rental.kohconcept.com/'],
  [/assets\/images\/image-001\.png/g, 'assets/images/villa-manon/villa-manon-01.webp'],
  [/assets\/images\/image-001-mobile\.webp/g, 'assets/images/villa-manon/villa-manon-01.webp'],
  [/assets\/images\/image-001\.webp/g, 'assets/images/villa-manon/villa-manon-01.webp'],
  [/assets\/images\/gallery-elena\/01-piscine-facade\.png/g, 'assets/images/villa-manon/villa-manon-01.webp'],
  [/four bathrooms/g, 'five bathrooms'],
  [/"numberOfBathroomsTotal":4/g, '"numberOfBathroomsTotal":5'],
  [/43\/52 Soi Kokyang, Moo 1/g, '20/170 King Suksan 4, Moo 4'],
  [/Rawai, Mueang, Phuket District 83130/g, 'Rawai, Phuket, Thailand'],
  [/https:\/\/maps\.app\.goo\.gl\/1RVdT7AKJeCSSbkGA/g, 'https://www.google.com/maps/search/?api=1&query=20%2F170%20King%20Suksan%204%2C%20Moo%204%2C%20Rawai%2C%20Phuket'],
  [/320 m²/g, '250 m²'],
  [/650 m²/g, '480 m²'],
  [/10×5 m/g, '7×3 m'],
  [/10 × 5 m/g, '7 × 3 m'],
  [/<b>4<\/b>BATHROOMS/g, '<b>5</b>BATHROOMS'],
  [/<b>1 \+ 1\/2<\/b>KITCHENS/g, '<b>1</b>EQUIPPED KITCHEN'],
  [/<b>1 TV<\/b>NETFLIX/g, '<b>5 QLED TVs</b>NETFLIX'],
  [/<b>1<\/b>COVERED PARKING<br><span style="font-size:\.82em">CAR \+ MOTORBIKE<\/span>/g, '<b>2 CARS</b>COVERED PARKING<br><span style="font-size:.82em">+ MOTORBIKES</span>'],
  [/Pool cleaned twice a week\./g, 'Garden maintenance included.'],
  [/Baby cot available upon request/g, 'Dishwasher'],
  [/<b>ELENA<\/b><small>PARADISE VILLA<br>RAWAI · PHUKET<\/small>/g, '<b>VILLA MANON</b><small>POOL VILLA<br>RAWAI · PHUKET</small>'],
  [/<b>ELENA<\/b><small>PARADISE VILLA · RAWAI<\/small>/g, '<b>VILLA MANON</b><small>POOL VILLA · RAWAI</small>'],
  [/assets\/icons\/elena-favicon-192\.png/g, 'assets/icons/favicon.svg'],
  [/assets\/images\/image-006\.webp/g, 'assets/icons/favicon.svg'],
  [/assets\/icons\/villa-location-qr\.svg/g, 'assets/images/qr-villa-address.png'],
  [/assets\/videos\/video-001-web\.webm/g, 'assets/videos/video-01-7359219621e2.mp4'],
  [/assets\/videos\/video-001-web\.mp4/g, 'assets/videos/video-01-7359219621e2.mp4'],
  [/assets\/videos\/video-002-web\.webm/g, 'assets/videos/video-01-7359219621e2.mp4'],
  [/assets\/videos\/video-002-web\.mp4/g, 'assets/videos/video-01-7359219621e2.mp4'],
  [/<source data-src="assets\/videos\/video-01-7359219621e2\.mp4" type="video\/webm">/g, '<source data-src="assets/videos/video-01-7359219621e2.mp4" type="video/mp4">'],
  [/<b>1 LARGE TV<\/b><span>NETFLIX INCLUDED<\/span>/g, '<b>5 QLED TVs</b><span>NETFLIX INCLUDED</span>'],
  [/<b>WINE CELLAR<\/b><span>PRESERVE YOUR FINEST VINTAGES<\/span>/g, '<b>DISHWASHER</b><span>EVERYDAY CONVENIENCE</span>'],
  [/Website Owner: Chavdar Tiholov<br>Contact: <a href="mailto:office@biomind\.bg">office@biomind\.bg<\/a>/g, 'Rawai, Phuket, Thailand'],
  [/SuperHosting\.BG Ltd\.<br>5 Nikola Tesla Str\., BSR 2, 4th Floor<br>1574 Sofia, Bulgaria<br>UIN: 131449987<br>superhosting\.bg/g, 'Hosting information available from the website publisher.']
];
for (const [pattern, value] of replacements) html = html.replace(pattern, value);
html = html.replace(/<div class="mainpic"><video class="villa-main-video"[\s\S]*?<\/video><video class="villa-main-video villa-reverse-video"[\s\S]*?<\/video><\/div>/, '<div class="mainpic"><video class="villa-main-video" muted playsinline preload="none"><source data-src="assets/videos/1000079846-web.mp4" type="video/mp4"></video></div>');
html = html.replace('href="css/style.css"', 'href="css/style.css?v=manon-1"')
  .replace('src="js/translations.js"', 'src="js/translations.js?v=manon-1"')
  .replace('src="js/elena-translations.js"', 'src="js/elena-translations.js?v=manon-1"')
  .replace('src="js/script.js"', 'src="js/script.js?v=manon-1"');
html = html.replaceAll('?v=manon-1', '?v=manon-5').replaceAll('?v=manon-2', '?v=manon-5').replaceAll('?v=manon-3', '?v=manon-5').replaceAll('?v=manon-4', '?v=manon-5');

const photos = [1,2,3,8,20,24,30];
const alts = ['Villa Manon private pool','Pool and tropical terrace','Covered sala beside the pool','Bright living room','Villa Manon master bedroom','Contemporary bedroom','Bathroom at Villa Manon'];
const gallery = photos.map((number, index) => {
  const file = `villa-manon-${String(number).padStart(2,'0')}.webp`;
  const cls = index === 0 ? ' gallery-featured' : index === 6 ? ' gallery-wide' : '';
  return `<button class="gallery-item${cls}" type="button" aria-label="Enlarge: ${alts[index]}"><img src="assets/images/villa-manon/${file}" data-full="assets/images/villa-manon/${file}" alt="${alts[index]}" loading="lazy" decoding="async" width="900" height="675"></button>`;
}).join('');
html = html.replace(/<div class="gallery-grid">[\s\S]*?<\/div><div class="gallery-heading-actions">/, `<div class="gallery-grid">${gallery}</div><div class="gallery-heading-actions">`);
write('index.html', html);

let css = read('css/style.css');
css = css.replaceAll("../assets/images/image-001.webp", "../assets/images/villa-manon/villa-manon-01.webp")
  .replaceAll("../assets/images/image-001-mobile.webp", "../assets/images/villa-manon/villa-manon-01.webp")
  .replaceAll("../assets/images/image-002.webp", "../assets/images/villa-manon/villa-manon-08.webp")
  .replaceAll("../assets/images/gallery-elena/06-terrasse-piscine.webp", "../assets/images/villa-manon/villa-manon-03.webp")
  .replaceAll("../assets/images/villa-preview-bathroom.webp", "../assets/images/villa-manon/villa-manon-30.webp");
write('css/style.css', css);

for (const file of ['js/script.js', 'js/elena-translations.js']) {
  let source = read(file).replaceAll('Elena Paradise Villa', 'Villa Manon').replaceAll('ELENA PARADISE', 'VILLA MANON').replaceAll('Elena Paradise', 'Villa Manon');
  if (file === 'js/script.js') source = source.replace(/const importedPaths=\[[\s\S]*?\n  \];/, `const importedPaths=Array.from({length:40},(_,index)=>\`assets/images/villa-manon/villa-manon-\${String(index+1).padStart(2,'0')}.webp\`);`);
  write(file, source);
}

write('site.webmanifest', read('site.webmanifest').replaceAll('Elena Paradise Villa','Villa Manon').replaceAll('Elena Villa','Villa Manon').replaceAll('assets/icons/elena-favicon-192.png','assets/icons/favicon.svg'));
write('robots.txt', read('robots.txt').replaceAll('https://elenaparadisevilla.com','https://villamanon-rental.kohconcept.com'));
write('sitemap.xml', read('sitemap.xml').replaceAll('https://elenaparadisevilla.com','https://villamanon-rental.kohconcept.com'));

console.log('Villa Manon adaptation applied.');
