import request from "@/utils/request";

export function list(params){
    return request({
        url:'/departmentInfo/list',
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
        url:'/departmentInfo/add',
        method:'post',
        data
    })
}

export function del(id){
    return request({
        url:`/departmentInfo/delete/${id}`,
        method:'delete'
    })
}

export function update(data){
    return request({
        url:'/departmentInfo/update',
        method:'put',
        data
    })
}
