<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { Product } from '@/types/product';

interface Props {
  product: Product
}

const props = defineProps<Props>();
</script>

<template>
  <li class="product-card">
    <router-link :to="`/device/${props.product.id}`" class="product-card__link">
      <div class="product-card__top">
        <span class="product-card__code">[{{ props.product.code }}]</span>
        <he-category-tag :label="props.product.category" />
      </div>

      <div class="product-card__body">
        <h2 class="product-card__name">{{ props.product.name }}</h2>
        <p class="product-card__spec">{{ props.product.spec }}</p>
      </div>

      <div class="product-card__footer">
        <span class="product-card__price">${{ props.product.price }}</span>
        <span class="product-card__arrow">↗</span>
      </div>
    </router-link>
</li>
</template>
