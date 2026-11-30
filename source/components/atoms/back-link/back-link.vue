<script setup lang="ts">
withDefaults(
	defineProps<{
		to?: string | Record<string, unknown>;
		label?: string;
	}>(),
	{
		to : '/',
		label : '← BACK TO INDEX'
	}
);
</script>

<template>
	<router-link :to="to" class="back-link">
		<slot>{{ label }}</slot>
	</router-link>
</template>
