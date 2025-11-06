// 请求基地址 - 根据实际环境切换
const baseURL = {
	development: 'http://localhost:8080', // 开发环境
	production: 'https://your-domain.com' // 生产环境
}

// 当前环境
const currentEnv = 'development'

// 创建请求实例
const userRequest = (options = {}) => {
	// 返回 Promise 对象
	return new Promise((resolve, reject) => {
		uni.request({
			url: baseURL[currentEnv] + options.url,
			method: options.method || 'GET',
			data: options.data || {},
			header: {
				'Content-Type': 'application/json',
				...options.header
			},
			success: (res) => {
				// 请求成功
				if (res.statusCode === 200) {
					resolve(res.data)
				} else {
					reject(new Error(`网络错误: ${res.statusCode}`))
				}
			},
			fail: (err) => {
				// 网络连接失败
				reject(new Error('网络连接失败，请检查网络设置'))
			}
		})
	})
}

// 导出常用的请求方法
export const userHttp = {
	get: (url, data = {}) => userRequest({
		url,
		method: 'GET',
		data
	}),
	post: (url, data = {}) => userRequest({
		url,
		method: 'POST',
		data
	}),
	put: (url, data = {}) => userRequest({
		url,
		method: 'PUT',
		data
	}),
	delete: (url, data = {}) => userRequest({
		url,
		method: 'DELETE',
		data
	})
}

export default userRequest