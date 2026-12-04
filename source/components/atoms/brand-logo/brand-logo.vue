<script setup lang="ts">
const props = withDefaults(defineProps<{
  to?: string
  compact?: boolean
}>(), {
  to: '/',
  compact: false
});
</script>

<template>
  <RouterLink :to="props.to" class="brand-logo" :class="{ 'brand-logo--compact': props.compact }"
    aria-label="Heesu Electronics Home">
    <span v-if="!props.compact" class="brand-logo__wordmark">
      <span class="brand-logo__title">Heesu Store</span>
    </span>
  </RouterLink>
</template>
