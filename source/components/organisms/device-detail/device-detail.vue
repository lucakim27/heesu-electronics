<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { productsService } from '@/services/productsService';
import type { Product } from '@/types/product';
import { normalizeId } from '@/utils/normalization';

const route = useRoute();

const product = ref<Product | null>(null);
const isLoading = ref(true);
const errorMessage = ref<string | null>(null);

async function loadProduct(rawId: string | string[]) {
	const id = normalizeId(rawId);
	product.value = null;
	isLoading.value = true;
	errorMessage.value = null;

	if (!id) {
		errorMessage.value = 'Product ID is missing.';
		isLoading.value = false;
		return;
	}

	try {
		product.value = await productsService.getProductById(id);
		if (!product.value) {
			errorMessage.value = 'Product not found.';
		}
	} catch {
		errorMessage.value = 'Failed to load product details.';
	} finally {
		isLoading.value = false;
	};
};

// watches the url device id change
watch(
	() => route.params.id,
	(newId) => {
		loadProduct(newId);
	},
	{ immediate : true }
);
</script>

<template>
	<section class="device-detail">
		<he-back-link></he-back-link>

		<div v-if="product">
			<header class="device-detail__header">
				<div class="device-detail__meta">
					<he-index-code :code="product.code"></he-index-code>
					<he-category-tag :label="product.category" />
				</div>
				<h1 class="device-detail__title">{{ product.name }}</h1>
				<p class="device-detail__tagline">{{ product.tagline }}</p>
			</header>

			<div class="device-detail__grid">
				<div class="device-detail__panel">
					<he-section-label label="OVERVIEW"></he-section-label>
					<p class="device-detail__description">{{ product.description }}</p>

					<he-section-label label="KEY SPECIFICATIONS"></he-section-label>
					<he-accordion :items="product.highlights" />
				</div>

				<aside class="device-detail__sidebar">
					<he-section-label label="CONFIGURATION"></he-section-label>
					<p class="device-detail__spec-badge">{{ product.spec }}</p>
					<p class="device-detail__price">${{ product.price }}</p>
					<button type="button" class="device-detail__cta">ADD TO BAG</button>
				</aside>
			</div>
		</div>
		<div v-else class="device-detail device-detail--empty">
			<he-status-panel :loading="isLoading" :error="errorMessage"
				loading-text="Loading the product..."></he-status-panel>
		</div>
	</section>

</template>
