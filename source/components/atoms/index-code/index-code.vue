<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		code?: string;
	}>(),
	{
		code: '',
	}
);
</script>

<template>
	<span class="index-code">[{{ props.code }}]</span>
</template>
