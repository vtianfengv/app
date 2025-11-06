<template>
	<view>
		<custom-tab-bar class="bar" direction="horizontal" :show-icon="true" :selected="selIndex"
			@onTabItemTap="switchTab" />
	</view>
</template>

<script setup>
	import {
		reactive,
		ref
	} from 'vue';

	const selIndex = ref(0)

	function switchTab(e) {
		const path = ('/' + e.pagePath).trim()
		uni.redirectTo({
			url: path
		})

		// uni.navigateTo({
		// 	url: path
		// })
	}
</script>

<style>
	uni-page-body,
	html,
	page,
	body {
		height: 100%;
		width: 100%;
		background-color: aquamarine;
	}

	.bar {
		position: fixed;
		bottom: 0px;
		left: 0px;
		width: 100%;
		background-color: bisque;
	}
</style>