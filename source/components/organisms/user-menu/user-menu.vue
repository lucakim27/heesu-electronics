<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useStore } from '@/store';
import type { User } from '@/types/user';

const props = withDefaults(defineProps<{
	type?: 'desktop' | 'mobile';
}>(), {
	type: 'desktop'
});

const emit = defineEmits<{
	select: [];
}>();

const store = useStore();

const isLoggedIn = computed<boolean>(() => store.getters['auth/isLoggedIn']);
const isAuthInitialized = computed<boolean>(() => store.getters['auth/isAuthInitialized']);
const user = computed<User | null>(() => store.getters['auth/currentUser']);

const root = ref<HTMLElement | null>(null);
const trigger = ref<HTMLButtonElement | null>(null);
const isOpen = ref(false);

const fullName = computed(() =>
	user.value ? `${user.value.firstName} ${user.value.lastName}` : ''
);

const toggle = () => { isOpen.value = !isOpen.value; };
const close = () => { isOpen.value = false; };

// close on outside click
const onDocumentClick = (event: MouseEvent) => {
	if (isOpen.value && !root.value?.contains(event.target as Node)) close();
};

const onKeydown = (event: KeyboardEvent) => {
	if (event.key === 'Escape' && isOpen.value) {
		close();
		trigger.value?.focus();
	}
};

onMounted(() => {
	document.addEventListener('click', onDocumentClick);
	document.addEventListener('keydown', onKeydown);
	console.log(isLoggedIn.value);
});

onBeforeUnmount(() => {
	document.removeEventListener('click', onDocumentClick);
	document.removeEventListener('keydown', onKeydown);
});

// lets the fullscreen menu close itself after a choice
const handleSelect = () => {
	close();
	emit('select');
};

const handleSignOut = () => {
	store.dispatch('auth/logout');
	handleSelect();
};
</script>

<template>
	<div ref="root" class="user-menu" :class="`user-menu--${props.type}`">
		<!-- desktop: avatar button + dropdown -->
		<template v-if="props.type === 'desktop'">
			<!-- shows either sign-in link or profile icon once the first auth check has finished -->
			<template v-if="isAuthInitialized">
				<!-- logged out: shows sign-in link -->
				<he-navigation-link v-if="!isLoggedIn" to="/sign-in" label="Sign in" />

				<!-- logged in: avatar + dropdown -->
				<template v-else>
					<button ref="trigger" type="button" class="user-menu__trigger" aria-haspopup="menu"
						:aria-expanded="isOpen" :aria-label="fullName ? `Account menu for ${fullName}` : 'Account menu'"
						@click="toggle">
						<img v-if="user" class="user-menu__avatar" :src="user.image" alt="" />
						<span v-else class="user-menu__avatar" aria-hidden="true"></span>
					</button>

					<Transition name="user-menu-fade">
						<div v-if="isOpen" class="user-menu__dropdown" role="menu">
							<div class="user-menu__summary">
								<template v-if="user">
									<span class="user-menu__summary-name">{{ fullName }}</span>
								</template>
								<span v-else class="user-menu__summary-email">Loading...</span>
							</div>

							<router-link to="/profile" class="user-menu__item" role="menuitem" @click="handleSelect">
								Profile
							</router-link>
							<button type="button" class="user-menu__item" role="menuitem" @click="handleSignOut">
								Sign out
							</button>
						</div>
					</Transition>
				</template>
			</template>
		</template>

		<!-- hamburger / fullscreen menu: same entries, shown inline -->
		<template v-else>
			<template v-if="isAuthInitialized && isLoggedIn">
				<div class="user-menu__summary">
					<img v-if="user" class="user-menu__avatar" :src="user.image" alt="" />
					<span v-else class="user-menu__avatar" aria-hidden="true"></span>
					<span class="user-menu__summary-name">{{ fullName || 'Account' }}</span>
				</div>

				<router-link to="/profile" class="user-menu__item" @click="handleSelect">Profile</router-link>
				<button type="button" class="user-menu__item" @click="handleSignOut">Sign out</button>
			</template>

			<router-link v-else-if="isAuthInitialized" to="/sign-in" class="user-menu__item" @click="handleSelect">Sign
				in</router-link>
		</template>
	</div>
</template>
