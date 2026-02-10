<script setup>
// Redirect to the game page immediately
// Login/admin infrastructure kept but bypassed for now
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';

const router = useRouter();

onMounted(() => {
	router.push('/work');
});
</script>

<template>
	<v-app>
		<v-main>
			<v-container class="d-flex justify-center align-center" style="min-height: 100vh;">
				<v-progress-circular indeterminate color="primary" size="64" />
			</v-container>
		</v-main>
	</v-app>
</template>

<style scoped>
</style>
