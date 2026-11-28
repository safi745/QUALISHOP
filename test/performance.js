import http from 'k6/http';
import { check, sleep } from 'k6';

const apiUrl = __ENV.API_URL || 'http://localhost:3000/api/products';

export const options = {
  vus: 3,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const response = http.get(apiUrl);
  check(response, {
    'products API returns HTTP 200': (result) => result.status === 200,
  });
  sleep(1);
}
