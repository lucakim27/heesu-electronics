<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { LinkVariant } from '@/types/link';

const props = withDefaults(defineProps<{
  to: string;
  label: string;
  variant?: LinkVariant;
}>(), {
  to: '/',
  label: '',
  variant: 'header'
});
</script>

<template>
  <router-link :to="props.to" class="nav-link-item" :class="`nav-link-item--${props.variant}`">
    {{ props.label }}
  </router-link>
</template>
