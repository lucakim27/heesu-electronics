<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { LinkVariant } from '@/types/link';

interface Props {
  to: string;
  label: string;
  variant?: LinkVariant;
}

const props = withDefaults(defineProps<Props>(), {
	to : '/',
	label : '',
	variant : 'header'
});
</script>

<template>
  <router-link :to="props.to" class="nav-link-item" :class="`nav-link-item--${props.variant}`">
    {{ props.label }}
  </router-link>
</template>
