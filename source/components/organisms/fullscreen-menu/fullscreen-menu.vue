<script setup lang="ts">
import { headerLinks } from '@/data/header';

const props = withDefaults(
	defineProps<{
		isOpen?: boolean;
	}>(),
	{
		isOpen: false
	}
);

defineEmits<{
	close: [];
}>();
</script>

<template>
	<Transition name="menu-fade">
		<div v-if="props.isOpen" class="fullscreen-menu" role="dialog" aria-modal="true">
			<button type="button" class="close-btn" aria-label="Close Menu" @click="$emit('close')">
				✕
			</button>

			<ul class="menu-links">
				<li v-for="link in headerLinks" :key="link.to">
					<he-navigation-link variant="fullscreen" :to="link.to" :label="link.label"
						@click="$emit('close')" />
				</li>
			</ul>

			<he-user-menu type="mobile" @select="$emit('close')" />
		</div>
	</Transition>
</template>
