const fs = require('fs');
const path = require('path');
const glob = require('glob');
const strip = require('strip-comments');

const baseDir = path.resolve(__dirname, '..');
const patterns = ['**/*.{js,jsx,ts,tsx,css,html}','**/.env','**/.gitignore'];

function stripEnvComments(content) {
  return content.split(/\r?\n/).filter(line => !/^\s*#/.test(line)).join('\n');
}

function processFile(filePath) {
  const abs = path.join(baseDir, filePath);
  let content = fs.readFileSync(abs, 'utf8');
  const ext = path.extname(filePath).toLowerCase();
  let newContent = content;

  if (ext === '.env' || path.basename(filePath) === '.env' || path.basename(filePath) === '.gitignore') {
    newContent = stripEnvComments(content);
  } else if (['.js', '.jsx', '.ts', '.tsx', '.css', '.html'].includes(ext)) {
    try {
      newContent = strip(content);
    } catch (e) {
      console.error('strip failed for', filePath, e.message);
      return;
    }
  }

  if (newContent !== content) {
    fs.writeFileSync(abs, newContent, 'utf8');
    console.log('Stripped comments:', filePath);
  }
}

function run() {
  const opts = { cwd: baseDir, nodir: true, dot: true, ignore: ['node_modules/**', 'dist/**', 'build/**'] };
  const globPattern = '{**/*.{js,jsx,ts,tsx,css,html},.env,.gitignore}';
  glob(globPattern, opts, (err, files) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    files.forEach(f => processFile(f));
  });
}

run();
