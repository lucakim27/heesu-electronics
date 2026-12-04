<script setup lang="ts">
import { formatDate, toStars } from '@/utils/normalization';
import type { ProductReview } from '@/types/product';

const props = defineProps<{
	review: ProductReview;
}>();
</script>

<template>
	<article class="review-item">
		<p class="review-item__rating">{{ toStars(props.review.rating) }}</p>
		<p class="review-item__comment">{{ props.review.comment }}</p>
		<p class="review-item__meta">
			{{ props.review.reviewerName }} · {{ props.review.reviewerEmail }} · {{ formatDate(props.review.date) }}
		</p>
	</article>
</template>
