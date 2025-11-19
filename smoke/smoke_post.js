import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  iterations: 5,
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<800'],
  },
};

export default function () {
  const url = 'http://127.0.0.1:8090/api/collections/users/records';
  const payload = JSON.stringify({
    name: `User_${Math.random().toString(36).substring(7)}`,
    avatar: '',
    email: `user_${Math.random().toString(36).substring(2, 8)}@gmail.com`,
    password: 'StrongPass123!',
    passwordConfirm: 'StrongPass123!', 
  });

  const headers = { 'Content-Type': 'application/json' };

  const res = http.post(url, payload, { headers });

//   console.log(`Status: ${res.status}`);
//   console.log(`Body: ${res.body}`);

  check(res, {
    'status is 200 or 201': (r) => r.status === 200 || r.status === 201,
    'response time < 800ms': (r) => r.timings.duration < 800,
    'response has id': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body && body.id !== undefined;
      } catch {
        return false;
      }
    },
  });

  sleep(1);
}
