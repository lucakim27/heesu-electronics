<script setup lang="ts">
import { computed } from 'vue';
import { normalizeAccordionItems } from '@/utils/normalization';
import type { AccordionItem, AccordionObjectItem } from '@/types/accordion';

const props = withDefaults(defineProps<{
	items: string | AccordionItem[];
	groupName?: string;
}>(), {
	groupName: ''
});

const normalizedItems = computed<AccordionObjectItem[]>(() =>
	normalizeAccordionItems(props.items)
);
</script>

<template>
	<div class="accordion-wrapper">
		<details v-for="(item, index) in normalizedItems" :key="index" :name="groupName || undefined"
			class="accordion-item">
			<summary class="accordion-header">
				{{ item.title || item }}
			</summary>

			<div class="accordion-body">
				<slot :item="item" :index="index">
					<p>{{ item.content || 'More details coming soon.' }}</p>
				</slot>
			</div>
		</details>
	</div>
</template>
