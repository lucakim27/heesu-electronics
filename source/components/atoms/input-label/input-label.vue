<script setup lang="ts">
withDefaults(
	defineProps<{
		forId?: string;
		label?: string;
	}>(),
	{
		forId : '',
		label : 'Search:'
	}
);
</script>

<template>
	<label :for="forId" class="input-label">
		<slot>{{ label }}</slot>
	</label>
</template>
