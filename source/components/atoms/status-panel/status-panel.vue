<script setup lang="ts">
withDefaults(
	defineProps<{
		loading?: boolean;
		error?: string | null;
		loadingText?: string;
		empty?: boolean;
		emptyText?: string;
	}>(),
	{
		loading: false,
		error: null,
		loadingText: 'Loading...',
		empty: false,
		emptyText: 'No items found.'
	}
);
</script>

<template>
	<div class="status-panel-wrapper">
		<div v-if="loading" class="status-panel status-panel--loading" role="status" aria-live="polite">
			<slot name="loading">
				<span class="status-panel__spinner" aria-hidden="true" />
				<span>{{ loadingText }}</span>
			</slot>
		</div>

		<p v-else-if="error" class="status-panel status-panel--error" role="alert">
			<slot name="error">{{ error }}</slot>
		</p>

		<p v-else-if="empty" class="status-panel status-panel--empty">
			<slot name="empty">{{ emptyText }}</slot>
		</p>

		<slot v-else />
	</div>
</template>
