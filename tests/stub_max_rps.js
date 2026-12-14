import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from '../common/const.js'

const TARGET_URL = `${BASE_URL}/stub`;

export const options = {
  discardResponseBodies: true,

  scenarios: {
    find_max_rps: {
      executor: 'ramping-arrival-rate',
      startRate: 1000,
      timeUnit: '1s',            
      preAllocatedVUs: 500,
      maxVUs: 10000,

      stages: [
        { duration: '30s', target: 5000 },
        { duration: '30s', target: 10000 },
        { duration: '30s', target: 20000 },
        { duration: '30s', target: 35000 },
        { duration: '30s', target: 50000 },
        { duration: '30s', target: 70000 },
      ],
    },
  },

  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.01', abortOnFail: true, delayAbortEval: '10s' }],
    http_req_duration: [{ threshold: 'p(95)<200', abortOnFail: true, delayAbortEval: '10s' }],
  },
};

export default function () {
  const res = http.get(TARGET_URL);
  check(res, {
    'Status is 200': (res) => res.status === 200,
  });
}