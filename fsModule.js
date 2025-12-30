const fs = require('fs');
const path = require('path');

function writeFile(file, data) {
  fs.writeFileSync(file, data, 'utf8');
}

function createDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }
}

module.exports = {
  writeFile,
  createDir
};
