<script setup>
import { ref, reactive, computed, watch } from 'vue';
import NumericKeyboard from '@/components/game/NumericKeyboard.vue';
import { useRummyStore } from '@/stores/rummyStore';
const rummyStore = useRummyStore();

let keyboardControl = reactive({ visible: false, target: '', funNumber: 999 });

// Determine if only one entry box is shown (gin scenario)
const isSingleEntry = computed(() => {
	return rummyStore.currentHand.ginOrKnock === 'gin';
});

// Get the target for single entry mode
const singleEntryTarget = computed(() => {
	if (!isSingleEntry.value) return null;
	// In gin, the person who called gin has 0 deadwood, so we enter for the other player
	return rummyStore.currentHand.quitterName === rummyStore.player1.name
		? 'player2Deadwood'
		: 'player1Deadwood';
});

// Auto-show keyboard for single entry, auto-hide for dual entry
watch(isSingleEntry, (single) => {
	if (single && singleEntryTarget.value) {
		keyboardControl.visible = true;
		keyboardControl.target = { id: singleEntryTarget.value };
	} else {
		keyboardControl.visible = false;
	}
}, { immediate: true });

const showKeyboard = (targetId) => {
	keyboardControl.visible = true;
	keyboardControl.target = { id: targetId };
};

const hideKeyboard = () => {
	keyboardControl.visible = false;
};

const notWinnerName = () => {
	return rummyStore.currentHand.quitterName != rummyStore.player1.name
		? rummyStore.player1.name
		: rummyStore.player2.name;
};

const updateScoreValue = (newScore) => {
	const targetId = keyboardControl.target.id;
	rummyStore.currentHand[targetId] = rummyStore.currentHand[targetId] ? rummyStore.currentHand[targetId] : 0;

	if (newScore == 'clr') {
		rummyStore.currentHand[targetId] = 0;
	} else if (newScore == 'del') {
		rummyStore.currentHand[targetId] = rummyStore.currentHand[targetId].toString().slice(0, -1) || 0;
	} else {
		const tmp =
			rummyStore.currentHand[targetId] != 0
				? rummyStore.currentHand[targetId].toString() + newScore
				: newScore.toString();
		rummyStore.currentHand[targetId] = tmp;
	}
};
</script>

<template>
	<v-container class="enter-score-container">
		<!-- Gin guidance -->
		<div v-if="rummyStore.currentHand.ginOrKnock == 'gin'" class="guidance">
			<p class="guidance-title">{{ rummyStore.currentHand.quitterName }} called Gin.</p>
			<div class="guidance-detail">
				<p>Enter Deadwood for {{ rummyStore.currentHand.quitterName != rummyStore.player1.name ? rummyStore.player1.name : rummyStore.player2.name }}</p>
			</div>
		</div>

		<!-- Knock guidance -->
		<div v-if="rummyStore.currentHand.ginOrKnock == 'knock'" class="guidance">
			<p class="guidance-title">{{ rummyStore.currentHand.quitterName }} called Knock.</p>
			<div class="guidance-detail">
				<p>Enter Deadwood for both (or <u>net</u> Deadwood for the loser, presumably {{ notWinnerName() }}).</p>
			</div>
		</div>

		<div class="player-score-entry">
			<!-- Player 1 score entry -->
			<div
				v-if="rummyStore.currentHand.ginOrKnock != 'gin' || rummyStore.currentHand.quitterName != rummyStore.player1.name"
				:class="keyboardControl.target.id == 'player1Deadwood' ? 'player-score-container selected' : 'player-score-container'"
			>
				<div class="player-name-display">{{ rummyStore.player1.name }}</div>
				<div
					class="individual-score"
					@click="showKeyboard('player1Deadwood')"
				>
					{{ rummyStore.currentHand.player1Deadwood }}
				</div>
			</div>

			<!-- Player 2 score entry -->
			<div
				v-if="rummyStore.currentHand.ginOrKnock != 'gin' || rummyStore.currentHand.quitterName != rummyStore.player2.name"
				:class="keyboardControl.target.id == 'player2Deadwood' ? 'player-score-container selected' : 'player-score-container'"
			>
				<div class="player-name-display">{{ rummyStore.player2.name }}</div>
				<div
					class="individual-score"
					@click="showKeyboard('player2Deadwood')"
				>
					{{ rummyStore.currentHand.player2Deadwood }}
				</div>
			</div>
		</div>

		<div v-if="keyboardControl.visible" class="keyboard-container">
			<NumericKeyboard
				:keyboard-control="keyboardControl"
				@numeric-button-update="updateScoreValue"
			/>
		</div>

		<v-btn
			color="primary"
			size="x-large"
			block
			class="gigantic-button"
			@click="rummyStore.setCurrentView('ShowSummary')"
		>
			Calculate Score
		</v-btn>
	</v-container>
</template>

<style scoped>
.enter-score-container {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
}

.guidance {
	text-align: center;
	margin-bottom: 20px;
}

.guidance-title {
	font-size: 24pt;
	font-weight: bold;
}

.guidance-detail {
	font-size: 14pt;
	color: #666;
}

.player-score-entry {
	display: flex;
	justify-content: space-around;
	align-items: center;
	flex-direction: row;
	width: 100%;
	margin-bottom: 20px;
}

.player-score-container {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
	margin: 20px 0;
	padding: 10px;
}

.player-score-container.selected {
	border: 3px solid rgba(59, 130, 246, 0.5);
	border-radius: 8px;
}

.player-name-display {
	font-size: 28pt;
	color: orange;
	font-weight: bold;
}

.individual-score {
	height: 60px;
	width: 180px;
	margin: 20px;
	font-size: 36pt;
	border: 2px solid #1976d2;
	border-radius: 4px;
	text-align: center;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	background: white;
}

.individual-score:hover {
	background: #e3f2fd;
}

.keyboard-container {
	margin: 20px 0;
	width: 100%;
	max-width: 400px;
}

.gigantic-button {
	height: 100px !important;
	font-size: 24pt !important;
	font-weight: bold !important;
	max-width: 400px;
	margin-top: 20px;
}
</style>
