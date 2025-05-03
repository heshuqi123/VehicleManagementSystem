import request from "@/utils/request";

export function list(params){
    return request({
        url:'/driverInfo/list',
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
        url:'/driverInfo/add',
        method:'post',
        data
    })
}

export function del(id){
    return request({
        url:`/driverInfo/delete/${id}`,
        method:'delete'
    })
}

export function update(data){
    return request({
        url:'/driverInfo/update',
        method:'put',
        data
    })
}

export function getEmployeeByDepartment(){
    return request({
        url:'/driverInfo/getDriverInfoByDepartment',
        method:'get'
    })
}