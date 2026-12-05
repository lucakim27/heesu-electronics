<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		modelValue?: string;
		id?: string;
		placeholder?: string;
	}>(),
	{
		modelValue: '',
		id: '',
		placeholder: 'Red Lipstick'
	}
);

const emit = defineEmits<{
	(event: 'update:modelValue', value: string): void;
}>();

function onInput(event: Event) {
	emit('update:modelValue', (event.target as HTMLInputElement).value);
};
</script>

<template>
	<input 
		:id="props.id" 
		type="text" 
		class="search-input" 
		:value="props.modelValue" 
		:placeholder="props.placeholder"
		@input="onInput">
</template>
