const fs = require('fs');

const file = 'index.html';
let html = fs.readFileSync(file, 'utf8');
const replacements = [
  ['<b>5 LARGE TVs</b>', '<b>1 LARGE TV</b>'],
  ['<b>5 TV</b>NETFLIX', '<b>1 TV</b>NETFLIX'],
];

for (const [before, after] of replacements) {
  if (!html.includes(before)) throw new Error(`Text not found: ${before}`);
  html = html.replace(before, after);
}

fs.writeFileSync(file, html);
console.log('TV count updated from 5 to 1 in both locations.');
