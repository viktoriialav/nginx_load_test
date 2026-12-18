import http from 'k6/http';
import { check } from 'k6';
import { Trend } from 'k6/metrics';
import { BASE_URL } from '../common/const.js'

const FILE_NAME = '10kb.bin';
const TARGET_URL = `${BASE_URL}/small/${FILE_NAME}`;

const totalDownloadTime = new Trend('file_total_duration', true);
const transferOnlyTime = new Trend('file_receiving_time', true);

export const options = {
  vus: 1,
  duration: '5m'
};

export default function () {

  const res = http.get(TARGET_URL);

  check(res, {
    'status is 200': (res) => res.status === 200,
  });

  totalDownloadTime.add(res.timings.duration);
  transferOnlyTime.add(res.timings.receiving);
}