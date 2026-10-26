const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUTPUT = path.join(ROOT, 'public');
const publish = ['index.html', 'mobile.html', 'style', 'scripts', 'img'];

const missing = publish.filter((item) => !fs.existsSync(path.join(ROOT, item)));

if (missing.length) {
  console.error('Build falhou. Arquivos ausentes:', missing.join(', '));
  process.exit(1);
}

fs.rmSync(OUTPUT, { recursive: true, force: true });
fs.mkdirSync(OUTPUT, { recursive: true });

for (const item of publish) {
  fs.cpSync(path.join(ROOT, item), path.join(OUTPUT, item), { recursive: true });
}

console.log('Build concluído. Frontend estático gerado em public/.');
