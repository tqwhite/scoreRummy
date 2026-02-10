<script setup>
import EnterScore from './views/EnterScore.vue';
import StartGame from './views/StartGame.vue';
import ShowSummary from './views/ShowSummary.vue';
import PlayGame from './views/PlayGame.vue';

import { useRummyStore } from '@/stores/rummyStore';
import { onMounted } from 'vue';

const rummyStore = useRummyStore();

// Initialize cookie on mount (client-side only)
onMounted(() => {
	rummyStore.initCookie();
});
</script>

<template>
	<main class="scoring-app">
		<StartGame v-if="rummyStore.currentView == 'StartGame'" />
		<EnterScore v-if="rummyStore.currentView == 'EnterScore'" />
		<PlayGame v-if="rummyStore.currentView == 'PlayGame'" />
		<ShowSummary v-if="rummyStore.currentView == 'ShowSummary'" />
	</main>
</template>

<style scoped>
.scoring-app {
	width: 100%;
	min-height: 100vh;
}
</style>
