import {
	userHttp
} from '@/pages/utils/linkSer.js'

// 用户相关 API
export const userApi = {
	// 获取用户列表
	getUserList: () => userHttp.get('/user'), //user/list

	// 根据ID获取用户
	getUserById: (id) => userHttp.get(`/user/${id}`),

	// 创建用户
	createUser: (userData) => userHttp.post('/user/create', userData),

	// 更新用户
	updateUser: (id, userData) => userHttp.put(`/user/update/${id}`, userData),

	// 删除用户
	deleteUser: (id) => userHttp.delete(`/user/delete/${id}`)
}