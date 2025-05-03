"use strict";
const utils_request = require("../utils/request.js");
function createCost(data) {
  return utils_request.request({
    url: "/drivingCostInfo/add",
    method: "post",
    data
  });
}
exports.createCost = createCost;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/cost.js.map
