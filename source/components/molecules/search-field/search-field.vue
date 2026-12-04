<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		modelValue?: string;
		inputId: string;
		label?: string;
		placeholder?: string;
	}>(),
	{
		modelValue: '',
		inputId: '',
		label: 'Search',
		placeholder: 'Enter here...'
	}
);

defineEmits<{
	'update:modelValue': [value: string];
}>();
</script>

<template>
	<div class="search-field">
		<he-input-label :for-id="props.inputId" :label="props.label" />
		<he-search-input :id="props.inputId" :model-value="props.modelValue" :placeholder="props.placeholder"
			@update:model-value="$emit('update:modelValue', $event)" />
	</div>
</template>
