<script setup>
import { useRummyStore } from '@/stores/rummyStore';

const rummyStore = useRummyStore();

// Dev banner logic
let showDevBanner = '';
if (import.meta.client) {
	if (window.location.href.match(/local/) && !window.location.href.match(/prodBuild/i)) {
		showDevBanner = "Dev Server";
	}
	if (window.location.href.match(/local/) && window.location.href.match(/prodBuild/i)) {
		showDevBanner = "Dev Prod Build";
	}
}
</script>

<template>
	<header class="navbar">
		<span class="title">Gin Rummy Rocks!</span>

		<div v-if="showDevBanner" class="dev-banner">
			<b>{{ showDevBanner }}</b>
		</div>

		<div>
			<NuxtLink to="/about">About ScoreRummy.com</NuxtLink>
		</div>
	</header>
</template>

<style scoped>
.navbar {
	font-size: 20px;
	padding-bottom: 10px;
	border-bottom: 2pt solid #999;
	margin: 10px 0px;
	display: flex;
	justify-content: space-around;
	align-items: center;
	flex-direction: row;
}

.title {
	font-weight: bold;
}

.dev-banner {
	padding: 3px;
	text-align: center;
	background: rgba(60, 60, 60, 0.25);
	color: white;
}
</style>
