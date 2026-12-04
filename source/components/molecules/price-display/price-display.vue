<script setup lang="ts">
import { computed } from 'vue';
import { getDiscountedPrice } from '@/utils/normalization';
import type { PriceDisplayVariant } from '@/types/product';

const props = withDefaults(defineProps<{
	price: number;
	discountPercentage?: number;
	variant?: PriceDisplayVariant;
}>(), {
	discountPercentage: 0,
	variant: 'compact'
});

const discountedPrice = computed(() =>
	getDiscountedPrice(props.price, props.discountPercentage)
);
</script>

<template>
	<div class="price-display" :class="`price-display--${props.variant}`">
		<template v-if="props.variant === 'compact'">
			<template v-if="discountedPrice">
				${{ discountedPrice }}
				<s class="price-display__old">${{ props.price }}</s>
			</template>
			<template v-else>${{ props.price }}</template>
		</template>

		<template v-else>
			<p class="price-display__price">${{ props.price }}</p>
			<p v-if="discountedPrice" class="price-display__discount">
				-{{ props.discountPercentage }}% · now ${{ discountedPrice }}
			</p>
		</template>
	</div>
</template>
