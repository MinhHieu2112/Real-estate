import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 10 }, // tăng dần lên 10 users
    { duration: '30s', target: 20 }, // giữ ổn định 20 users
    { duration: '10s', target: 0 },  // giảm về 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% request dưới 500ms
    http_req_failed: ['rate<0.01'],   // lỗi dưới 1%
  },
};

const BASE_URL = 'http://localhost:8080'; // đổi sang URL staging/local của bạn

export default function () {
  // Đổi đường dẫn và query param cho khớp route thực tế của Rentiful
  const res = http.get(`${BASE_URL}/properties?latitude=10.7769&longitude=106.7009&radius=5`);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'has response body': (r) => r.body && r.body.length > 0,
  });

  sleep(1);
}