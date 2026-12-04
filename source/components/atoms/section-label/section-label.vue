<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		label?: string;
	}>(),
	{
		label: '',
	}
);
</script>

<template>
	<p class="section-label">{{ props.label }}</p>
</template>
