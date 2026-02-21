<script setup>
import { computed } from 'vue';
import { useRummyStore } from '@/stores/rummyStore';
import { storeToRefs } from 'pinia';

const rummyStore = useRummyStore();
const { historyScore } = storeToRefs(rummyStore);

const hasHistory = computed(() => {
	return (historyScore.value?.player1 > 0) || (historyScore.value?.player2 > 0);
});

const canStartGame = computed(() => {
	return rummyStore.player1.name.trim() && rummyStore.player2.name.trim();
});

const startGameIfReady = () => {
	if (canStartGame.value) {
		rummyStore.setCurrentView('PlayGame');
	}
};
</script>

<template>
	<v-container class="start-game-container">
		<!-- History notification -->
		<div v-if="hasHistory" class="history-notification">
			<div class="history-message">
				Previous scores found: {{ rummyStore.player1.name }}: {{ historyScore?.player1 || 0 }} / {{ rummyStore.player2.name }}: {{ historyScore?.player2 || 0 }}
			</div>
			<div class="history-buttons">
				<v-btn
					color="error"
					size="small"
					variant="outlined"
					@click="rummyStore.clearHistory()"
				>
					Ignore History
				</v-btn>
				<v-btn
					color="primary"
					size="small"
					variant="outlined"
					@click="rummyStore.keepNamesOnly()"
				>
					Keep Names Only
				</v-btn>
			</div>
		</div>

		<div class="player-score-entry">
			<div class="player-score-container">
				<div class="player-name-display">Player 1 Name</div>
				<v-text-field
					v-model="rummyStore.player1.name"
					variant="outlined"
					hide-details
					class="player-input"
					@keyup.enter="startGameIfReady"
				/>
			</div>
			<div class="player-score-container">
				<div class="player-name-display">Player 2 Name</div>
				<v-text-field
					v-model="rummyStore.player2.name"
					variant="outlined"
					hide-details
					class="player-input"
					@keyup.enter="startGameIfReady"
				/>
			</div>
		</div>

		<v-btn
			color="primary"
			size="x-large"
			block
			class="gigantic-button"
			:disabled="!canStartGame"
			@click="rummyStore.setCurrentView('PlayGame')"
		>
			Start Game
		</v-btn>
	</v-container>
</template>

<style scoped>
.start-game-container {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
	margin-top: 10vh;
}

.history-notification {
	background: rgba(255, 0, 0, 0.1);
	border: 2px solid red;
	border-radius: 8px;
	padding: 15px 20px;
	margin-bottom: 20px;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;
}

.history-message {
	color: red;
	font-weight: bold;
	font-size: 16pt;
	text-align: center;
}

.history-buttons {
	display: flex;
	gap: 10px;
}

.annotation {
	font-size: 12pt;
	margin-bottom: 20px;
}

.player-score-entry {
	display: flex;
	justify-content: space-around;
	align-items: center;
	flex-direction: row;
	width: 100%;
	margin-bottom: 30px;
}

.player-score-container {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
}

.player-name-display {
	font-size: 5vh;
	color: orange;
	font-weight: bold;
	margin-bottom: 10px;
}

.player-input {
	width: 30vw;
	min-width: 200px;
}

.player-input :deep(.v-field__input) {
	height: 12vh;
	min-height: 80px;
	font-size: 5vh;
	text-align: center;
}

.gigantic-button {
	height: 100px !important;
	font-size: 24pt !important;
	font-weight: bold !important;
	max-width: 400px;
	margin-top: 20px;
}
</style>
