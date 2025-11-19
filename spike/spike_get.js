import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5s', target: 10 },    // 🟢 Normal small load
    { duration: '5s', target: 1000 },  // 🚀 Sudden spike to 1000 users
    { duration: '10s', target: 1000 }, // ⏸ Hold high load briefly
    { duration: '10s', target: 10 },   // 🧩 Drop back down
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'], // 95% of requests under 1s
    http_req_failed: ['rate<0.05'],    // <5% failure allowed
  },
};

const BASE_URL = 'http://127.0.0.1:8090';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb2xsZWN0aW9uSWQiOiJwYmNfMzE0MjYzNTgyMyIsImV4cCI6MTc2MDY3OTE0NCwiaWQiOiIwNTU5NWo3dTE1MHpxNTEiLCJyZWZyZXNoYWJsZSI6dHJ1ZSwidHlwZSI6ImF1dGgifQ.7k0SIGwy6PqNCZmgn4MCamgb65wT1GrztvciSB1LrUE';

const HEADERS = {
  'Authorization': `Bearer ${TOKEN}`,
  'Content-Type': 'application/json',
};

export default function () {
  const res = http.get(`${BASE_URL}/api/collections/regions/records`, { headers: HEADERS });

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 1000ms': (r) => r.timings.duration < 1000,
  });

  sleep(1);
}
