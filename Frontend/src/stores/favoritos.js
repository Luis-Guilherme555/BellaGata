import { computed, ref, watch } from 'vue'
import { products } from '@/data/produtos.js'

export const favoriteIds = ref([])

export const favoriteSearch = ref('')

export const storageNotice = ref('')

export const FAVORITES_KEY = 'bella-gata-favorites'

export const favoriteProducts = computed(() =>
  products.filter((product) => favoriteIds.value.includes(product.id))
)

export const favoriteCount = computed(() => favoriteProducts.value.length)

export const visibleFavorites = computed(() => {
  const term = favoriteSearch.value.trim().toLowerCase()

  return favoriteProducts.value.filter((product) =>
    `${product.name} ${product.description}`.toLowerCase().includes(term)
  )
})

export function isFavorite(id) {
  return favoriteIds.value.includes(id)
}

export function toggleFavorite(id) {
  favoriteIds.value = isFavorite(id)
    ? favoriteIds.value.filter((savedId) => savedId !== id)
    : [...favoriteIds.value, id]
}

export function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]')

    if (Array.isArray(saved)) {
      favoriteIds.value = [
        ...new Set(saved.filter((id) => products.some((product) => product.id === id)))
      ]
    }
  } catch {
    storageNotice.value = 'Não foi possível carregar os favoritos salvos neste navegador.'
  }
}

loadFavorites()

watch(favoriteIds, (ids) => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids))

    storageNotice.value = ''
  } catch {
    storageNotice.value =
      'Seus favoritos estão disponíveis nesta sessão, mas não foi possível salvá-los neste navegador.'
  }
})
