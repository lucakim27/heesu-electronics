<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const props = defineProps<{
	images: string[];
	alt: string;
}>();

const activeIndex = ref(0);

const activeImage = computed(() => props.images[activeIndex.value] ?? '');

watch(() => props.images, () => {
	activeIndex.value = 0;
});
</script>

<template>
	<div v-if="props.images.length" class="image-gallery">
		<img class="image-gallery__image" :src="activeImage" :alt="props.alt" />

		<ul v-if="props.images.length > 1" class="image-gallery__thumbs">
			<li v-for="(image, index) in props.images" :key="image">
				<button type="button" class="image-gallery__thumb" :class="{ 'is-active': index === activeIndex }"
					:aria-label="`Show image ${index + 1}`" @click="activeIndex = index">
					<img :src="image" :alt="`${props.alt} ${index + 1}`" />
				</button>
			</li>
		</ul>
	</div>
</template>
