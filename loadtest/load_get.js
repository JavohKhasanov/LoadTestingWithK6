import http from 'k6/http';
import { check, sleep } from 'k6';

// ⚙️ Test Configuration
export const options = {
  stages: [
    { duration: '30s', target: 10 }, // 0 → 10 foydalanuvchiga ko‘tariladi
    { duration: '1m', target: 10 },  // 1 daqiqa davomida 10 foydalanuvchini ushlab turadi
    { duration: '30s', target: 0 },  // so‘ng asta kamaytiradi
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],       // <1% xatolik ruxsat etiladi
    http_req_duration: ['p(95)<500'],     // 95% so‘rovlar <500ms bo‘lishi kerak
  },
};

// 🌐 API ma'lumotlari
const BASE_URL = 'http://127.0.0.1:8090';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb2xsZWN0aW9uSWQiOiJwYmNfMzE0MjYzNTgyMyIsImV4cCI6MTc2MDY3OTE0NCwiaWQiOiIwNTU5NWo3dTE1MHpxNTEiLCJyZWZyZXNoYWJsZSI6dHJ1ZSwidHlwZSI6ImF1dGgifQ.7k0SIGwy6PqNCZmgn4MCamgb65wT1GrztvciSB1LrUE';

const HEADERS = {
  'Authorization': `Bearer ${TOKEN}`,
  'Content-Type': 'application/json',
};

export default function () {
  const res = http.get(`${BASE_URL}/api/collections/regions/records`, { headers: HEADERS });

  check(res, {
    'Status is 200': (r) => r.status === 200,
    'Response time < 500ms': (r) => r.timings.duration < 500,
    'Response has items': (r) => {
      try {
        const body = JSON.parse(r.body);
        return Array.isArray(body.items) && body.items.length >= 0;
      } catch {
        return false;
      }
    },
  });

  sleep(1); // har bir foydalanuvchi 1 soniya kutadi — real trafikni simulyatsiya qiladi
}
