"use strict";
const utils_request = require("../utils/request.js");
function createApply(data) {
  return utils_request.request({
    url: "/tripInfo/add",
    method: "post",
    data
  });
}
exports.createApply = createApply;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/apply.js.map
