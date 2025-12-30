const bcrypt = require('bcrypt');
const passwords = Array.from({ length: 13 }, (_, i) => `password${i + 1}`);
const saltRounds = 10;

async function hashPasswords() {
  for (const pwd of passwords) {
    const start = Date.now();
    const hash = await bcrypt.hash(pwd, saltRounds);
    const end = Date.now();
    console.log(`Пароль: ${pwd}, время: ${end - start}ms`);
  }

  console.log("\nℹ️ Время отличается из-за случайной соли и нагрузки на CPU.");
}

hashPasswords();
