<script setup lang="ts">
withDefaults(
	defineProps<{
		label?: string;
	}>(),
	{
		label : '',
	}
);
</script>

<template>
	<p class="section-label">{{ label }}</p>
</template>
