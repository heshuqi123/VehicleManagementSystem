"use strict";
const common_vendor = require("../../common/vendor.js");
const api_apply = require("../../api/apply.js");
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_datetime_picker2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-forms-item/uni-forms-item.js";
const _easycom_uni_datetime_picker = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_forms = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_datetime_picker + _easycom_uni_forms)();
}
const _sfc_main = {
  __name: "apply",
  setup(__props) {
    const applyForm = common_vendor.ref(null);
    const formData = common_vendor.ref({
      userId: "",
      username: "",
      usageTime: "",
      returnTime: "",
      tripReason: ""
    });
    common_vendor.onMounted(() => {
      const username = common_vendor.index.getStorageSync("username");
      const userId = common_vendor.index.getStorageSync("userId");
      if (username) {
        formData.value.username = username;
      }
      if (userId) {
        formData.value.userId = userId;
      }
    });
    const rules = {
      username: {
        rules: [{
          required: true,
          errorMessage: "请输入申请人姓名"
        }]
      },
      usageTime: {
        rules: [{
          required: true,
          errorMessage: "请选择出车时间"
        }]
      },
      returnTime: {
        rules: [{
          required: true,
          errorMessage: "请选择归还时间"
        }, {
          validateFunction: function(rule, value, data, callback) {
            if (value && data.usageTime && value <= data.usageTime) {
              callback("归还时间必须大于出车时间");
            }
            return true;
          }
        }]
      },
      tripReason: {
        rules: [{
          required: true,
          errorMessage: "请输入申请理由"
        }, {
          minLength: 10,
          errorMessage: "申请理由不能少于10个字"
        }]
      }
    };
    const handleStartTimeChange = () => {
      formData.value.returnTime = "";
    };
    const submitApply = async () => {
      try {
        const valid = await applyForm.value.validate();
        if (!valid)
          return;
        common_vendor.index.showLoading({
          title: "提交中..."
        });
        const postData = {
          usageTime: formData.value.usageTime,
          userId: formData.value.userId,
          tripReason: formData.value.tripReason,
          returnTime: formData.value.returnTime
        };
        const res = await api_apply.createApply(postData);
        common_vendor.index.hideLoading();
        if (res.code === 200) {
          common_vendor.index.showToast({
            title: "提交成功",
            icon: "success"
          });
          setTimeout(() => {
            common_vendor.index.navigateBack();
          }, 1500);
        } else {
          common_vendor.index.showToast({
            title: res.message || "提交失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: error.message || "提交失败",
          icon: "none"
        });
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => formData.value.username = $event),
        b: common_vendor.p({
          disabled: true,
          placeholder: "请输入申请人姓名",
          modelValue: formData.value.username
        }),
        c: common_vendor.p({
          label: "申请人",
          name: "username"
        }),
        d: common_vendor.o(handleStartTimeChange),
        e: common_vendor.o(($event) => formData.value.usageTime = $event),
        f: common_vendor.p({
          type: "datetime",
          ["clear-icon"]: false,
          modelValue: formData.value.usageTime
        }),
        g: common_vendor.p({
          label: "出车时间",
          name: "usageTime"
        }),
        h: common_vendor.o(($event) => formData.value.returnTime = $event),
        i: common_vendor.p({
          type: "datetime",
          ["clear-icon"]: false,
          start: formData.value.usageTime,
          modelValue: formData.value.returnTime
        }),
        j: common_vendor.p({
          label: "归还时间",
          name: "returnTime"
        }),
        k: common_vendor.o(($event) => formData.value.tripReason = $event),
        l: common_vendor.p({
          type: "textarea",
          placeholder: "请输入申请理由",
          maxlength: 200,
          modelValue: formData.value.tripReason
        }),
        m: common_vendor.p({
          label: "申请理由",
          name: "tripReason"
        }),
        n: common_vendor.sr(applyForm, "36d9bb16-0", {
          "k": "applyForm"
        }),
        o: common_vendor.p({
          modelValue: formData.value,
          rules
        }),
        p: common_vendor.o(submitApply)
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/apply/apply.js.map
