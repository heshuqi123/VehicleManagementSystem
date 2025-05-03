"use strict";
const common_vendor = require("../../common/vendor.js");
const api_cost = require("../../api/cost.js");
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_data_select2 = common_vendor.resolveComponent("uni-data-select");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_data_select2 + _easycom_uni_datetime_picker2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-forms-item/uni-forms-item.js";
const _easycom_uni_data_select = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-data-select/uni-data-select.js";
const _easycom_uni_datetime_picker = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_forms = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_data_select + _easycom_uni_datetime_picker + _easycom_uni_forms)();
}
const _sfc_main = {
  __name: "cost",
  setup(__props) {
    const costForm = common_vendor.ref(null);
    const costTypeOptions = [
      { value: 1, text: "加油费" },
      { value: 2, text: "维修费" },
      { value: 3, text: "停车费" },
      { value: 4, text: "其他费用" }
    ];
    const formData = common_vendor.ref({
      userId: "",
      applyName: "",
      licensePlate: "",
      cost: "",
      costType: "",
      applyTime: ""
    });
    common_vendor.onMounted(() => {
      const applyName = common_vendor.index.getStorageSync("username");
      const userId = common_vendor.index.getStorageSync("userId");
      if (applyName) {
        formData.value.applyName = applyName;
      }
      if (userId) {
        formData.value.userId = userId;
      }
      formData.value.applyTime = (/* @__PURE__ */ new Date()).toISOString();
    });
    const rules = {
      licensePlate: {
        rules: [{
          required: true,
          errorMessage: "请输入车牌号"
        }]
      },
      cost: {
        rules: [{
          required: true,
          errorMessage: "请输入花费金额"
        }, {
          validateFunction: (rule, value, data, callback) => {
            if (isNaN(value) || value <= 0) {
              callback("请输入有效的金额");
            }
            return true;
          }
        }]
      },
      costType: {
        rules: [{
          required: true,
          errorMessage: "请选择花费类型"
        }]
      },
      applyTime: {
        rules: [{
          required: true,
          errorMessage: "请选择申请时间"
        }]
      }
    };
    const submitCost = async () => {
      try {
        const valid = await costForm.value.validate();
        if (!valid)
          return;
        common_vendor.index.showLoading({
          title: "提交中..."
        });
        const postData = {
          userId: formData.value.userId,
          applyName: formData.value.applyName,
          licensePlate: formData.value.licensePlate,
          cost: Number(formData.value.cost),
          costType: Number(formData.value.costType),
          applyTime: formData.value.applyTime
        };
        const res = await api_cost.createCost(postData);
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
        a: common_vendor.o(($event) => formData.value.applyName = $event),
        b: common_vendor.p({
          disabled: true,
          placeholder: "请输入申请人姓名",
          modelValue: formData.value.applyName
        }),
        c: common_vendor.p({
          label: "申请人",
          name: "applyName"
        }),
        d: common_vendor.o(($event) => formData.value.licensePlate = $event),
        e: common_vendor.p({
          placeholder: "请输入车牌号",
          modelValue: formData.value.licensePlate
        }),
        f: common_vendor.p({
          label: "车牌号",
          name: "licensePlate"
        }),
        g: common_vendor.o(($event) => formData.value.cost = $event),
        h: common_vendor.p({
          type: "number",
          placeholder: "请输入花费金额",
          modelValue: formData.value.cost
        }),
        i: common_vendor.p({
          label: "花费金额",
          name: "cost"
        }),
        j: common_vendor.o(($event) => formData.value.costType = $event),
        k: common_vendor.p({
          localdata: costTypeOptions,
          placeholder: "请选择花费类型",
          modelValue: formData.value.costType
        }),
        l: common_vendor.p({
          label: "花费类型",
          name: "costType"
        }),
        m: common_vendor.o(($event) => formData.value.applyTime = $event),
        n: common_vendor.p({
          type: "datetime",
          ["clear-icon"]: false,
          modelValue: formData.value.applyTime
        }),
        o: common_vendor.p({
          label: "申请时间",
          name: "applyTime"
        }),
        p: common_vendor.sr(costForm, "27b5ccb7-0", {
          "k": "costForm"
        }),
        q: common_vendor.p({
          modelValue: formData.value,
          rules
        }),
        r: common_vendor.o(submitCost)
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/cost/cost.js.map
