import http from 'k6/http';
import { check } from 'k6';
import { randomString, randomIntBetween } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';

export let options = {
  vus: 2, 
  duration: '20s',
};

export default function () {
  const randomRegionName = randomString(5);
  const randomOrder = randomIntBetween(1, 10);

  const post = JSON.stringify({
    name: randomRegionName,
    order: randomOrder,
  });

  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb2xsZWN0aW9uSWQiOiJwYmNfMzE0MjYzNTgyMyIsImV4cCI6MTc2MDc4NTM0MiwiaWQiOiIwNTU5NWo3dTE1MHpxNTEiLCJyZWZyZXNoYWJsZSI6dHJ1ZSwidHlwZSI6ImF1dGgifQ.PHgdmw2dXZr8G8NOkm1XMt5QcGNHAcS9O_8F3NeemVI'; 

  
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  const res = http.post(
    'http://127.0.0.1:8090/api/collections/regions/records',
    post,
    { headers }
  );

  check(res, {
    'status is between 200 and 300': (r) => r.status >= 200 && r.status < 300,
    'response time < 800ms': (r) => r.timings.duration < 800,
  });
}
