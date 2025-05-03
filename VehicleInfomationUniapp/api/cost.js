import request from '@/utils/request'

// 创建费用记录
export function createCost(data) {
	return request({
		url: '/drivingCostInfo/add',
		method: 'post',
		data
	})
} 

export function  getCostList(userId) {
	return request({
		url: `/drivingCostInfo/getDrivingCostInfoByUserId/${userId}`,
		method: 'get'
	})
}