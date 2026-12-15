import { computed, ref } from 'vue'
import { openProduct } from '@/composables/navegacao.js'

export const cartItems = ref([])

export const cartOpen = ref(false)

export const cartCount = computed(() =>
  cartItems.value.reduce((total, item) => total + item.quantity, 0)
)

export const cartTotal = computed(() =>
  cartItems.value.reduce(
    (total, item) =>
      total +
      Number(item.price.replace('R$ ', '').replace('.', '').replace(',', '.')) * item.quantity,
    0
  )
)
export function addToCart(product, shade = null) {
  if (product.shades?.length) {
    const validShade = product.shades.find((option) => option.id === shade?.id)

    if (!validShade) {
      openProduct(product)

      return
    }

    shade = validShade
  } else {
    shade = null
  }

  const cartKey = `${product.id}:${shade?.id || 'standard'}`

  const existing = cartItems.value.find((item) => item.cartKey === cartKey)

  if (existing) {
    existing.quantity++
  } else {
    cartItems.value.push({
      ...product,

      cartKey,

      shade: shade ? { ...shade } : null,

      quantity: 1
    })
  }

  cartOpen.value = true
}

export function removeFromCart(cartKey) {
  cartItems.value = cartItems.value.filter((item) => item.cartKey !== cartKey)
}

export function changeQuantity(cartKey, amount) {
  const item = cartItems.value.find((product) => product.cartKey === cartKey)

  if (!item) return

  item.quantity += amount

  if (item.quantity <= 0) removeFromCart(cartKey)
}
