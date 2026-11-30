<script setup lang="ts">
withDefaults(
	defineProps<{
		modelValue?: string;
		id?: string;
		placeholder?: string;
	}>(),
	{
		modelValue: '',
		id: '',
		placeholder: 'Heesu Phone(1)'
	}
);

defineEmits<{
	'update:modelValue': [value: string];
}>();
</script>

<template>
	<input :id="id" type="text" class="search-input" :value="modelValue" :placeholder="placeholder"
		@input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)">
</template>
