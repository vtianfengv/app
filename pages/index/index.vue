<template>
	<view class="bk">
		<image class="logo" src="/static/logo.png" />
		<view class="tim">
			<checkbox class="chk" checked="{{chk}}">不显示</checkbox>
			将在 {{countTo}}秒 后自动跳转...
		</view>
		<view class="text-area">
			<text class="title">{{title}}</text>

		</view>
	</view>
</template>

<script setup>
	import {
		onMounted,
		ref
	} from 'vue';
	import {
		useRouter
	} from 'vue-router'

	const router = useRouter()
	let timer = null
	const chk = ref(false)
	const title = ref("欢迎您")
	const countTo = ref(10)

	//倒计时提示
	onMounted(() => {
		timer = setInterval(() => {
			if (chk)
				countTo.value = 1
			countTo.value--
			if (countTo.value <= 0) {
				clearInterval(timer)
				router.push('../login/login')
				window.close()
			}
		}, 1000)
	})
</script>

<style scoped>
	.bk {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 450rpx;
		width: 100%;
		margin-bottom: 50rpx;
	}

	.text-area {
		width: 100%;
		height: 200rpx;
		display: flex;
		justify-content: center;
	}

	.tim {
		position: absolute;
		top: 25rpx;
		right: 10rpx;
	}

	.chk {
		transform: scale(0.8);
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>