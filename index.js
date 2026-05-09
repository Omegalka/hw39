// const fs = require('fs/promises');

// async function writeFileAsync(filename, content) {
//   try {
//     await fs.writeFile(filename, content, 'utf8');
//     console.log('Файл успішно записано');
//   } catch (error) {
//     console.error('Помилка при записі файлу:', error);
//   }
// }

// // writeFileAsync('example.txt', 'Привіт, це тестовий файл!');
// writeFileAsync('/wrong-folder/example.txt', 'Тест');

// const fs = require('fs/promises');

// async function readFileAsync(filename) {
//   try {
//     const content = await fs.readFile(filename, 'utf8');

//     console.log('Файл успішно прочитано:', content);

//     return content;
//   } catch (error) {
//     if (error.code === 'ENOENT') {
//       console.error('Файл не існує:', filename);
//     } else {
//       console.error('Помилка при читанні файлу:', error);
//     }

//     throw error;
//   }
// }

// // Приклад використання:
// readFileAsync('example.txt')
//   .then((content) => {
//     console.log('Прочитаний вміст:', content);
//   })
//   .catch((error) => {
//     console.error('Помилка:', error);
//   });

import { writeFile, readFile, unlink } from 'fs/promises';

async function writeFileAsync(filename, content) {
  try {
    await writeFile(filename, content, 'utf8');
    console.log('Файл успішно записано');
  } catch (error) {
    console.error('Помилка при записі файлу:', error);
    throw error;
  }
}

async function readFileAsync(filename) {
  try {
    const content = await readFile(filename, 'utf8');
    console.log('Файл успішно прочитано:', content);
    return content;
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error('Файл не існує:', filename);
    } else {
      console.error('Помилка при читанні файлу:', error);
    }

    throw error;
  }
}

async function deleteFileAsync(filename) {
  try {
    await unlink(filename);
    console.log('Файл успішно видалено');
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error('Файл не існує:', filename);
    } else {
      console.error('Помилка при видаленні файлу:', error);
    }

    throw error;
  }
}

// Приклад використання:
writeFileAsync('example.txt', 'Привіт, це тестовий файл!')
  .then(() => {
    return deleteFileAsync('example.txt');
  })
  .catch((error) => {
    console.error('Помилка:', error);
  });

export { writeFileAsync, readFileAsync, deleteFileAsync };