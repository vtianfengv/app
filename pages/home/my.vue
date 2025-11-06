<template>
	<view>
		<button @click="toPage">点击信息</button>
		<button @click="sendInfo">发送信息</button>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue'; 

	const info = ref("提示");
	let wbSock = null;
	const url = "ws://127.0.0.1:8088/manage/tif";
	const isConn = ref(false);

	function toPage() {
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

	function sendInfo() {
		if (!isConn.value) {
			alert("连接已断开!")
			return
		}
		wbSock.send("app send：app");
	}
</script>

<style>

</style>