import request from '@/utils/request.js'

export function login(params)  {
  return request({
    url: `/admin/login?loginName=${params.loginName}&password=${params.password}`,
    method: 'post',
    // params:{
    //     loginName:params.loginName,
    //     password:params.password
    // }
  })
}
