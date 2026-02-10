<script setup>
import { useRummyStore } from "@/stores/rummyStore";
const rummyStore = useRummyStore();

const processButton = (ginOrKnock, quitterName) => {
	rummyStore.updateCurrentHandScore(ginOrKnock, quitterName);
	rummyStore.setCurrentView("EnterScore");
};
</script>

<template>
	<v-container class="play-game-container">
		<div class="player-score-container">
			<!-- Player 1 -->
			<div class="player-button-container">
				<div class="player-name-display">{{ rummyStore.player1.name }}</div>
				<div class="game-status-button-container">
					<v-btn
						color="primary"
						size="x-large"
						class="gin-knock-button"
						@click="processButton('gin', rummyStore.player1.name)"
					>
						Gin
					</v-btn>
					<v-btn
						color="primary"
						size="x-large"
						class="gin-knock-button"
						@click="processButton('knock', rummyStore.player1.name)"
					>
						Knock
					</v-btn>
				</div>
			</div>

			<!-- Player 2 -->
			<div class="player-button-container">
				<div class="player-name-display">{{ rummyStore.player2.name }}</div>
				<div class="game-status-button-container">
					<v-btn
						color="primary"
						size="x-large"
						class="gin-knock-button"
						@click="processButton('gin', rummyStore.player2.name)"
					>
						Gin
					</v-btn>
					<v-btn
						color="primary"
						size="x-large"
						class="gin-knock-button"
						@click="processButton('knock', rummyStore.player2.name)"
					>
						Knock
					</v-btn>
				</div>
			</div>
		</div>
	</v-container>
</template>

<style scoped>
.play-game-container {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
	margin-top: 5vh;
}

.player-score-container {
	display: flex;
	justify-content: space-around;
	align-items: center;
	flex-direction: row;
	width: 100%;
}

.player-button-container {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
}

.game-status-button-container {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
	gap: 10px;
}

.gin-knock-button {
	width: 40vw !important;
	max-width: 300px !important;
	height: 100px !important;
	font-size: 24pt !important;
	font-weight: bold !important;
}

.player-name-display {
	font-size: 36pt;
	color: orange;
	font-weight: bold;
	margin-bottom: 20px;
}
</style>
