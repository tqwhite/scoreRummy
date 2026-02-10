<script setup>
import { computed } from 'vue';
import { useRummyStore } from "@/stores/rummyStore";
import { storeToRefs } from 'pinia';

const rummyStore = useRummyStore();

// Use storeToRefs for reactive getter access
const { currHandScore, currRoundScore, prevRoundScore, historyScore } = storeToRefs(rummyStore);

// Computed that FORCES currHandScore to evaluate (populates currentHand.score)
const roundOver = computed(() => {
	// Access currHandScore to trigger the score calculation side-effect
	const _score = currHandScore.value;
	return currRoundScore.value?.player1?.roundOver || currRoundScore.value?.player2?.roundOver;
});
</script>

<template>
	<v-table class="score-table hands-table">
		<thead>
			<tr>
				<th class="round-winner-announcement" colspan="4">Hands in Current Round</th>
			</tr>
			<tr class="header-row">
				<td>Winner</td>
				<td></td>
				<td class="score-numbers">{{ rummyStore.player1.name }}</td>
				<td class="score-numbers">{{ rummyStore.player2.name }}</td>
			</tr>
		</thead>
		<tbody>
			<tr v-for="(prevHand, index) in rummyStore.handsPlayed" :key="index">
				<td>{{ prevHand.score?.winnerName }}</td>
				<td>{{ prevHand.score?.messageType != 'standardWin' ? prevHand.score?.messageType : prevHand.ginOrKnock }}</td>
				<td class="score-numbers">{{ prevHand.score?.winnerName == rummyStore.player1.name ? prevHand.score?.totalPointsAwarded : '' }}</td>
				<td class="score-numbers">{{ prevHand.score?.winnerName != rummyStore.player1.name ? prevHand.score?.totalPointsAwarded : '' }}</td>
			</tr>

			<!-- Current hand when round is over -->
			<tr v-if="roundOver">
				<td>{{ rummyStore.currentHand.score?.winnerName }}</td>
				<td>{{ rummyStore.currentHand.score?.messageType != 'standardWin' ? rummyStore.currentHand.score?.messageType : rummyStore.currentHand.ginOrKnock }}</td>
				<td class="score-numbers">{{ rummyStore.currentHand.score?.winnerName == rummyStore.player1.name ? rummyStore.currentHand.score?.totalPointsAwarded : '' }}</td>
				<td class="score-numbers">{{ rummyStore.currentHand.score?.winnerName != rummyStore.player1.name ? rummyStore.currentHand.score?.totalPointsAwarded : '' }}</td>
			</tr>

			<!-- Current hand when round is NOT over (emphatic) -->
			<tr v-if="!roundOver" class="current-score">
				<td>{{ rummyStore.currentHand.score?.winnerName }}</td>
				<td>{{ rummyStore.currentHand.score?.messageType != 'standardWin' ? rummyStore.currentHand.score?.messageType : rummyStore.currentHand.ginOrKnock }}</td>
				<td class="score-numbers">{{ rummyStore.currentHand.score?.winnerName == rummyStore.player1.name ? rummyStore.currentHand.score?.totalPointsAwarded : '' }}</td>
				<td class="score-numbers">{{ rummyStore.currentHand.score?.winnerName != rummyStore.player1.name ? rummyStore.currentHand.score?.totalPointsAwarded : '' }}</td>
			</tr>

			<!-- This round total when round is NOT over -->
			<tr v-if="!roundOver" class="total-score-row">
				<td class="row-label">This Round</td>
				<td></td>
				<td class="score-numbers">{{ currRoundScore?.player1?.roundTotal || 0 }}</td>
				<td class="score-numbers">{{ currRoundScore?.player2?.roundTotal || 0 }}</td>
			</tr>
		</tbody>
	</v-table>

	<!-- Round Summary when round is over -->
	<v-table v-if="roundOver" class="score-table">
		<thead>
			<tr>
				<th class="round-winner-announcement" colspan="4">This Round Summary</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Total Points</td>
				<td></td>
				<td class="score-numbers">{{ currRoundScore?.player1?.pointsWon || 0 }}</td>
				<td class="score-numbers">{{ currRoundScore?.player2?.pointsWon || 0 }}</td>
			</tr>
			<tr>
				<td>Hands Won Bonus</td>
				<td></td>
				<td class="score-numbers">{{ currRoundScore?.player1?.handsWonBonus || 0 }}</td>
				<td class="score-numbers">{{ currRoundScore?.player2?.handsWonBonus || 0 }}</td>
			</tr>
			<tr>
				<td>Won the Round Bonus</td>
				<td></td>
				<td class="score-numbers">{{ currRoundScore?.player1?.gameWinBonus || '' }}</td>
				<td class="score-numbers">{{ currRoundScore?.player2?.gameWinBonus || '' }}</td>
			</tr>
			<tr class="total-score-row">
				<td class="row-label">Round Total</td>
				<td></td>
				<td class="score-numbers">{{ currRoundScore?.player1?.roundTotal || 0 }}</td>
				<td class="score-numbers">{{ currRoundScore?.player2?.roundTotal || 0 }}</td>
			</tr>
		</tbody>
	</v-table>
</template>

<style scoped>
.score-table {
	margin: 40px 0 20px 0;
	width: 80vw;
	max-width: 80vw;
}

.hands-table {
	margin-top: 40px;
}

td {
	padding-right: 10px;
	min-width: 80px;
}

.header-row {
	border-bottom: 1px solid red;
}

.current-score {
	border: 2px solid red;
	font-weight: bold;
	font-size: 125%;
}

.score-numbers {
	text-align: right;
	border-left: 1px solid blue;
}

.total-score-row {
	color: blue;
	border-top: 1px solid red;
	font-size: 125%;
	font-weight: bold;
}

.round-winner-announcement {
	color: black;
	font-size: 150%;
	font-weight: bold;
	text-align: center;
}

.row-label {
	text-align: left;
}
</style>
