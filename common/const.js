import { PROFILES } from '../common/profiles.js';

const NGINX_SERVER_IP = __ENV.NGINX_SERVER

if (!NGINX_SERVER_IP) {
  throw new Error('Missing NGINX_SERVER environment variable');
}

export const BASE_URL = `http://${NGINX_SERVER_IP}`
export const FILE_KEY = (__ENV.FILE || '100kb').toLowerCase();
export const MODE_KEY = (__ENV.MODE || 'rps').toLowerCase();
export const PROFILE = PROFILES[FILE_KEY];

if (!PROFILE) {
  throw new Error(`Неизвестный FILE="${FILE_KEY}". Допустимые значения: ${Object.keys(PROFILES).join(', ')}`);
}

if (!['rps', 'vus', 'soak'].includes(MODE_KEY)) {
  throw new Error(`Неизвестный MODE="${MODE_KEY}". Допустимые значения: rps, vus, soak`);
}



