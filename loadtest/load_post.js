import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 10 }, // 0 → 10 foydalanuvchiga ko‘tariladi
    { duration: '1m', target: 10 },  // 1 daqiqa davomida 10 foydalanuvchini ushlab turadi
    { duration: '30s', target: 0 },  // so‘ng asta kamaytiradi
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],           // <1% so‘rov muvaffaqiyatsiz bo‘lishi mumkin
    http_req_duration: ['p(95)<800'],         // 95% so‘rovlar <800ms bo‘lishi kerak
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

  check(res, {
    'status is 200 or 201': (r) => r.status === 200 || r.status === 201,
    'response time < 800ms': (r) => r.timings.duration < 800,
  });

  sleep(1); // Har foydalanuvchi 1 soniya kutadi — realistik yuk
}
