<script setup>
import { ref, computed } from 'vue';
import ShowScores from '@/components/game/ShowScores.vue';
import showGameDetails from '@/components/game/showGameDetails.vue';
import { useRummyStore } from '@/stores/rummyStore';
import { storeToRefs } from 'pinia';

const rummyStore = useRummyStore();
const keepNamesOnClear = ref(true);

// Use storeToRefs for reactive getter access
const { currHandScore, currRoundScore, roundIsFinished } = storeToRefs(rummyStore);

// Computed that FORCES currHandScore to evaluate (populates currentHand.score)
const roundOver = computed(() => {
	// Access currHandScore to trigger the score calculation side-effect
	const _score = currHandScore.value;
	return currRoundScore.value?.player1?.roundOver || currRoundScore.value?.player2?.roundOver;
});

const redoLastHand = () => {
	rummyStore.newDeal();
	rummyStore.setCurrentView('PlayGame');
};

const newGame = () => {
	if (roundIsFinished.value) {
		rummyStore.rollRoundsPlayedToGameContainer();
	} else {
		rummyStore.handsPlayed.push(rummyStore.currentHand);
	}

	rummyStore.newDeal();
	rummyStore.setCurrentView("PlayGame");
};
</script>

<template>
	<v-container class="show-summary-container">
		<div v-if="rummyStore.currentHand.score?.messageType == 'reverseKnock'" class="announce-score">
			Reversed knock, {{ rummyStore.currentHand.score?.pointScore }}+{{ rummyStore.currentHand.score?.bonus }} = {{ (rummyStore.currentHand.score?.pointScore || 0) + (rummyStore.currentHand.score?.bonus || 0) }} points awarded to {{ rummyStore.currentHand.score?.winnerName }}.
		</div>

		<ShowScores />

		<!-- Buttons when round NOT over -->
		<div v-if="!roundOver" class="button-container">
			<v-btn
				color="primary"
				size="x-large"
				block
				class="gigantic-button"
				@click="newGame"
			>
				Enter Score
			</v-btn>
			<v-btn
				color="primary"
				size="large"
				class="small-button slightly-trans"
				@click="redoLastHand"
			>
				Oops.<br>Change<br>Last Score
			</v-btn>
		</div>

		<showGameDetails />

		<!-- Buttons when round IS over -->
		<div v-if="roundOver" class="button-container">
			<v-btn
				color="primary"
				size="x-large"
				block
				class="gigantic-button"
				@click="newGame"
			>
				Enter Score
			</v-btn>
			<v-btn
				color="primary"
				size="large"
				class="small-button slightly-trans"
				@click="redoLastHand"
			>
				Oops.<br>Change<br>Last Score
			</v-btn>
		</div>

		<div class="quit-save-container">
			<v-btn
				color="primary"
				size="large"
				class="small-button"
				@click="rummyStore.saveHistoryReload()"
			>
				Quit Game. SAVE History.
			</v-btn>

			<div class="clear-history-section">
				<v-checkbox
					v-model="keepNamesOnClear"
					label="Keep Names"
					density="compact"
					hide-details
					class="keep-names-checkbox"
				/>
				<v-btn
					color="primary"
					size="large"
					class="small-button"
					@click="rummyStore.clearHistoryReload(keepNamesOnClear)"
				>
					Quit Game. CLEAR History.
				</v-btn>
			</div>
		</div>
	</v-container>
</template>

<style scoped>
.show-summary-container {
	width: 90vw;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
}

.announce-score {
	font-size: 16pt;
	font-weight: bold;
	margin: 20px 0;
}

.button-container {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 15px;
	margin: 20px 0;
}

.gigantic-button {
	height: 100px !important;
	font-size: 24pt !important;
	font-weight: bold !important;
	max-width: 400px;
}

.small-button {
	height: auto !important;
	min-height: 60px;
	padding: 10px 20px !important;
	white-space: pre-line;
	line-height: 1.3;
}

.slightly-trans {
	opacity: 0.5;
}

.quit-save-container {
	margin: 4vh;
	display: flex;
	flex-wrap: wrap;
	gap: 20px;
	justify-content: center;
	align-items: flex-end;
}

.quit-save-container .small-button {
	margin: 0;
}

.clear-history-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 5px;
}

.keep-names-checkbox {
	margin: 0;
}
</style>
