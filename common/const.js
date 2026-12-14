const NGINX_SERVER_IP = __ENV.NGINX_SERVER

if (!NGINX_SERVER_IP) {
  throw new Error('Missing NGINX_SERVER environment variable');
}

export const BASE_URL = `http://${NGINX_SERVER_IP}`



