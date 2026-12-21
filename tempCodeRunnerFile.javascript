import { readdir } from 'node:fs/promises';

try {
  const files = await readdir('.public/clutter');
  console.log(files); // ['file1.txt', 'subfolder']
} catch (err) {
  console.error('Error reading directory:', err);
}
