import { defineStore } from 'pinia'
//import wsService from '@/utils/ws.js'
import wsService from '../utils/ws.js'

export const useWsStore = defineStore('ws', {
  state: () => ({
    isConnected: false,
    messages: [] // 接收的消息列表
  }),
  actions: {
    // 初始化连接
    async initConnect(token) {
      try {
        await wsService.connect(token)
        this.isConnected = true
        // 订阅公共主题
        this.subscribePublicTopic()
      } catch (error) {
        this.isConnected = false
      }
    },

    // 订阅公共主题 /topic/public
    subscribePublicTopic() {
      wsService.subscribe('/topic/public', (msg) => {
        this.messages.push(msg) // 保存消息
      })
    },

    // 发送消息到 /app/send（后端会转发到 /topic/public）
    sendMessage(message) {
      wsService.send('/app/send', message)
    },

    // 断开连接
    disconnect() {
      wsService.disconnect()
      this.isConnected = false
      this.messages = []
    }
  }
})