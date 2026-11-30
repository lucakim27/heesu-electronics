<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import type { Product, FilterOption } from '@/types/product';
import { productsService } from '@/services/productsService';
import { CATEGORIES } from '@/data/category';

const products = ref<Product[]>([]);
const selectedCategory = ref<FilterOption>('all');
const searchQuery = ref('');
const isLoading = ref(true);
const errorMessage = ref<string | null>(null);

onMounted(async () => {
	try {
		const response = await productsService.getAllProducts();
		products.value = [...response].sort((a, b) => a.code.localeCompare(b.code));
	} catch {
		errorMessage.value = 'Failed to load products.';
	} finally {
		isLoading.value = false;
	};
});

const filteredProducts = computed(() => {
	const query = searchQuery.value.trim().toLowerCase();
	return products.value.filter((product) => {
		const matchesCategory =
				selectedCategory.value === 'all' || product.category === selectedCategory.value;

		const matchesSearch =
				!query || product.name.toLowerCase().includes(query);

		return matchesCategory && matchesSearch;
	});
});
</script>

<template>
	<section class="product-index">
		<header class="product-index__header">
			<div>
				<h1 class="product-index__title">Hardware Lineup</h1>
			</div>

			<div class="product-index__search-filter">
				<he-search-field v-model="searchQuery" placeholder="Heesu Phone(1)" label="Search:" inputId="product-search"/>

				<div class="product-index__filter-btn-container" role="group" aria-label="Filter by device type">
					<button v-for="cat in CATEGORIES" :key="cat.value" type="button" class="product-index__filter-btn"
						:class="{ 'is-active': selectedCategory === cat.value }" @click="selectedCategory = cat.value">
						{{ cat.label }}
					</button>
				</div>
			</div>
		</header>

		<he-status-panel :loading="isLoading" :error="errorMessage" loading-text="Loading products..." :empty="!filteredProducts.length" empty-text="No matching devices found."></he-status-panel>

		<ul class="product-index__grid">
			<he-product-card v-for="product in filteredProducts" :key="product.id" :product="product" />
		</ul>
	</section>
</template>
