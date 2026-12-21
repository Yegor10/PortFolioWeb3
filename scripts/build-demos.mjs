// Builds the own demo projects next to this repository and copies them to public/demos. Usage: npm run demos
import { execSync } from 'node:child_process';
import { cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

for (const id of ['werkbank', 'rooster']) {
  const source = fileURLToPath(new URL(`../../${id}/`, import.meta.url));
  const target = fileURLToPath(new URL(`../public/demos/${id}/`, import.meta.url));
  execSync('npm run build', { cwd: source, stdio: 'inherit' });
  await rm(target, { recursive: true, force: true });
  await cp(`${source}dist`, target, { recursive: true });
  console.log(`Copied ${id}`);
}
