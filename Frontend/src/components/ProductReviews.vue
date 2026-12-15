<script setup>
import { computed, ref, watch } from 'vue'
import { Star, MessageSquare, SlidersHorizontal } from 'lucide-vue-next'
import { profile } from '@/stores/perfil.js'
import { addReview, removeReview, reviews, reviewsStorageNotice } from '@/stores/avaliacoes.js'

const props = defineProps({ product: { type: Object, required: true } })
const rating = ref(0)
const name = ref('')
const comment = ref('')
const shadeId = ref('')
const filter = ref('all')
const sort = ref('recent')
const submitted = ref(false)
const success = ref('')
const pendingDelete = ref(null)
const productReviews = computed(() =>
  reviews.value.filter((review) => review.productId === props.product.id)
)
const average = computed(() =>
  productReviews.value.length
    ? productReviews.value.reduce((total, review) => total + review.rating, 0) /
      productReviews.value.length
    : 0
)
const averageLabel = computed(() =>
  average.value.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
)
const distribution = computed(() =>
  [5, 4, 3, 2, 1].map((stars) => {
    const count = productReviews.value.filter((review) => review.rating === stars).length
    return {
      stars,
      count,
      percentage: productReviews.value.length ? (count / productReviews.value.length) * 100 : 0
    }
  })
)
const visibleReviews = computed(() => {
  return productReviews.value
    .filter((review) => filter.value === 'all' || review.rating === Number(filter.value))
    .sort((a, b) => {
      if (sort.value === 'highest' && a.rating !== b.rating) return b.rating - a.rating
      if (sort.value === 'lowest' && a.rating !== b.rating) return a.rating - b.rating
      return Date.parse(b.createdAt) - Date.parse(a.createdAt)
    })
})
const errors = computed(() => ({
  rating: rating.value < 1 ? 'Selecione uma nota de 1 a 5 estrelas.' : '',
  name: name.value.trim().length < 2 ? 'Informe seu nome com pelo menos dois caracteres.' : '',
  comment:
    comment.value.trim().length < 10 ? 'Conte sua experiência em pelo menos 10 caracteres.' : ''
}))
watch(
  () => props.product.id,
  () => {
    rating.value = 0
    name.value = profile.value.name
    comment.value = ''
    shadeId.value = ''
    filter.value = 'all'
    sort.value = 'recent'
    submitted.value = false
    success.value = ''
    pendingDelete.value = null
  },
  { immediate: true }
)
function submitReview() {
  submitted.value = true
  success.value = ''
  const firstError = Object.keys(errors.value).find((key) => errors.value[key])
  if (firstError) {
    document.getElementById(`review-${props.product.id}-${firstError}`)?.focus()
    return
  }
  if (
    !addReview({
      productId: props.product.id,
      name: name.value,
      rating: rating.value,
      comment: comment.value,
      shadeId: shadeId.value
    })
  )
    return
  rating.value = 0
  comment.value = ''
  shadeId.value = ''
  submitted.value = false
  filter.value = 'all'
  sort.value = 'recent'
  success.value = 'Sua avaliação foi salva. Obrigada por compartilhar sua experiência!'
}
function deleteReview(id) {
  if (removeReview(id, props.product.id)) {
    pendingDelete.value = null
    success.value = 'Avaliação removida.'
  }
}
function shadeLabel(id) {
  const shade = props.product.shades?.find((item) => item.id === id)
  return shade ? `Tom ${shade.code} · ${shade.name}` : ''
}
function formatDate(date) {
  return new Date(date).toLocaleDateString('pt-BR')
}
</script>

<template>
  <section class="reviews-section" :aria-labelledby="`reviews-title-${product.id}`">
    <div class="reviews-heading">
      <div>
        <p class="eyebrow">QUEM USA, CONTA</p>
        <h2 :id="`reviews-title-${product.id}`">Avaliações do produto</h2>
        <p>Compartilhe como foi sua experiência com {{ product.name }}.</p>
      </div>
      <MessageSquare :size="30" :stroke-width="1.5" aria-hidden="true" />
    </div>

    <div class="reviews-overview">
      <div class="reviews-score" aria-live="polite">
        <strong>{{ productReviews.length ? averageLabel : '—' }}</strong>
        <div
          class="review-stars"
          :aria-label="
            productReviews.length ? `Média ${averageLabel} de 5 estrelas` : 'Sem notas ainda'
          "
          role="img"
        >
          <Star
            v-for="star in 5"
            :key="star"
            :size="20"
            :fill="productReviews.length && star <= Math.round(average) ? 'currentColor' : 'none'"
            aria-hidden="true"
          />
        </div>
        <span
          >{{ productReviews.length }}
          {{ productReviews.length === 1 ? 'avaliação' : 'avaliações' }}</span
        >
      </div>
      <div class="reviews-distribution" aria-label="Distribuição das notas">
        <button
          v-for="item in distribution"
          :key="item.stars"
          type="button"
          :aria-pressed="filter === String(item.stars)"
          :aria-label="`${item.stars} estrelas: ${item.count} avaliações. Filtrar por esta nota`"
          @click="filter = filter === String(item.stars) ? 'all' : String(item.stars)"
        >
          <span>{{ item.stars }} <Star :size="13" fill="currentColor" aria-hidden="true" /></span>
          <span class="reviews-bar" aria-hidden="true"
            ><span :style="{ width: `${item.percentage}%` }"></span
          ></span>
          <span>{{ item.count }}</span>
        </button>
      </div>
    </div>

    <div class="reviews-layout">
      <form class="review-form" novalidate @submit.prevent="submitReview">
        <h3>Deixe sua avaliação</h3>
        <fieldset class="review-rating">
          <legend>Sua nota</legend>
          <div class="review-rating-options">
            <label v-for="star in 5" :key="star" :class="{ selected: rating >= star }">
              <input
                :id="star === 1 ? `review-${product.id}-rating` : undefined"
                v-model="rating"
                type="radio"
                :name="`rating-${product.id}`"
                :value="star"
                :aria-label="`${star} ${star === 1 ? 'estrela' : 'estrelas'}`"
                :aria-invalid="submitted && Boolean(errors.rating)"
                :aria-describedby="
                  submitted && errors.rating ? `rating-error-${product.id}` : undefined
                "
              />
              <Star
                :size="29"
                :fill="rating >= star ? 'currentColor' : 'none'"
                aria-hidden="true"
              />
            </label>
          </div>
          <p
            v-if="submitted && errors.rating"
            :id="`rating-error-${product.id}`"
            class="review-error"
          >
            {{ errors.rating }}
          </p>
        </fieldset>
        <label class="review-field"
          >Seu nome
          <input
            :id="`review-${product.id}-name`"
            v-model="name"
            autocomplete="name"
            maxlength="80"
            required
            :aria-invalid="submitted && Boolean(errors.name)"
            :aria-describedby="submitted && errors.name ? `name-error-${product.id}` : undefined"
            placeholder="Como você quer aparecer?"
          />
          <span
            v-if="submitted && errors.name"
            :id="`name-error-${product.id}`"
            class="review-error"
            >{{ errors.name }}</span
          >
        </label>
        <label v-if="product.shades?.length" class="review-field"
          >Tonalidade utilizada (opcional)
          <select v-model="shadeId">
            <option value="">Não informar</option>
            <option v-for="shade in product.shades" :key="shade.id" :value="shade.id">
              {{ shade.code }} — {{ shade.name }}
            </option>
          </select>
        </label>
        <label class="review-field"
          >Sua experiência
          <textarea
            :id="`review-${product.id}-comment`"
            v-model="comment"
            rows="5"
            maxlength="1000"
            required
            :aria-invalid="submitted && Boolean(errors.comment)"
            :aria-describedby="
              submitted && errors.comment ? `comment-error-${product.id}` : undefined
            "
            placeholder="O que você achou do produto? Conte sobre o acabamento, a aplicação ou o uso no dia a dia."
          ></textarea>
          <small>{{ comment.length }}/1000 caracteres</small>
          <span
            v-if="submitted && errors.comment"
            :id="`comment-error-${product.id}`"
            class="review-error"
            >{{ errors.comment }}</span
          >
        </label>
        <button type="submit" class="primary">Salvar avaliação</button>
      </form>

      <div class="reviews-list-area">
        <p v-if="reviewsStorageNotice" class="review-storage-error" role="alert">
          {{ reviewsStorageNotice }}
        </p>
        <p v-if="success" class="review-success" role="status">{{ success }}</p>
        <div class="reviews-toolbar">
          <label
            ><SlidersHorizontal :size="16" aria-hidden="true" /> Nota
            <select v-model="filter">
              <option value="all">Todas</option>
              <option v-for="star in 5" :key="star" :value="String(star)">
                {{ star }} {{ star === 1 ? 'estrela' : 'estrelas' }}
              </option>
            </select>
          </label>
          <label
            >Ordenar
            <select v-model="sort">
              <option value="recent">Mais recentes</option>
              <option value="highest">Maior nota</option>
              <option value="lowest">Menor nota</option>
            </select>
          </label>
        </div>
        <p class="reviews-result-count" role="status">
          {{ visibleReviews.length }}
          {{ visibleReviews.length === 1 ? 'avaliação encontrada' : 'avaliações encontradas' }}
        </p>
        <article v-for="review in visibleReviews" :key="review.id" class="review-card">
          <div class="review-card-heading">
            <strong>{{ review.name }}</strong
            ><time :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
          </div>
          <div class="review-stars" role="img" :aria-label="`${review.rating} de 5 estrelas`">
            <Star
              v-for="star in 5"
              :key="star"
              :size="17"
              :fill="star <= review.rating ? 'currentColor' : 'none'"
              aria-hidden="true"
            />
          </div>
          <span v-if="review.shadeId" class="review-shade">{{ shadeLabel(review.shadeId) }}</span>
          <p class="review-comment">{{ review.comment }}</p>
          <div v-if="pendingDelete === review.id" class="review-delete-confirm">
            <p>Remover esta avaliação?</p>
            <button type="button" class="link-btn" @click="deleteReview(review.id)">
              Sim, remover
            </button>
            <button type="button" class="link-btn" @click="pendingDelete = null">Cancelar</button>
          </div>
          <button v-else type="button" class="review-remove" @click="pendingDelete = review.id">
            Remover avaliação
          </button>
        </article>
        <div v-if="!visibleReviews.length" class="reviews-empty">
          <MessageSquare :size="32" :stroke-width="1.4" aria-hidden="true" />
          <h3>
            {{
              productReviews.length
                ? 'Nenhuma avaliação com essa nota'
                : 'Seja a primeira pessoa a avaliar'
            }}
          </h3>
          <p>
            {{
              productReviews.length
                ? 'Escolha outra nota para ver mais experiências.'
                : 'Sua experiência pode ajudar na escolha de outras clientes.'
            }}
          </p>
          <button v-if="filter !== 'all'" class="link-btn" @click="filter = 'all'">
            Ver todas as avaliações
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reviews-section {
  margin-top: 55px;
  padding-top: 35px;
  border-top: 1px solid var(--border);
}
.reviews-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  color: var(--pink-dark);
}
.reviews-heading h2 {
  margin: 0;
  font:
    600 38px/1.15 'Cormorant Garamond',
    serif;
  color: #a46c48;
}
.reviews-heading > div > p:last-child {
  font-size: 14px;
  line-height: 1.8;
  color: #765d62;
}
.reviews-overview {
  display: flex;
  align-items: center;
  gap: 45px;
  padding: 26px;
  margin: 25px 0;
  border: 1px solid var(--border);
  border-radius: 15px;
  background: white;
}
.reviews-score {
  display: grid;
  justify-items: center;
  gap: 9px;
  min-width: 140px;
}
.reviews-score > strong {
  font:
    600 55px/1 'Cormorant Garamond',
    serif;
  color: var(--pink-dark);
}
.reviews-score > span {
  font-size: 12px;
  color: #765d62;
}
.review-stars {
  display: flex;
  gap: 3px;
  color: var(--pink);
}
.reviews-distribution {
  display: grid;
  gap: 8px;
  width: min(100%, 440px);
}
.reviews-distribution button {
  display: flex;
  align-items: center;
  gap: 12px;
  border: 0;
  padding: 4px;
  background: transparent;
  color: #765d62;
  font-size: 12px;
}
.reviews-distribution button[aria-pressed='true'] {
  color: var(--pink-dark);
  font-weight: 700;
}
.reviews-distribution button > span:first-child {
  display: flex;
  align-items: center;
  gap: 5px;
}
.reviews-distribution button > span:last-child {
  min-width: 20px;
}
.reviews-bar {
  flex: 1;
  height: 8px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--pink-light);
}
.reviews-bar > span {
  display: block;
  height: 100%;
  background: var(--pink);
  border-radius: inherit;
}
.reviews-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 28px;
  align-items: start;
}
.review-form {
  display: grid;
  gap: 20px;
  padding: 26px;
  background: white;
  border: 1px solid var(--border);
  border-radius: 15px;
}
.review-form h3 {
  margin: 0;
  font:
    600 29px 'Cormorant Garamond',
    serif;
  color: #a46c48;
}
.review-rating {
  border: 0;
  padding: 0;
  margin: 0;
}
.review-rating legend,
.review-field {
  color: #684b53;
  font-size: 13px;
  font-weight: 600;
}
.review-rating-options {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}
.review-rating-options label {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 40px;
  color: #c892a3;
  cursor: pointer;
  border-radius: 6px;
}
.review-rating-options label.selected {
  color: var(--pink-dark);
}
.review-rating-options input {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  margin: 0;
}
.review-field {
  display: grid;
  gap: 9px;
  min-width: 0;
}
.review-field input,
.review-field textarea,
.review-field select,
.reviews-toolbar select {
  width: 100%;
  min-width: 0;
  padding: 12px;
  border: 1px solid #efcfd8;
  border-radius: 9px;
  background: #fffcfd;
  color: var(--text);
  font: inherit;
  font-size: 13px;
  font-weight: 400;
}
.review-field textarea {
  resize: vertical;
  min-height: 120px;
}
.review-field small {
  text-align: right;
  font-weight: 400;
  font-size: 11px;
  color: #765d62;
}
.review-error {
  font-size: 12px;
  line-height: 1.6;
  color: #972848;
  font-weight: 400;
}
.review-field [aria-invalid='true'] {
  border-color: #972848;
}
.reviews-list-area {
  min-width: 0;
}
.reviews-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.reviews-toolbar label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #765d62;
}
.reviews-toolbar select {
  width: auto;
  padding: 9px;
}
.reviews-result-count {
  color: #765d62;
  font-size: 12px;
  margin: 18px 0;
}
.review-card {
  padding: 22px;
  margin-bottom: 15px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: white;
}
.review-card-heading {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}
.review-card-heading strong {
  color: #684b53;
  font-size: 14px;
  overflow-wrap: anywhere;
}
.review-card-heading time {
  font-size: 11px;
  color: #765d62;
}
.review-shade {
  display: inline-block;
  margin-top: 14px;
  padding: 6px 10px;
  border-radius: 15px;
  background: var(--pink-light);
  color: var(--pink-dark);
  font-size: 11px;
}
.review-comment {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 14px;
  color: #765d62;
  line-height: 1.8;
}
.review-remove {
  padding: 0;
  border: 0;
  background: transparent;
  color: #765d62;
  font-size: 11px;
  text-decoration: underline;
}
.review-delete-confirm {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
}
.review-delete-confirm p {
  width: 100%;
  margin: 0;
}
.review-delete-confirm .link-btn {
  padding: 0;
  font-size: 12px;
}
.review-success,
.review-storage-error {
  padding: 14px;
  border-radius: 9px;
  background: var(--pink-light);
  color: #754c55;
  font-size: 13px;
  line-height: 1.7;
}
.review-storage-error {
  color: #972848;
}
.reviews-empty {
  text-align: center;
  padding: 40px 20px;
  color: var(--pink-dark);
}
.reviews-empty h3 {
  font:
    600 27px 'Cormorant Garamond',
    serif;
  color: #a46c48;
}
.reviews-empty p {
  color: #765d62;
  font-size: 13px;
  line-height: 1.8;
}
.reviews-section button:focus-visible,
.reviews-section input:focus-visible,
.reviews-section select:focus-visible,
.reviews-section textarea:focus-visible,
.review-rating-options label:focus-within {
  outline: 2px solid var(--pink-dark);
  outline-offset: 3px;
}
@media (max-width: 800px) {
  .reviews-layout {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 480px) {
  .reviews-overview {
    flex-direction: column;
    gap: 25px;
    padding: 22px 18px;
  }
  .review-form {
    padding: 22px 18px;
  }
  .reviews-heading h2 {
    font-size: 32px;
  }
  .reviews-toolbar {
    flex-direction: column;
  }
  .reviews-toolbar select {
    flex: 1;
  }
}
</style>
