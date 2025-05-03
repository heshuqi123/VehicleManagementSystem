import request from '@/utils/request'

// 创建用车申请
export function createApply(data) {
	return request({
		url: '/tripInfo/add',
		method: 'post',
		data
	})
} 