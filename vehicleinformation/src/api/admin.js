import request from "@/utils/request"

export function list(params){
    return request({
        url:'/admin/list',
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
        url:'/admin/register',
        method:'post',
        data
    })
}

export function del(id){
    return request({
        url:`/admin/delete/${id}`,
        method:'delete'
    })
}

export function update(data){
    return request({
        url:'/admin/update',
        method:'put',
        data
    })
}