<script setup lang="ts">
const props = withDefaults(defineProps<{
  label: string
}>(), {
  label: '',
});
</script>

<template>
  <span class="category-tag">{{ props.label }}</span>
</template>
