import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from '../common/const.js'

const FILE_NAME = '100mb.bin';
const TARGET_URL = `${BASE_URL}/large/${FILE_NAME}`;

export const options = {
  discardResponseBodies: true,

  scenarios: {
    find_max_bandwidth: {
      executor: 'ramping-arrival-rate',
      startRate: 1,
      timeUnit: '1s',
      preAllocatedVUs: 50,
      maxVUs: 500,

      stages: [
        { duration: '40s', target: 2 },
        { duration: '40s', target: 5 }, 
        { duration: '40s', target: 10 },
        { duration: '40s', target: 20 },
        { duration: '40s', target: 35 },
      ],
    },
  },

  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.01', abortOnFail: true, delayAbortEval: '10s' }],
    http_req_duration: [{ threshold: 'p(95)<15000', abortOnFail: true, delayAbortEval: '15s' }],
  },
};

export default function () {
  const res = http.get(TARGET_URL, { timeout: '60s' });
  check(res, {
    'status is 200': (res) => res.status === 200,
  });
}