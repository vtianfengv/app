<template>
	<view class="bk">
		<image class="ctrBase back" src="/static/tw1.png" @click="clickBack" v-if="backShow"/>
		<text class="txt">{{title}}</text>
		<image class="ctrBase search" src="/static/s1.png" @click="clickSearch" v-if="searchShow"/>
	</view>
</template>

<script setup>
	import { ref } from 'vue';

	//定义变量
	const props=defineProps({
		backShow:{
			type:Boolean,
			default:false,
			required: false
		},
		title:String,
		searchShow:{
			type:Boolean,
			default:false,
			required: false
		}
	})
	
	//定义函数
	const emit=defineEmits(['back','search'])
	
	const clickBack=()=>{
		emit('back','1')
	}
	const clickSearch=()=>{
		emit('search','2')
	}
	
</script>

<style>
	.bk{
		height: 40px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #464646;
	}
	
	.ctrBase{	
		padding: 1px 1px;
		color: white;
		border: none;
		/* border-radius: 4px; */
		cursor: pointer;
		transition: 50rpx 0.1s;
		outline: none;
	}
	
	.back {
		position: absolute;
		left: 10rpx;
		height: 35rpx;
		width: 18rpx;
	}
	
	.txt{
		position: absolute;
		color: white;
	}
	
	.search {
		position: absolute;
		right: 20rpx;
		height: 45rpx;
		width: 45rpx;
	}
	
	/* 按钮按下状态 */
	.search:active, 
	.back:active
	/* .search.pressed */ 
	{
	  transform: translateY(2px);
	  box-shadow: 0 1px 2px rgba(0,0,0,0.2);
	  /* background-color: #3e8e41; */
	}
	
</style>
