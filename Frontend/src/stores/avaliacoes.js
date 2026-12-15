import { ref } from 'vue'
import { products } from '@/data/produtos.js'

const STORAGE_KEY = 'bella-gata-reviews'
export const reviews = ref([])
export const reviewsStorageNotice = ref('')

function isValidReview(review) {
  return (
    review &&
    typeof review.id === 'string' &&
    review.id.length <= 100 &&
    products.some((product) => product.id === review.productId) &&
    typeof review.name === 'string' &&
    review.name.trim().length >= 2 &&
    review.name.length <= 80 &&
    Number.isInteger(review.rating) &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.comment === 'string' &&
    review.comment.trim().length >= 10 &&
    review.comment.length <= 1000 &&
    typeof review.shadeId === 'string' &&
    (review.shadeId === '' ||
      products
        .find((product) => product.id === review.productId)
        ?.shades?.some((shade) => shade.id === review.shadeId)) &&
    typeof review.createdAt === 'string' &&
    Number.isFinite(Date.parse(review.createdAt))
  )
}

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  if (Array.isArray(saved)) {
    const ids = new Set()
    reviews.value = saved.filter((review) => {
      if (!isValidReview(review) || ids.has(review.id)) return false
      ids.add(review.id)
      return true
    })
  } else {
    reviewsStorageNotice.value = 'Não foi possível carregar as avaliações salvas.'
  }
} catch {
  reviewsStorageNotice.value = 'Não foi possível carregar as avaliações salvas neste navegador.'
}

function persist(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    reviews.value = next
    reviewsStorageNotice.value = ''
    return true
  } catch {
    reviewsStorageNotice.value =
      'Não foi possível salvar a alteração. Verifique o armazenamento do navegador e tente novamente.'
    return false
  }
}

export function addReview({ productId, name, rating, comment, shadeId = '' }) {
  const review = {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    productId,
    name: name.trim(),
    rating: Number(rating),
    comment: comment.trim(),
    shadeId,
    createdAt: new Date().toISOString()
  }
  if (!isValidReview(review)) return false
  return persist([review, ...reviews.value])
}

export function removeReview(id, productId) {
  return persist(
    reviews.value.filter((review) => !(review.id === id && review.productId === productId))
  )
}
