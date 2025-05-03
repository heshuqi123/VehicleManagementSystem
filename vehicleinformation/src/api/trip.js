import request from "@/utils/request";

export function list(params){
    return request({
        url:'/tripInfo/list',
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
        url:'/tripInfo/add',
        method:'post',
        data
    })
}

export function del(id){
    return request({
        url:`/tripInfo/delete/${id}`,
        method:'delete'
    })
}

export function update(data){
    return request({
        url:'/tripInfo/update',
        method:'put',
        data
    })
}

