import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from '../common/const.js'

const FILE_NAME = '100mb.bin';
const TARGET_URL = `${BASE_URL}/large/${FILE_NAME}`;

export const options = {
  discardResponseBodies: true,

  scenarios: {
    find_max_vus: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '45s', target: 10 },
        { duration: '45s', target: 25 },
        { duration: '45s', target: 50 },
        { duration: '45s', target: 100 },
        { duration: '45s', target: 200 },
        { duration: '45s', target: 350 },
      ],
    },
  },

  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.01', abortOnFail: true, delayAbortEval: '15s' }],
    http_req_duration: [{ threshold: 'p(95)<30000', abortOnFail: true, delayAbortEval: '15s' }],
  },
};

export default function () {
  const res = http.get(TARGET_URL, { timeout: '60s' });
  check(res, {
    'status is 200': (res) => res.status === 200,
  });
}