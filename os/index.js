const os = require('os');

function showSystemInfo() {
  console.log("Платформа:", os.platform());
  console.log("Свободная память:", (os.freemem() / 1024 / 1024).toFixed(2), "MB");
  console.log("Главная директория:", os.homedir());
  console.log("Имя пользователя:", os.userInfo().username);
  console.log("Сетевые интерфейсы:", os.networkInterfaces());
}

function hasEnoughMemory() {
  const freeGB = os.freemem() / 1024 / 1024 / 1024;
  return freeGB > 4;
}

function accessControlledInfo() {
  const mode = process.env.MODE;
  if (mode === 'admin') {
    console.log("Доступ разрешён (admin)");
    showSystemInfo();
  } else {
    console.log("Доступ запрещён. MODE =", mode);
  }
}

module.exports = {
  showSystemInfo,
  hasEnoughMemory,
  accessControlledInfo
};

