"use strict";
const utils_request = require("../utils/request.js");
function getDataList() {
  return utils_request.request({
    url: "/dataInfo/getDataInfo",
    method: "get"
  });
}
function getTripList(params) {
  return utils_request.request({
    url: `/tripInfo/getTripListByUserId?pageSize=${params.pageSize}&pageNum=${params.pageNum}&userId=${params.userId}`,
    method: "get"
  });
}
function getUserInfo(id) {
  return utils_request.request({
    url: `/user/getUserInfoById/${id}`,
    method: "get"
  });
}
exports.getDataList = getDataList;
exports.getTripList = getTripList;
exports.getUserInfo = getUserInfo;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/data.js.map
