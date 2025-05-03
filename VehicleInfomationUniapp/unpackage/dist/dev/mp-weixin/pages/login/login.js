"use strict";
const common_vendor = require("../../common/vendor.js");
const api_login = require("../../api/login.js");
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-forms-item/uni-forms-item.js";
const _easycom_uni_forms = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_forms)();
}
const _sfc_main = {
  __name: "login",
  setup(__props) {
    const loginForm = common_vendor.ref(null);
    const formData = common_vendor.ref({
      username: "",
      password: ""
    });
    const rules = {
      username: {
        rules: [{
          required: true,
          errorMessage: "请输入用户名"
        }]
      },
      password: {
        rules: [{
          required: true,
          errorMessage: "请输入密码"
        }]
      }
    };
    const handleLogin = async () => {
      try {
        const valid = await loginForm.value.validate();
        if (!valid)
          return;
        common_vendor.index.showLoading({
          title: "登录中..."
        });
        common_vendor.index.__f__("log", "at pages/login/login.vue:62", "发送登录请求的数据：", {
          username: formData.value.username,
          password: formData.value.password
        });
        const res = await api_login.login({
          username: formData.value.username,
          password: formData.value.password
        });
        common_vendor.index.__f__("log", "at pages/login/login.vue:73", "登录响应：", res);
        common_vendor.index.hideLoading();
        if (res.code === 200) {
          common_vendor.index.setStorageSync("token", res.data.token);
          common_vendor.index.setStorageSync("username", res.data.username);
          common_vendor.index.setStorageSync("userId", res.data.userId);
          common_vendor.index.showToast({
            title: "登录成功",
            icon: "success"
          });
          setTimeout(() => {
            common_vendor.index.switchTab({
              url: "/pages/index/index"
            });
          }, 1500);
        } else {
          common_vendor.index.showToast({
            title: res.message || "登录失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "登录失败",
          icon: "none"
        });
        common_vendor.index.__f__("error", "at pages/login/login.vue:106", "登录错误：", error);
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => formData.value.username = $event),
        b: common_vendor.p({
          placeholder: "请输入用户名",
          modelValue: formData.value.username
        }),
        c: common_vendor.p({
          label: "用户名",
          name: "username"
        }),
        d: common_vendor.o(($event) => formData.value.password = $event),
        e: common_vendor.p({
          type: "password",
          placeholder: "请输入密码",
          modelValue: formData.value.password
        }),
        f: common_vendor.p({
          label: "密码",
          name: "password"
        }),
        g: common_vendor.o(handleLogin),
        h: common_vendor.sr(loginForm, "14dd072b-0", {
          "k": "loginForm"
        }),
        i: common_vendor.p({
          rules,
          modelValue: formData.value
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map
