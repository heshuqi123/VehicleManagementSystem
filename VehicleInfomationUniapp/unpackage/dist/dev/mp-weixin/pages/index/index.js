"use strict";
const common_vendor = require("../../common/vendor.js");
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
  __name: "index",
  setup(__props, { expose: __expose }) {
    const vehicleCount = common_vendor.ref(0);
    const useCount = common_vendor.ref(0);
    const getVehicleList = common_vendor.ref([]);
    const applyList = common_vendor.ref([]);
    const userId = common_vendor.index.getStorageSync("userId");
    const getVehicleName = (vehicleId) => {
      const vehicle = getVehicleList.value.find((v) => v.vehicleId === vehicleId);
      return vehicle ? vehicle.licensePlate : "-";
    };
    const getData = async () => {
      try {
        const res = await api_data.getDataList();
        if (res.code === 200) {
          vehicleCount.value = res.data.vehicleAllCount;
          useCount.value = res.data.useCount;
          getVehicleList.value = res.data.vehicleInfoList;
        } else {
          throw new Error(res.message || "获取数据失败");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:77", "获取数据失败：", error);
        common_vendor.index.showToast({
          title: error.message || "获取数据失败",
          icon: "none"
        });
        throw error;
      }
    };
    const getApplyList = async () => {
      try {
        const res = await api_data.getTripList({
          pageSize: 1,
          pageNum: 5,
          userId
        });
        if (res.code === 200) {
          applyList.value = res.data.records;
        } else {
          throw new Error(res.message || "获取申请列表失败");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:100", "获取申请列表失败：", error);
        common_vendor.index.showToast({
          title: error.message || "获取申请列表失败",
          icon: "none"
        });
        throw error;
      }
    };
    const onPullDownRefresh = async () => {
      try {
        const results = await Promise.allSettled([getData(), getApplyList()]);
        const allSuccess = results.every((result) => result.status === "fulfilled");
        if (allSuccess) {
          common_vendor.index.showToast({
            title: "刷新成功",
            icon: "success"
          });
        } else {
          common_vendor.index.showToast({
            title: "部分数据刷新失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:130", "刷新失败：", error);
        common_vendor.index.showToast({
          title: "刷新失败",
          icon: "none"
        });
      } finally {
        setTimeout(() => {
          common_vendor.index.stopPullDownRefresh();
        }, 300);
      }
    };
    const navigateTo = (url) => {
      common_vendor.index.navigateTo({ url });
    };
    const viewMore = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my-apply/my-apply"
      });
    };
    common_vendor.onMounted(async () => {
      try {
        await Promise.all([getData(), getApplyList()]);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:160", "初始化数据失败：", error);
      }
    });
    __expose({
      onPullDownRefresh
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(vehicleCount.value),
        b: common_vendor.t(useCount.value),
        c: common_vendor.t(vehicleCount.value - useCount.value),
        d: common_vendor.p({
          type: "plusempty",
          size: "20",
          color: "#fff"
        }),
        e: common_vendor.o(($event) => navigateTo("/pages/apply/apply")),
        f: common_vendor.p({
          type: "compose",
          size: "20",
          color: "#fff"
        }),
        g: common_vendor.o(($event) => navigateTo("/pages/cost/cost")),
        h: common_vendor.o(viewMore),
        i: common_vendor.f(applyList.value, (item, index, i0) => {
          return {
            a: common_vendor.t(getVehicleName(item.vehicleId)),
            b: common_vendor.t(item.usageTime),
            c: common_vendor.t(item.checkStatus == 0 ? "待审批" : "已审批"),
            d: common_vendor.n(item.checkStatus == 0 ? "pending" : "approved"),
            e: index
          };
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
