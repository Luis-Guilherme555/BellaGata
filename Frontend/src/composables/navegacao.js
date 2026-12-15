import { computed, nextTick } from 'vue'
import { products } from '@/data/produtos.js'
import { informationPages } from '@/data/loja.js'
import { profile } from '@/stores/perfil.js'
import { cartOpen } from '@/stores/sacola.js'
import { selectedShadeId, shadeNotice } from '@/stores/catalogo.js'
import router from '@/router'

export const activePage = computed(
  () => router.currentRoute.value.meta.page || router.currentRoute.value.name
)

export function openCatalog() {
  return router.push({ name: 'products' })
}
export function openProduct(product) {
  selectedShadeId.value = ''
  shadeNotice.value = ''
  return router.push({ name: 'product', params: { id: product.id } })
}
export function openFavorites() {
  return router.push({ name: 'favorites' })
}
export function openProfile() {
  return router.push({ name: 'profile' })
}
export function openConsultant() {
  return router.push({ name: 'consultant' })
}
export function openCheckout() {
  cartOpen.value = false
  return router.push({ name: 'checkout' })
}
export function openInformationPage(page) {
  if (informationPages[page]) return router.push({ name: page })
}
export function openHelpAction(action) {
  if (action === 'consultant') return openConsultant()
  if (action === 'favorites') return openFavorites()
  return openInformationPage(action)
}
export async function scrollTo(id) {
  await router.push({ name: 'home', hash: '#' + id })
  await nextTick()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
