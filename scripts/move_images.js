import fs from 'fs';
import path from 'path';

const files = fs.readdirSync('.').filter(f => f.startsWith('ChatGPT Image'));
files.sort();

console.log(`Found ${files.length} images.`);

files.forEach((f, idx) => {
  const target = path.join('public/assets/story', `slide_${idx}.png`);
  fs.copyFileSync(f, target);
  fs.unlinkSync(f);
  console.log(`Successfully moved ${f} -> ${target}`);
});
