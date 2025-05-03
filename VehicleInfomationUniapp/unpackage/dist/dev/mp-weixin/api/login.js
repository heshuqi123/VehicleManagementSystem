"use strict";
const utils_request = require("../utils/request.js");
function login(params) {
  return utils_request.request({
    url: `/user/login?username=${params.username}&password=${params.password}`,
    method: "post"
  });
}
exports.login = login;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/login.js.map
