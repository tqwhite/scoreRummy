<script setup>
import { useRummyStore } from "@/stores/rummyStore";
const rummyStore = useRummyStore();

const emit = defineEmits(['numeric-button-update']);
</script>

<template>
	<div class="numeric-pad">
		<v-btn
			v-for="n in 9"
			:key="n"
			color="grey-lighten-3"
			size="x-large"
			class="digit-btn"
			@click="emit('numeric-button-update', n)"
		>
			{{ n }}
		</v-btn>
		<v-btn
			color="grey-lighten-3"
			size="x-large"
			class="digit-btn"
			@click="emit('numeric-button-update', 'del')"
		>
			del
		</v-btn>
		<v-btn
			color="grey-lighten-3"
			size="x-large"
			class="digit-btn"
			@click="emit('numeric-button-update', 0)"
		>
			0
		</v-btn>
		<v-btn
			color="grey-lighten-3"
			size="x-large"
			class="digit-btn"
			@click="emit('numeric-button-update', 'clr')"
		>
			clr
		</v-btn>
	</div>
</template>

<style scoped>
.numeric-pad {
	display: grid;
	grid-template-columns: 1fr 1fr 1fr;
	gap: 6px;
	max-width: 400px;
	margin: 0 auto;
}

.digit-btn {
	height: 60px !important;
	font-size: 1.5em !important;
	font-weight: bold;
}
</style>
