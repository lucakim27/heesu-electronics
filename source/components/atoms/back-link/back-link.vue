<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		to?: string | Record<string, unknown>;
		label?: string;
	}>(),
	{
		to: '/',
		label: '← BACK TO INDEX'
	}
);
</script>

<template>
	<router-link :to="to" class="back-link">
		<slot>{{ props.label }}</slot>
	</router-link>
</template>
