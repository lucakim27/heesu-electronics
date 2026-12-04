<script setup lang="ts">
import type { InfoRow, InfoCardLayout } from '@/types/info-card';

const props = withDefaults(defineProps<{
	label: string;
	rows: InfoRow[];
	layout?: InfoCardLayout;
}>(), {
	layout: 'stacked'
});
</script>

<template>
	<section class="info-card" :class="`info-card--${props.layout}`">
		<he-section-label :label="props.label" />

		<dl class="info-card__list">
			<div v-for="row in props.rows" :key="row.label" class="info-card__row">
				<dt class="info-card__label">{{ row.label }}</dt>
				<dd class="info-card__value">{{ row.value }}</dd>
			</div>
		</dl>

		<slot />
	</section>
</template>
