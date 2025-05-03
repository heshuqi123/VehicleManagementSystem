import request from "@/utils/request";

export function getDataList(){
    return request({
        url:'/dataInfo/getDataInfo',
        method:'get'
    })
}