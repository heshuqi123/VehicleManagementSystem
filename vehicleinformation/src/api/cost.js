import request from "@/utils/request";

export function list(params){
    return request({
        url:'/drivingCostInfo/list',
        method:'get',
        params:{
            pageNum:params.pageNum,
            pageSize:params.pageSize,
            search:params.search
        }
    })
}

export function add(data){
    return request({
        url:'/drivingCostInfo/add',
        method:'post',
        data
    })
}

export function del(id){
    return request({
        url:`/drivingCostInfo/delete/${id}`,
        method:'delete'
    })
}

export function update(data){
    return request({
        url:'/drivingCostInfo/update',
        method:'put',
        data
    })
}
