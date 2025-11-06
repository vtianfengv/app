<template>
	<view>
		<tif-head @back="clickBack" @search="clickSearch" title="登录" />

		<view class="login">
			<div>
				<view class="form-group">
					<label for="username">用户名</label>
					<input v-model="form.username" type="text" placeholder="请输入用户名" required />
				</view>

				<view class="form-group">
					<label for="password">密码</label>
					<input v-model="form.password" type="password" placeholder="请输入密码" required />
				</view>

				<view class="form-options">
					<label class="remember-me">
						<checkbox class="chk" checked="{{form.remember}}">记住登录</checkbox>
					</label>
					<view class="forgot-password" @click="goTo(1)">忘记密码</view>
				</view>

				<button type="submit" class="login-button" :disabled="loading" @click="btnClick1">
					<span v-if="!loading">登录</span>
					<span v-else>登录中...</span>
				</button>

				<view class="login-footer">没有账号?
					<view class="register-link" @click="goTo(2)">立即注册</view>
				</view>
			</div>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive
	} from 'vue'
	import {
		useRouter
	} from 'vue-router'

	import {
		userApi
	} from '../utils/userApi'

	const router = useRouter()
	const form = reactive({
		username: '',
		password: '',
		remember: true
	})

	const loading = ref(false)

	const clickBack = (msg) => {
		console.log('点击了返回' + msg)
	}
	const clickSearch = (msg) => {
		console.log('点击了返回' + msg)
	};

	let wbSock = null;
	const url = "ws://127.0.0.1:8080/manage/tif";
	const isConn = ref(false);

	function btnClick1() {
		login();
		
		if (wbSock == null) {
			//if (typeof WebSocket == "undefined" || "WebSocket" in window)
			if (typeof WebSocket == "undefined") {
				alert("系统不支持!")
				return;
			} else
				wbSock = new WebSocket(url);
		}

		wbSock.onopen = () => {
			isConn.value = true;
			// 连接成功后发送数据
			console.log("发送");

			const snds = {
				name: "tif",
				pass: "123456"
			};
			wbSock.send(JSON.stringify(snds));
		};

		wbSock.onclose = () => {
			isConn.value = false;
			console.log("关闭了");
		};

		//接收服务器返回数据
		wbSock.onmessage = event => {
			console.log("返回：", event.data);
		};

		wbSock.onerror = err => {
			isConn.value = false;
			console.log("异常：", err);
		};
	}



	const btnClick = async () => {
		loading.value = true
		try {
			const response = await userApi.getUserList()
			console.log("结果：" + response.code)
			if (response.code === 200) {
				this.userList = response.data
				this.responseData = response
				this.showMessage('获取用户列表成功')
			} else {
				this.showMessage(response.data, 'error')
			}
		} catch (error) {
			console.error('获取用户列表失败:', error)
			this.showMessage('获取用户列表失败: ' + error.data, 'error')
		} finally {
			loading.value = false
		}
	}

	const goTo = (id) => {
		uni.navigateTo({
			url: `/pages/regedit_forget/regedit_forget?id=${id}`
		});
	}

	const login = () => {
		uni.switchTab({
			url: '/pages/home/wait'
		})
	}
</script>

<style scoped>
	.login {
		margin-top: 1.2rem;
		margin-bottom: 0.8rem;
	}

	.form-group {
		margin-bottom: 15px;
		margin-left: 5px;
		display: flex;
		align-items: center;
	}

	.form-group label {
		color: #555;
		width: 150rpx;
	}

	.form-group input {
		width: 100%;
		margin-right: 10px;
		padding: 15rpx;
		border: 1px solid #ddd;
		border-radius: 5px;
		font-size: 1rem;
		transition: border 0.3s;
	}

	.form-group input:focus {
		border-color: #f6d365;
		outline: none;
		box-shadow: 0 0 0 2px rgba(246, 211, 101, 0.2);
	}

	.form-options {
		display: flex;
		justify-content: center;
		align-items: center;

		margin-top: 0.8rem;
		margin-bottom: 0.8rem;
		font-size: 0.9rem;
		width: 100%;
	}

	.remember-me {
		cursor: pointer;
		margin-right: 200rpx;
	}

	.chk {
		transform: scale(0.8);
		font-size: 16px;
	}

	.forgot-password {
		color: #666;
		text-decoration: none;
	}

	.forgot-password:hover {
		color: #f6d365;
		text-decoration: underline;
	}

	.login-button {
		width: 100%;
		background-color: #35c26d;
		color: white;
		border-radius: 5px;
		font-size: 1rem;
		cursor: pointer;
		transition: all 0.3s;
	}

	.login-button:active {
		transform: translateY(2px);
		box-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
	}

	.login-button:disabled {
		background: #ccc;
		cursor: not-allowed;
		transform: none;
		box-shadow: none;
	}

	.login-footer {
		margin-top: 1.0rem;
		text-align: center;
		font-size: 0.9rem;
		color: #666;
	}

	.register-link {
		color: #f6d365;
		text-decoration: none;
		font-weight: 500;
	}

	.register-link:hover {
		text-decoration: underline;
	}
</style>