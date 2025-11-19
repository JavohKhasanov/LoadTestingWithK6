import http, { url } from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    stages: [
      { duration: '5s', target: 5000 },
      { duration: '30s', target: 5000 }, 
      { duration: '5s', target: 0 }, 
    ],
  };
  export default function () {
    const headers = {
      "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb2xsZWN0aW9uSWQiOiJwYmNfMzE0MjYzNTgyMyIsImV4cCI6MTc2MDY3OTE0NCwiaWQiOiIwNTU5NWo3dTE1MHpxNTEiLCJyZWZyZXNoYWJsZSI6dHJ1ZSwidHlwZSI6ImF1dGgifQ.7k0SIGwy6PqNCZmgn4MCamgb65wT1GrztvciSB1LrUE"
    }

    let res = http.get( 'http://127.0.0.1:8090/api/collections/regions/records', { headers: headers });
check(res, {
      'status is 200 or 201': (r) => r.status === 200 || r.status === 201,
    });
    sleep(1)
  }