import type { InjectionKey } from 'vue'
import { createStore, Store, useStore as baseUseStore } from 'vuex'
import { cartModule, type CartState } from './modules/cart'

export interface RootState {
  cart?: CartState
}

export const storeKey: InjectionKey<Store<RootState>> = Symbol('store')

export const store = createStore<RootState>({
  modules: {
    cart: cartModule,
  },
})

export function useStore() {
  return baseUseStore(storeKey)
}
