import request from '@/utils/request'

export function chat(params){
    return request({
        url:`/chat?message=${params.message}`,
        method:'get'
    })
 
}