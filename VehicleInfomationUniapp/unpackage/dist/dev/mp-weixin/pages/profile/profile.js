"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const api_data = require("../../api/data.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "profile",
  setup(__props, { expose: __expose }) {
    const username = common_vendor.ref("");
    const gender = common_vendor.ref("");
    const userId = common_vendor.index.getStorageSync("userId");
    common_vendor.onMounted(() => {
      const storedUsername = common_vendor.index.getStorageSync("username");
      if (storedUsername) {
        username.value = storedUsername;
      }
      getUser();
    });
    const getUser = async () => {
      const res = await api_data.getUserInfo(userId);
      if (res.code === 200) {
        gender.value = res.data.sex;
      }
    };
    const navigateTo = (url) => {
      common_vendor.index.navigateTo({ url });
    };
    const handleLogout = () => {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要退出登录吗？",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.removeStorageSync("token");
            common_vendor.index.removeStorageSync("username");
            common_vendor.index.removeStorageSync("userId");
            common_vendor.index.reLaunch({
              url: "/pages/login/login"
            });
          }
        }
      });
    };
    const onPullDownRefresh = async () => {
      try {
        await getUser();
        common_vendor.index.showToast({
          title: "刷新成功",
          icon: "success"
        });
      } catch (error) {
        common_vendor.index.showToast({
          title: "刷新失败",
          icon: "none"
        });
      } finally {
        common_vendor.index.stopPullDownRefresh();
      }
    };
    __expose({
      onPullDownRefresh
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: gender.value == 1
      }, gender.value == 1 ? {
        b: common_assets._imports_0
      } : {
        c: common_assets._imports_1
      }, {
        d: common_vendor.t(username.value || "未登录"),
        e: common_vendor.p({
          type: "flag",
          size: "20",
          color: "#007AFF"
        }),
        f: common_vendor.p({
          type: "right",
          size: "16",
          color: "#999"
        }),
        g: common_vendor.o(($event) => navigateTo("/pages/my-apply/my-apply")),
        h: common_vendor.p({
          type: "wallet",
          size: "20",
          color: "#007AFF"
        }),
        i: common_vendor.p({
          type: "right",
          size: "16",
          color: "#999"
        }),
        j: common_vendor.o(($event) => navigateTo("/pages/my-cost/my-cost")),
        k: common_vendor.p({
          type: "locked",
          size: "20",
          color: "#007AFF"
        }),
        l: common_vendor.p({
          type: "right",
          size: "16",
          color: "#999"
        }),
        m: common_vendor.o(($event) => navigateTo("/pages/change-password/change-password")),
        n: common_vendor.o(handleLogout)
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map
