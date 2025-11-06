<template>
	<view>
		<tif-head @back="clickBack" :backShow="true" :title='mchid==1?"忘记密码":"用户注册"' />

		<view class="login">
			<form @submit="handleSubmit">
				<view class="form-group">
					<label for="username">用户名:</label>
					<input v-model="form.username" type="text" id="username" placeholder="请输入用户名" required />
				</view>

				<view class="form-group">
					<label for="phone">电话号码:</label>
					<input v-model="form.phone" type="text" id="phone" placeholder="请输入电话号" required />
				</view>

				<view class="form-group">
					<label for="password">密码:</label>
					<input v-model="form.password" type="password" id="password" placeholder="请输入密码" required />
				</view>

				<view class="form-group">
					<label for="confirmPassword">密码确认:</label>
					<input v-model="form.confirmPassword" type="password" id="confirmPassword" placeholder="请输入密码"
						required />
				</view>

				<button type="submit" class="login-button" :disabled="loading">
					<span v-if="!loading">{{mchid==1?"修改":"注册"}}</span>
					<span v-else>{{mchid==1?"修改中...":"注册中..."}}</span>
				</button>
			</form>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive,
		onMounted
	} from 'vue'
	import {
		onLoad
	} from '@dcloudio/uni-app'
	import {
		useRouter,
		useRoute
	} from 'vue-router'

	const route = useRoute()
	const router = useRouter()
	const form = reactive({
		username: '',
		phone: '',
		subject: '',
		password: '',
		confirmPassword: ''
	})

	const loading = ref(false)
	const mchid = ref(1) //默认忘记密码

	onLoad((options) => {
		if (options.id) {
			mchid.value = options.id
		}
	})

	const clickBack = (msg) => {
		uni.navigateBack({
			delta: 1
		});
	}

	//注册用户，修改密码
	const handleSubmit = async () => {
		loading.value = true
		console.log('登录信息:', form.value)
		
		try {
			// 这里替换为实际的登录API调用
			await new Promise(resolve => setTimeout(resolve, 1000)) // 模拟API延迟

			// 登录成功后跳转
			router.push('/dashboard')
		} catch (error) {
			console.error('登录失败:', error)
			alert('登录失败，请检查用户名和密码')
		} finally {
			loading.value = false
		}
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
		width: 200rpx;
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