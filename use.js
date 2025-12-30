const fetchUsers = require('./fetchData');
const { writeFile, createDir } = require('./fsModule');

(async () => {
  const result = await fetchUsers();

  if (result.isLoading || result.error) {
    console.error("Ошибка загрузки:", result.error);
    return;
  }

  const users = result.data;
  const names = users.map(u => u.name);
  const emails = users.map(u => u.email);

  createDir('users');
  writeFile('users/names.txt', names.join('\n'));
  writeFile('users/emails.txt', emails.join('\n'));

  console.log("✅ Имена и почты записаны в папку users (без сортировки)");
})();
