import Stomp from 'stompjs'
import SockJS from 'sockjs-client'

class WebSocketService {
	constructor() {
		this.stompClient = null // STOMP客户端实例
		this.baseUrl = 'http://localhost:8080' // 后端地址
		this.isConnected = false // 连接状态
		this.reconnectDelay = 1000 // 重连间隔（毫秒）
	}

	// 建立连接
	connect(token, username) {
		return new Promise((resolve, reject) => {
			// 关闭已有连接
			if (this.stompClient)
				this.disconnect()

			// 创建SockJS连接（兼容WebSocket）
			const socket = new SockJS(`${this.baseUrl}/ws`)
			this.stompClient = Stomp.over(socket)

			// 连接配置
			this.stompClient.connect({
					'Authorization': token,
					'Username': username
				}, // 携带身份信息（供后端验证）
				(frame) => { // 连接成功回调
					console.log('WebSocket连接成功:', frame)
					this.isConnected = true
					resolve()
				},
				(error) => { // 连接失败/断开回调
					console.error('WebSocket连接失败:', error)
					this.isConnected = false
					reject(error)
					// 自动重连
					setTimeout(() => this.connect(token, username), this.reconnectDelay)
				}
			)
		})
	}

	// 断开连接
	disconnect() {
		if (this.stompClient) {
			this.stompClient.disconnect()
			this.stompClient = null
			this.isConnected = false
			console.log('WebSocket已断开')
		}
	}

	// 订阅广播消息（所有用户可见）
	subscribeBroadcast(callback) {
		if (!this.isConnected)
			return

		return this.stompClient.subscribe('/topic/public', (msg) => {
			const message = JSON.parse(msg.body)
			callback(message) // 回调处理消息
		})
	}

	// 订阅点对点消息（仅自己可见）
	subscribePrivate(callback) {
		if (!this.isConnected)
			return

		return this.stompClient.subscribe('/user/queue/private', (msg) => {
			const message = JSON.parse(msg.body)
			callback(message)
		})
	}

	// 发送广播消息
	sendBroadcast(content, fromUser) {
		if (!this.isConnected)
			return

		this.stompClient.send('/app/broadcast', {}, JSON.stringify({
			fromUser,
			content
		}))
	}

	// 发送点对点消息
	sendP2P(content, fromUser, toUser) {
		if (!this.isConnected)
			return
		this.stompClient.send('/app/p2p', {}, JSON.stringify({
			fromUser,
			toUser,
			content
		}))
	}
}

// 单例模式导出
export default new WebSocketService()