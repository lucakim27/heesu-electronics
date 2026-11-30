<script setup lang="ts">
withDefaults(
	defineProps<{
		code?: string;
	}>(),
	{
		code : '',
	}
);
</script>

<template>
	<span class="index-code">[{{ code }}]</span>
</template>
