import type { Module } from 'vuex'
import type { RootState } from '@/store'

export interface StoreProduct {
  id: string | number
  name: string
  price: number
}

export interface CartItem {
  product: StoreProduct
  quantity: number
}

export interface CartState {
  items: CartItem[]
}

export const cartModule: Module<CartState, RootState> = {
  namespaced: true,
  state: (): CartState => ({
    items: [],
  }),
  getters: {
    cartCount(state): number {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },
    cartSubtotal(state): number {
      return state.items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      )
    },
  },
  mutations: {
    ADD_TO_CART(state, product: StoreProduct) {
      const existing = state.items.find((item) => item.product.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ product, quantity: 1 })
      }
    },
    REMOVE_FROM_CART(state, productId: string | number) {
      state.items = state.items.filter((item) => item.product.id !== productId)
    },
    CLEAR_CART(state) {
      state.items = []
    },
  },
  actions: {
    addItem({ commit }, product: StoreProduct) {
      commit('ADD_TO_CART', product)
    },
    removeItem({ commit }, productId: string | number) {
      commit('REMOVE_FROM_CART', productId)
    },
    clearCart({ commit }) {
      commit('CLEAR_CART')
    },
  },
}
