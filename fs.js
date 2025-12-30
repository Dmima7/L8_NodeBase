const fs = require('fs');
const path = require('path');

function writeFileSync(file, data) {
  fs.writeFileSync(file, data, 'utf8');
}

function readFileSync(file) {
  return fs.readFileSync(file, 'utf8');
}

function updateFileSync(file, data) {
  fs.writeFileSync(file, data, 'utf8');
}

function clearFileSync(file) {
  fs.writeFileSync(file, '', 'utf8');
}

function cleanFileSync(file) {
  let content = readFileSync(file);
  content = content.replace(/[0-9]/g, '').toLowerCase();
  updateFileSync(file, content);
}

function copyFileSync(src, dest) {
  fs.copyFileSync(src, dest);
}

function createDirSync(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }
}

function removeDirSync(dir) {
  if (fs.existsSync(dir)) {
    fs.rmdirSync(dir, { recursive: true });
  }
}

function listFilesSync(dir) {
  const exclude = ['node_modules', '.git', '.env'];
  return fs.readdirSync(dir).filter(f => !exclude.includes(f));
}

function clearProjectSync(dir) {
  const exclude = ['node_modules', '.git', '.env'];
  fs.readdirSync(dir).forEach(f => {
    if (!exclude.includes(f)) {
      const fullPath = path.join(dir, f);
      if (fs.lstatSync(fullPath).isDirectory()) {
        fs.rmdirSync(fullPath, { recursive: true });
      } else {
        fs.unlinkSync(fullPath);
      }
    }
  });
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createDirSync,
  removeDirSync,
  listFilesSync,
  clearProjectSync
};
