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
		placeholder: 'Red Lipstick)'
	}
);

defineEmits<{
	'update:modelValue': [value: string];
}>();
</script>

<template>
	<input :id="props.id" type="text" class="search-input" :value="props.modelValue" :placeholder="props.placeholder"
		@input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)">
</template>
