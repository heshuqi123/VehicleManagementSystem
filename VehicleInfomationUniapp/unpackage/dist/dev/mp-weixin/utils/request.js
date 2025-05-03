"use strict";
const common_vendor = require("../common/vendor.js");
const baseURL = "http://localhost:8080";
function request(options = {}) {
  return new Promise((resolve, reject) => {
    const token = common_vendor.index.getStorageSync("token");
    common_vendor.index.__f__("log", "at utils/request.js:9", "请求配置:", {
      url: baseURL + options.url,
      method: options.method,
      data: options.data,
      header: {
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : ""
      }
    });
    common_vendor.index.request({
      url: baseURL + options.url,
      method: options.method || "GET",
      data: options.data,
      header: {
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : ""
      },
      success: (res) => {
        common_vendor.index.__f__("log", "at utils/request.js:29", "响应数据:", {
          statusCode: res.statusCode,
          data: res.data,
          header: res.header
        });
        if (res.statusCode === 401) {
          common_vendor.index.removeStorageSync("token");
          common_vendor.index.redirectTo({
            url: "/pages/login/login"
          });
          reject(new Error("未登录或登录已过期"));
        } else if (res.statusCode === 400) {
          reject(new Error(res.data.message || "请求参数错误"));
        } else {
          resolve(res.data);
        }
      },
      fail: (err) => {
        common_vendor.index.__f__("error", "at utils/request.js:51", "请求失败:", err);
        common_vendor.index.showToast({
          title: "网络请求失败",
          icon: "none"
        });
        reject(err);
      }
    });
  });
}
exports.request = request;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/request.js.map
