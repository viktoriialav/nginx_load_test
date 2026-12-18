import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL } from '../common/const.js'

const FILE_NAME = '100kb.bin';
const TARGET_URL = `${BASE_URL}/small/${FILE_NAME}`;

export const options = {
  discardResponseBodies: true,

  scenarios: {
    find_max_vus: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: 500 },
        { duration: '30s', target: 1500 },
        { duration: '30s', target: 3000 },
        { duration: '30s', target: 6000 },
        { duration: '30s', target: 10000 },
        { duration: '30s', target: 15000 },
      ],
    },
  },

  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.01', abortOnFail: true, delayAbortEval: '10s' }],
    http_req_duration: [{ threshold: 'p(95)<300', abortOnFail: true, delayAbortEval: '10s' }],
  },
};

export default function () {
  const res = http.get(TARGET_URL);
  check(res, {
    'status is 200': (res) => res.status === 200,
  });
  sleep(0.1);
}