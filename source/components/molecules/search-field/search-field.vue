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

const emit = defineEmits<{
	(event: 'update:modelValue', value: string): void;
}>();

function onChildUpdate(value: string) {
	emit('update:modelValue', value);
}
</script>

<template>
	<div class="search-field">
		<he-input-label 
			:for-id="props.inputId" 
			:label="props.label" 
		/>
		<he-search-input 
			:id="props.inputId" 
			:model-value="props.modelValue" 
			:placeholder="props.placeholder"
			@update:model-value="onChildUpdate" 
		/>
	</div>
</template>
