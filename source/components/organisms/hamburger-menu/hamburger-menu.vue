<script setup lang="ts">
import { ref } from 'vue';

const isMenuOpen = ref(false);

const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value; };

const closeMenu = () => { isMenuOpen.value = false; };
</script>

<template>
	<div class="hamburger-menu">
		<button type="button" class="hamburger" aria-label="Toggle navigation menu" :aria-expanded="isMenuOpen"
			@click="toggleMenu">
			<span></span>
			<span></span>
			<span></span>
		</button>

		<he-fullscreen-menu :is-open="isMenuOpen" @close="closeMenu" />
	</div>
</template>
