import request from "@/utils/request";

export function list(params){
    return request({
        url:'/vehicleInfo/list',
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
        url:'/vehicleInfo/add',
        method:'post',
        data
    })
}

export function del(id){
    return request({
        url:`/vehicleInfo/delete/${id}`,
        method:'delete'
    })
}

export function update(data){
    return request({
        url:'/vehicleInfo/update',
        method:'put',
        data
    })
}

export function getVehicleByDepartment(){
    return request({
        url:'/vehicleInfo/getVehicleInfoByDepartment',
        method:'get'
    })
}

export function getDriverByVehicle(id){
    return request({
        url:`/vehicleInfo/getDriverByVehicle/${id}`,
        method:'get'
    })
}

export function getNoUseVehicleInfo() {
    return request({
        url: '/vehicleInfo/getNoUseVehicleInfo',
        method: 'get'
    })
}