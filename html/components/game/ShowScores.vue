<script setup>
import { computed } from 'vue';
import { useRummyStore } from "@/stores/rummyStore";
import { storeToRefs } from 'pinia';

const rummyStore = useRummyStore();

// Use storeToRefs for reactive getter access
const { currHandScore, currRoundScore, prevRoundScore, historyScore } = storeToRefs(rummyStore);

// Computed that FORCES currHandScore to evaluate (populates currentHand.score)
// and then checks if round is over
const roundOver = computed(() => {
	// Access currHandScore to trigger the score calculation side-effect
	const _score = currHandScore.value;
	return currRoundScore.value?.player1?.roundOver || currRoundScore.value?.player2?.roundOver;
});
</script>

<template>
	<v-table class="score-table main-summary">
		<thead>
			<tr>
				<th colspan="4" class="round-winner-announcement">Game Summary</th>
			</tr>
			<tr class="header-row">
				<td></td>
				<td></td>
				<td class="score-numbers">{{ rummyStore.player1.name }}</td>
				<td class="score-numbers">{{ rummyStore.player2.name }}</td>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>History</td>
				<td></td>
				<td class="score-numbers">{{ historyScore?.player1 || 0 }}</td>
				<td class="score-numbers">{{ historyScore?.player2 || 0 }}</td>
			</tr>
			<tr>
				<td>Previous Rounds</td>
				<td></td>
				<td class="score-numbers">{{ prevRoundScore?.player1?.totalPointsAwarded || 0 }}</td>
				<td class="score-numbers">{{ prevRoundScore?.player2?.totalPointsAwarded || 0 }}</td>
			</tr>
			<tr class="this-round-row">
				<td>This Round</td>
				<td>
					<span v-if="!roundOver">(partial)</span>
				</td>
				<td :class="!roundOver ? 'score-numbers super-emphasis' : 'score-numbers'">
					{{ currRoundScore?.player1?.roundTotal || 0 }}
				</td>
				<td :class="!roundOver ? 'score-numbers super-emphasis' : 'score-numbers'">
					{{ currRoundScore?.player2?.roundTotal || 0 }}
				</td>
			</tr>
			<tr class="total-score-row">
				<td :class="roundOver ? 'row-label super-emphasis' : 'row-label'" colspan="2">
					Grand Total
				</td>
				<td :class="roundOver ? 'score-numbers super-emphasis' : 'score-numbers'">
					{{ (historyScore?.player1 || 0) + (prevRoundScore?.player1?.totalPointsAwarded || 0) + (currRoundScore?.player1?.roundTotal || 0) }}
				</td>
				<td :class="roundOver ? 'score-numbers super-emphasis' : 'score-numbers'">
					{{ (historyScore?.player2 || 0) + (prevRoundScore?.player2?.totalPointsAwarded || 0) + (currRoundScore?.player2?.roundTotal || 0) }}
				</td>
			</tr>
		</tbody>
	</v-table>

	<v-table v-if="roundOver" class="score-table round-over-table">
		<tbody>
			<tr>
				<td class="round-winner-announcement" colspan="4">
					Round Over. {{ currRoundScore?.player1?.isWinner ? rummyStore.player1.name : rummyStore.player2.name }} Won.
				</td>
			</tr>
		</tbody>
	</v-table>
</template>

<style scoped>
.score-table {
	margin-bottom: 20px;
	width: 80vw;
	max-width: 80vw;
}

.main-summary {
	border: 4px solid rgba(255, 0, 0, 0.4) !important;
}

.round-over-table {
	background: #bdf !important;
}

td {
	padding-right: 10px;
	min-width: 80px;
}

.header-row {
	border-bottom: 1px solid red;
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

.super-emphasis {
	font-size: 150%;
	background: #bdf;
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

.this-round-row {
	font-weight: bold;
	font-size: 125%;
	color: black;
}
</style>
