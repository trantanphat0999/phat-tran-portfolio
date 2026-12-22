// Export only versioned website files. Never serve the repository root.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const out = path.join(root, '.firebase', 'site');
const pages = ['index.html', 'portfolio.html', 'cv/Phat_Tran_Quality_Assurance_Lead.pdf'];
const files = execFileSync('git', ['ls-files', '-z', '--', ...pages, 'css', 'js', 'image', 'vendor'],
  {cwd: root, encoding: 'utf8'}).split('\0').filter(Boolean);
for (const file of [...pages, 'js/admin/language.js', 'js/admin/messages.js']) {
  if (!files.includes(file)) throw new Error('Missing tracked website file: ' + file);
}
fs.mkdirSync(path.dirname(out), {recursive: true});
if (fs.realpathSync(path.dirname(out)) !== path.join(fs.realpathSync(root), '.firebase')) {
  throw new Error('Refusing to build outside the project');
}
if (fs.existsSync(out) && fs.lstatSync(out).isSymbolicLink()) throw new Error('Unexpected site link');
fs.rmSync(out, {recursive: true, force: true});
for (const file of files) {
  const dest = path.join(out, file);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.copyFileSync(path.join(root, file), dest);
}
console.log('Prepared ' + files.length + ' website files for Hosting.');
