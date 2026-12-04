<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		forId?: string;
		label?: string;
	}>(),
	{
		forId: '',
		label: 'Search:'
	}
);
</script>

<template>
	<label :for="props.forId" class="input-label">
		<slot>{{ props.label }}</slot>
	</label>
</template>
