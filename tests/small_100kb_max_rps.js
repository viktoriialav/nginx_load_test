import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from '../common/const.js'

const FILE_NAME = '100kb.bin';
const TARGET_URL = `${BASE_URL}/small/${FILE_NAME}`;

export const options = {
  discardResponseBodies: true,

  scenarios: {
    find_max_rps: {
      executor: 'ramping-arrival-rate',
      startRate: 500,
      timeUnit: '1s',
      preAllocatedVUs: 200,
      maxVUs: 5000,

      stages: [
        { duration: '30s', target: 1000 },
        { duration: '30s', target: 2000 },
        { duration: '30s', target: 3000 },
        { duration: '30s', target: 3500 },
        { duration: '30s', target: 4000 },
        { duration: '30s', target: 5000 },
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
    'Status is 200': (res) => res.status === 200,
  });
}