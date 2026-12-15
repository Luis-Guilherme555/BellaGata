<script setup>
import { computed, ref, nextTick } from 'vue'
import { products } from '@/data/produtos.js'
import { consultantQuestions } from '@/data/questionario.js'
import { discountPercent, priceNumber } from '@/utils/moeda.js'
import { profile } from '@/stores/perfil.js'
import { openCatalog, scrollTo } from '@/composables/navegacao.js'
import { Sparkles, Check } from 'lucide-vue-next'
import ProductCard from '@/components/ProductCard.vue'

const consultantStep = ref(0)

const consultantFinished = ref(false)

const consultantAnswers = ref({ category: '', budget: '', priority: '' })

const consultantHeading = ref(null)

const consultantQuestion = computed(() => consultantQuestions[consultantStep.value])

const consultantCanContinue = computed(() =>
  Boolean(consultantAnswers.value[consultantQuestion.value.key])
)

const consultantProducts = computed(() => {
  const answers = consultantAnswers.value

  const budget = answers.budget === 'unlimited' ? Infinity : Number(answers.budget)

  return products
    .filter((product) => {
      const categoryMatches = answers.category === 'Todos' || product.category === answers.category

      return categoryMatches && priceNumber(product.price) <= budget
    })
    .sort((a, b) => {
      if (answers.priority === 'discount') {
        return (
          discountPercent(b) - discountPercent(a) || priceNumber(a.price) - priceNumber(b.price)
        )
      }

      return priceNumber(a.price) - priceNumber(b.price)
    })
    .slice(0, 3)
})

const consultantSummary = computed(() =>
  consultantQuestions.map((question) => {
    return (
      question.options.find((option) => option.value === consultantAnswers.value[question.key])
        ?.label || ''
    )
  })
)

async function focusConsultant() {
  await nextTick()

  consultantHeading.value?.focus({ preventScroll: true })
}

function advanceConsultant() {
  if (!consultantCanContinue.value) return

  if (consultantStep.value < consultantQuestions.length - 1) {
    consultantStep.value++
  } else {
    consultantFinished.value = true
  }

  focusConsultant()
}

function previousConsultant() {
  if (consultantFinished.value) {
    consultantFinished.value = false
  } else if (consultantStep.value > 0) {
    consultantStep.value--
  }

  focusConsultant()
}

function restartConsultant() {
  consultantAnswers.value = { category: '', budget: '', priority: '' }

  consultantStep.value = 0

  consultantFinished.value = false

  focusConsultant()
}
</script>

<template>
  <main class="consultant-page">
    <section class="consultant-hero">
      <button class="link-btn consultant-back" @click="scrollTo('questionario')">
        ← Voltar ao início
      </button>

      <span class="consultant-emblem"><Sparkles :size="30" :stroke-width="1.5" /></span>

      <p class="eyebrow">BELEZA DO SEU JEITO</p>

      <h1>Consultor virtual</h1>

      <p>
        Três perguntas para encontrar opções do nosso catálogo que combinam com suas preferências.
      </p>
    </section>

    <section class="consultant-body">
      <div v-if="!consultantFinished" class="consultant-card">
        <div class="consultant-progress-label">
          <span>Seu momento de beleza</span>

          <span>Etapa {{ consultantStep + 1 }} de {{ consultantQuestions.length }}</span>
        </div>

        <progress
          class="consultant-progress"
          :value="consultantStep + 1"
          :max="consultantQuestions.length"
          aria-label="Progresso do questionário"
        ></progress>

        <h2 ref="consultantHeading" tabindex="-1">{{ consultantQuestion.title }}</h2>

        <p class="consultant-description">{{ consultantQuestion.description }}</p>

        <form @submit.prevent="advanceConsultant">
          <fieldset class="consultant-options" :key="consultantQuestion.key">
            <legend class="consultant-sr-only">{{ consultantQuestion.title }}</legend>

            <label
              v-for="option in consultantQuestion.options"
              :key="option.value"
              class="consultant-option"
              :class="{ selected: consultantAnswers[consultantQuestion.key] === option.value }"
            >
              <input
                v-model="consultantAnswers[consultantQuestion.key]"
                type="radio"
                :name="consultantQuestion.key"
                :value="option.value"
                required
              />

              <span
                ><strong>{{ option.label }}</strong
                ><small>{{ option.detail }}</small></span
              >

              <Check
                v-if="consultantAnswers[consultantQuestion.key] === option.value"
                :size="19"
                aria-hidden="true"
              />
            </label>
          </fieldset>

          <div class="consultant-actions">
            <button
              v-if="consultantStep > 0"
              type="button"
              class="profile-cancel"
              @click="previousConsultant"
            >
              ← Anterior
            </button>

            <button type="submit" class="primary" :disabled="!consultantCanContinue">
              {{
                consultantStep === consultantQuestions.length - 1
                  ? 'Ver minhas sugestões'
                  : 'Próxima pergunta →'
              }}
            </button>
          </div>
        </form>
      </div>

      <div v-else class="consultant-results">
        <p class="eyebrow">SUA SELEÇÃO BELLA GATA</p>

        <h2 ref="consultantHeading" tabindex="-1">
          {{ consultantProducts.length ? 'Uma seleção para você' : 'Vamos ajustar sua seleção?' }}
        </h2>

        <p class="consultant-description">
          Sugestões por categoria, preço e preferência, com base nas suas respostas.
        </p>

        <div class="consultant-tags">
          <span v-for="label in consultantSummary" :key="label">{{ label }}</span>
        </div>

        <div v-if="consultantProducts.length" class="products-grid consultant-grid">
          <ProductCard
            v-for="product in consultantProducts"
            :key="product.id"
            :product="product"
            badge="Para você"
            ><p class="consultant-reason">
              {{ product.category }} · Dentro da faixa escolhida{{
                consultantAnswers.priority === 'discount'
                  ? ` · ${Math.round(discountPercent(product))}% de desconto`
                  : ''
              }}
            </p></ProductCard
          >
        </div>

        <div v-else class="consultant-empty">
          <Sparkles :size="36" :stroke-width="1.5" />

          <h3>Nenhum produto nesta combinação</h3>

          <p>
            O catálogo atual não tem opções para a categoria e o limite escolhidos. Tente outra
            categoria ou faixa de preço.
          </p>
        </div>

        <div class="consultant-results-actions">
          <button class="profile-cancel" @click="previousConsultant">Editar respostas</button>

          <button class="primary" @click="restartConsultant">Refazer questionário</button>

          <button class="link-btn" @click="openCatalog">Explorar todos os produtos →</button>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.consultant-page {
  min-height: 70vh;

  background: #fffafb;
}

.consultant-hero {
  padding: 30px 7% 40px;

  text-align: center;

  background:
    radial-gradient(ellipse at top right, #f8d5df, transparent 65%),
    linear-gradient(120deg, #fff8fa, #fce9ef);

  border-bottom: 1px solid var(--border);
}

.consultant-back {
  display: block;

  padding: 0;

  margin-bottom: 24px;
}

.consultant-emblem {
  display: grid;

  place-items: center;

  width: 70px;

  height: 70px;

  margin: 0 auto 18px;

  border: 1px solid var(--gold-light);

  border-radius: 50%;

  background: #fff8fb;

  color: var(--pink-dark);
}

.consultant-hero h1 {
  margin: 0;

  color: var(--pink-dark);

  font:
    600 clamp(40px, 6vw, 62px)/1.1 'Cormorant Garamond',
    serif;
}

.consultant-hero > p:last-child {
  max-width: 560px;

  margin: 16px auto 0;

  color: #765d62;

  font-size: 14px;

  line-height: 1.8;
}

.consultant-body {
  max-width: 1150px;

  margin: 0 auto;

  padding: 42px 5% 70px;
}

.consultant-card {
  max-width: 740px;

  margin: 0 auto;

  padding: 36px;

  background: white;

  border: 1px solid var(--border);

  border-radius: 18px;

  box-shadow: var(--shadow);
}

.consultant-progress-label {
  display: flex;

  justify-content: space-between;

  gap: 12px;

  color: #765d62;

  font-size: 12px;
}

.consultant-progress {
  display: block;

  appearance: none;

  width: 100%;

  height: 6px;

  border: 0;

  border-radius: 6px;

  overflow: hidden;

  margin: 14px 0 30px;

  background: var(--pink-light);

  color: var(--pink);
}

.consultant-progress::-webkit-progress-bar {
  background: var(--pink-light);
}

.consultant-progress::-webkit-progress-value {
  background: var(--pink);
}

.consultant-progress::-moz-progress-bar {
  background: var(--pink);
}

.consultant-card h2,
.consultant-results h2 {
  margin: 0;

  color: #a46c48;

  font:
    600 36px/1.15 'Cormorant Garamond',
    serif;
}

.consultant-description {
  color: #765d62;

  font-size: 13px;

  line-height: 1.8;

  margin: 12px 0 25px;
}

.consultant-options {
  display: grid;

  gap: 12px;

  margin: 0;

  padding: 0;

  border: 0;

  min-width: 0;
}

.consultant-option {
  display: flex;

  align-items: center;

  gap: 14px;

  padding: 18px;

  border: 1px solid var(--border);

  border-radius: 12px;

  background: #fffcfd;

  cursor: pointer;

  color: var(--pink-dark);
}

.consultant-option:hover {
  border-color: var(--pink);
}

.consultant-option.selected {
  border-color: var(--pink);

  background: var(--pink-soft);
}

.consultant-option input {
  accent-color: var(--pink-dark);

  width: 17px;

  height: 17px;

  flex-shrink: 0;

  margin: 0;
}

.consultant-option > span {
  flex: 1;
}

.consultant-option strong {
  display: block;

  font-size: 14px;
}

.consultant-option small {
  display: block;

  margin-top: 5px;

  color: #765d62;

  font-size: 12px;

  line-height: 1.6;
}

.consultant-actions {
  display: flex;

  flex-wrap: wrap;

  justify-content: flex-end;

  gap: 14px;

  margin-top: 28px;
}

.consultant-actions .primary:disabled {
  opacity: 0.5;

  cursor: not-allowed;

  box-shadow: none;
}

.consultant-tags {
  display: flex;

  flex-wrap: wrap;

  gap: 8px;

  margin-bottom: 28px;
}

.consultant-tags span {
  padding: 8px 14px;

  border: 1px solid #efcfd8;

  border-radius: 22px;

  background: white;

  color: var(--pink-dark);

  font-size: 12px;
}

.consultant-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.consultant-results-actions {
  display: flex;

  flex-wrap: wrap;

  align-items: center;

  gap: 15px;

  margin-top: 30px;
}

.consultant-empty {
  text-align: center;

  padding: 40px 24px;

  border: 1px solid var(--border);

  border-radius: 16px;

  background: white;

  color: var(--pink-dark);
}

.consultant-empty h3 {
  color: #a46c48;

  font:
    600 30px 'Cormorant Garamond',
    serif;
}

.consultant-empty p {
  max-width: 500px;

  margin: 0 auto;

  color: #765d62;

  font-size: 14px;

  line-height: 1.8;
}

.consultant-page button:focus-visible,
.consultant-option:focus-within {
  outline: 2px solid var(--pink-dark);

  outline-offset: 4px;
}

@media (max-width: 800px) {
  .consultant-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .consultant-card {
    padding: 24px 18px;
  }
}

@media (max-width: 480px) {
  .consultant-card h2,
  .consultant-results h2 {
    font-size: 30px;
  }
}

@media (max-width: 480px) {
  .consultant-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .consultant-actions,
  .consultant-results-actions {
    flex-direction: column;

    align-items: stretch;
  }
}

@media (max-width: 480px) {
  .consultant-progress-label {
    font-size: 10px;
  }
}
</style>
