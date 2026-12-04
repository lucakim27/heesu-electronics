<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { Product } from '@/types/product';

const props = defineProps<{
  product: Product
  showDescription?: boolean
}>();

const thumbnail = computed(() => props.product.images[0] ?? '');

const hasDiscount = computed(() => (props.product.discountPercentage ?? 0) > 0);

const discountedPrice = computed(() => {
  const discount = props.product.discountPercentage ?? 0;
  return (props.product.price * (1 - discount / 100)).toFixed(2);
});

const isLowStock = computed(() => props.product.availabilityStatus !== 'In Stock');
</script>

<template>
  <li class="product-card">
    <router-link :to="`/device/${props.product.id}`" class="product-card__link">
      <div v-if="thumbnail" class="product-card__image-wrapper">
        <img :src="thumbnail" :alt="props.product.name" class="product-card__image" loading="lazy" />
      </div>

      <div class="product-card__top">
        <span class="product-card__code">[{{ props.product.code }}]</span>
        <he-category-tag :label="props.product.category" />
      </div>

      <div class="product-card__body">
        <h2 class="product-card__name">{{ props.product.name }}</h2>
        <p class="product-card__spec">{{ props.product.spec }}</p>

        <p v-if="props.product.rating || props.product.availabilityStatus" class="product-card__meta">
          <span v-if="props.product.rating">★ {{ props.product.rating }}</span>
          <span v-if="props.product.availabilityStatus" class="product-card__availability"
            :class="{ 'is-low': isLowStock }">
            {{ props.product.availabilityStatus }}
          </span>
        </p>

        <p v-if="props.showDescription && props.product.description" class="product-card__description">
          {{ props.product.description }}
        </p>
      </div>

      <div class="product-card__footer">
        <span class="product-card__price">
          <template v-if="hasDiscount">
            ${{ discountedPrice }}
            <s class="product-card__price-old">${{ props.product.price }}</s>
          </template>
          <template v-else>${{ props.product.price }}</template>
        </span>
        <span class="product-card__arrow">↗</span>
      </div>
    </router-link>
  </li>
</template>
