export function priceNumber(price) {
  return Number(price.replace('R$ ', '').replace(/\./g, '').replace(',', '.'))
}

export function discountPercent(product) {
  const oldPrice = priceNumber(product.oldPrice)

  return oldPrice > 0 ? ((oldPrice - priceNumber(product.price)) / oldPrice) * 100 : 0
}
export function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
