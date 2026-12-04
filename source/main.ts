import { createApp } from 'vue';
import App from './App.vue';
import GlobalComponents from '@/components';
import router from './router/index.ts';
import { store, storeKey } from '@/store';

const app = createApp(App);

app.use(store, storeKey);
app.use(router);
app.use(GlobalComponents);

// ask the api who is signed in (the token cookies are sent automatically);
// the action never throws: no valid session just leaves the user empty and marks auth as initialized
store.dispatch('auth/fetchUser').catch(() => {});

app.mount('#app');
