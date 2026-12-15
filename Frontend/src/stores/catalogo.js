import { computed, ref } from 'vue'
import { products } from '@/data/produtos.js'
import { priceNumber } from '@/utils/moeda.js'
import { addToCart } from '@/stores/sacola.js'
import router from '@/router'

export const activeCategory = ref('Todos')

export const search = ref('')
export const catalogTone = ref('')

export const catalogUndertone = ref('')

export const catalogSort = ref('featured')

export const selectedProductId = computed(() => Number(router.currentRoute.value.params.id))

export const selectedShadeId = ref('')

export const shadeNotice = ref('')

export const selectedProduct = computed(
  () => products.find((product) => product.id === selectedProductId.value) || null
)

export const selectedShade = computed(
  () => selectedProduct.value?.shades?.find((shade) => shade.id === selectedShadeId.value) || null
)

export function matchingShades(product) {
  return (product.shades || []).filter((shade) => {
    return (
      (!catalogTone.value || shade.tone === catalogTone.value) &&
      (!catalogUndertone.value || shade.undertone === catalogUndertone.value)
    )
  })
}

export const catalogProducts = computed(() => {
  const term = search.value.trim().toLocaleLowerCase('pt-BR')

  const list = products.filter((product) => {
    const matchesCategory =
      activeCategory.value === 'Todos' || product.category === activeCategory.value

    const matchesSearch =
      !term || `${product.name} ${product.description}`.toLocaleLowerCase('pt-BR').includes(term)

    const matchesTone =
      (!catalogTone.value && !catalogUndertone.value) || matchingShades(product).length > 0

    return matchesCategory && matchesSearch && matchesTone
  })

  if (catalogSort.value === 'price-asc')
    list.sort((a, b) => priceNumber(a.price) - priceNumber(b.price))

  if (catalogSort.value === 'price-desc')
    list.sort((a, b) => priceNumber(b.price) - priceNumber(a.price))

  if (catalogSort.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))

  return list
})

export function clearCatalogFilters() {
  search.value = ''

  activeCategory.value = 'Todos'

  catalogTone.value = ''

  catalogUndertone.value = ''

  catalogSort.value = 'featured'
}

export function chooseShade(shade) {
  selectedShadeId.value = shade.id

  shadeNotice.value = ''
}

export function addSelectedProduct() {
  if (!selectedProduct.value) return

  if (selectedProduct.value.shades?.length && !selectedShade.value) {
    shadeNotice.value = 'Selecione uma tonalidade antes de adicionar à sacola.'

    return
  }

  addToCart(selectedProduct.value, selectedShade.value)
}

// Preencha com os links oficiais quando forem fornecidos pela Bella Gata.
export const filteredProducts = computed(() => {
  const term = search.value.trim().toLowerCase()

  return products.filter((product) => {
    const matchesCategory =
      activeCategory.value === 'Todos' || product.category === activeCategory.value

    const matchesSearch =
      !term || `${product.name} ${product.description}`.toLowerCase().includes(term)

    return matchesCategory && matchesSearch
  })
})
