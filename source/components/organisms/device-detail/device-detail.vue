<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { productService } from '@/services/productService';
import type { Product } from '@/types/product';
import { normalizeId } from '@/utils/normalization';
import { buildProductFacts } from '@/utils/productFacts';

const route = useRoute();

// ref variables are stored inside this component's instance
const product = ref<Product | null>(null);
const isLoading = ref(true);
const errorMessage = ref<string | null>(null);

// every detail box on the page; rows without a value (and boxes left empty) are dropped
const factGroups = computed(() => (product.value ? buildProductFacts(product.value) : []));

async function loadProduct(rawId: string | string[] | undefined) {
	const id = normalizeId(rawId);
	product.value = null;
	isLoading.value = true;
	errorMessage.value = null;

	if (!id) {
		errorMessage.value = 'Product ID is missing.';
		isLoading.value = false;
		return;
	};

	try {
		product.value = await productService.getProductById(id);
		if (!product.value) {
			errorMessage.value = 'Product not found.';
		}
	} catch {
		errorMessage.value = 'Failed to load product details.';
	} finally {
		isLoading.value = false;
	};
};

// detects route.params.id change and runs the second parameter which is loadProduct with newId
watch(
	() => route.params.id,
	(newId) => {
		loadProduct(newId);
	},
	{ immediate: true } // runs when component is created too
);
</script>

<template>
	<section class="device-detail">
		<he-back-link></he-back-link>

		<div v-if="product">
			<he-product-header :code="product.code" :category="product.category" :name="product.name"
				:tagline="product.tagline" />

			<div class="device-detail__grid">
				<div class="device-detail__panel">
					<he-image-gallery :images="product.images" :alt="product.name" />
					<he-section-label label="OVERVIEW"></he-section-label>
					<p class="device-detail__description">{{ product.description }}</p>

					<he-section-label label="KEY SPECIFICATIONS"></he-section-label>
					<he-accordion :items="product.highlights" />
				</div>

				<aside class="device-detail__sidebar">
					<he-section-label label="CONFIGURATION"></he-section-label>
					<p class="device-detail__spec-badge">{{ product.spec }}</p>
					<he-price-display :price="product.price" :discount-percentage="product.discountPercentage"
						variant="detailed" />
					<button type="button" class="device-detail__cta">ADD TO BAG</button>
				</aside>
			</div>

			<div class="device-detail__facts">
				<he-info-card v-for="group in factGroups" :key="group.label" :label="group.label" :rows="group.rows"
					layout="split">
					<img v-if="group.image" class="device-detail__qr" :src="group.image" alt="QR code" />
				</he-info-card>
			</div>

			<he-review-list :reviews="product.reviews" />
		</div>
		<div v-else class="device-detail device-detail--empty">
			<he-status-panel :loading="isLoading" :error="errorMessage"
				loading-text="Loading the product..."></he-status-panel>
		</div>
	</section>

</template>
