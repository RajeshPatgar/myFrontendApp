// export default {
//   core: 'http://localhost:8080/api/v1',
//   document: 'http://localhost:8082/api/v1',
//   payment: 'http://localhost:8083/api/v1',
//   notification: 'http://localhost:8084/api/v1'
// };

// js/config/serviceConfig.js

const svc = {
  core: "http://localhost:8080/api/v1",       // your backend base URL
  document: "http://localhost:8081/api/v1",
  payment: "http://localhost:8082/api/v1",
  notification: "http://localhost:8083/api/v1"
};

// Instead of "export default", use this:
define([], function () {
  return svc;
});
