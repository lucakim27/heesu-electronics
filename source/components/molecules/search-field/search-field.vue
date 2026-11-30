<script setup lang="ts">
withDefaults(
	defineProps<{
		modelValue?: string;
		inputId: string;
		label?: string;
		placeholder?: string;
	}>(),
	{
		modelValue : '',
		inputId : '',
		label : 'Search',
		placeholder : 'Enter here...'
	}
);

defineEmits<{
	'update:modelValue': [value: string];
}>();
</script>

<template>
	<div class="search-field">
		<he-input-label :for-id="inputId" :label="label" />
		<he-search-input :id="inputId" :model-value="modelValue" :placeholder="placeholder"
			@update:model-value="$emit('update:modelValue', $event)" />
	</div>
</template>
