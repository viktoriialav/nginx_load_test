import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from '../common/const.js'

const TARGET_URL = `${BASE_URL}/ping`;

export const options = {
  iteration: 1 
};

export default function () {
  console.log(`Target URL: ${TARGET_URL}`);

  const res = http.get(TARGET_URL);

  console.log(`Status: ${res.status}`);
  console.log(`Error: ${res.error || 'none'} (code: ${res.error_code || 0})`);
  console.log(`Body: ${JSON.stringify(res.body)}`);

  check(res, {
    'Status is 200': (res) => res.status === 200,
    'Body is OK': (res) => res.body?.trim() === 'OK',
  });
}