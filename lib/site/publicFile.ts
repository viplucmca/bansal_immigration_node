import fs from 'fs';
import path from 'path';

/** True when `/img/...` exists in `public`, matching upper and lower case as the live Linux server does. */
export function publicFileExists(webPath: string): boolean {
  let relative: string;
  try {
    relative = decodeURIComponent(webPath.split('?')[0]).replace(/^\/+/, '');
  } catch {
    return false;
  }
  const file = path.join(process.cwd(), 'public', relative);
  try {
    return fs.readdirSync(path.dirname(file)).includes(path.basename(file));
  } catch {
    return false;
  }
}
