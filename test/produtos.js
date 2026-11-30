import { sleep } from 'k6';
import http from 'k6/http';

export const options = {
  scenarios: {
    consulta_produtos: {
      executor: 'ramping-vus',
      startVUs: 7,
      stages: [
        { duration: '1m30s', target: 92 },
        { duration: '1m', target: 92 },
        { duration: '1m', target: 0 },
      ],
      gracefulRampDown: '0s',
      gracefulStop: '0s',
    },
  },
  thresholds: {
    http_req_duration: ['p(90)<6800'],
    http_req_failed: ['rate<0.25'],
  },
};

const statusEsperado = http.expectedStatuses(200);

export default function () {
  http.get('http://127.0.0.1:3000/produtos', { responseCallback: statusEsperado });
  sleep(1);
}
