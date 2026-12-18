import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL, FILE_KEY, MODE_KEY, PROFILE} from '../common/const.js';


function buildScenario(profile, mode) {
  if (mode === 'rps') {
    return {
      find_max_rps: {
        executor: 'ramping-arrival-rate',
        ...profile.rps,
      },
    };
  }
  if (mode === 'vus') {
    return {
      find_max_vus: {
        executor: 'ramping-vus',
        ...profile.vus,
      },
    };
  }
  return {
    stability_test: {
      executor: 'constant-arrival-rate',
      ...profile.soak,
      duration: __ENV.DURATION || profile.soak.duration,
    },
  };
}

const isSoak = MODE_KEY === 'soak';

export const options = {
  discardResponseBodies: true,

  tags: {
    testid: `${FILE_KEY}_${MODE_KEY}`,
    file_size: FILE_KEY,
    test_mode: MODE_KEY,
  },

  scenarios: buildScenario(PROFILE, MODE_KEY),

  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: [`p(95)<${PROFILE.p95LimitMs}`],
  },

  //  thresholds: {
  //   http_req_failed: [
  //     isSoak
  //       ? { threshold: 'rate<0.01', abortOnFail: false }
  //       : { threshold: 'rate<0.01', abortOnFail: true, delayAbortEval: PROFILE.abortDelay },
  //   ],
  //   http_req_duration: [
  //     isSoak
  //       ? { threshold: `p(95)<${PROFILE.p95LimitMs}`, abortOnFail: false }
  //       : { threshold: `p(95)<${PROFILE.p95LimitMs}`, abortOnFail: true, delayAbortEval: PROFILE.abortDelay },
  //   ],
  // },
};

const TARGET_URL = `${BASE_URL}${PROFILE.path}`;
const REQUEST_PARAMS = FILE_KEY === '1gb' ? { timeout: '120s' } : { timeout: '60s' };

export default function () {
  const res = http.get(TARGET_URL, REQUEST_PARAMS);
  check(res, {
    'Status is 200': (r) => r.status === 200,
  });
}