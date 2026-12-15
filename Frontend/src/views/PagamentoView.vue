<script setup>
import { computed, ref, watch, nextTick, onMounted } from 'vue'
import { formatPrice, priceNumber } from '@/utils/moeda.js'
import { profile } from '@/stores/perfil.js'
import { cartCount, cartItems, changeQuantity, removeFromCart } from '@/stores/sacola.js'
import { openCatalog, scrollTo } from '@/composables/navegacao.js'
import { Truck, CreditCard, Check, ShoppingBag } from 'lucide-vue-next'
import PixIcon from '@/components/PixIcon.vue'

const checkoutStep = ref(0)

const checkoutDeliveryMethod = ref('delivery')

const checkoutHeading = ref(null)

const checkoutCustomer = ref({ name: '', email: '', phone: '' })

const checkoutAddress = ref({
  cep: '',
  street: '',
  number: '',
  complement: '',
  district: '',
  city: '',
  state: ''
})

const checkoutPayment = ref('pix')

const checkoutInstallments = ref('1')

const checkoutSteps = ['Entrega', 'Pagamento', 'Revisão']

const brazilStates = [
  'AC',
  'AL',
  'AP',
  'AM',
  'BA',
  'CE',
  'DF',
  'ES',
  'GO',
  'MA',
  'MT',
  'MS',
  'MG',
  'PA',
  'PB',
  'PR',
  'PE',
  'PI',
  'RJ',
  'RN',
  'RS',
  'RO',
  'RR',
  'SC',
  'SP',
  'SE',
  'TO'
]

const checkoutSubtotalCents = computed(() =>
  cartItems.value.reduce((total, item) => {
    return total + Math.round(priceNumber(item.price) * 100) * item.quantity
  }, 0)
)

const checkoutShippingCents = computed(() =>
  checkoutDeliveryMethod.value === 'pickup' || checkoutSubtotalCents.value > 19900 ? 0 : null
)

const checkoutTotalCents = computed(() =>
  checkoutShippingCents.value === null
    ? null
    : checkoutSubtotalCents.value + checkoutShippingCents.value
)

const checkoutPaymentLabel = computed(() =>
  checkoutPayment.value === 'pix' ? 'Pix' : `Cartão de crédito · ${checkoutInstallments.value}x`
)

const checkoutSubmitted = ref(false)

const checkoutErrors = computed(() => {
  const customer = checkoutCustomer.value

  const address = checkoutAddress.value

  const errors = {}

  const phoneDigits = customer.phone.replace(/\D/g, '')

  const nationalPhone =
    phoneDigits.startsWith('55') && phoneDigits.length > 11 ? phoneDigits.slice(2) : phoneDigits

  if (customer.name.trim().length < 2)
    errors.name = 'Informe seu nome com pelo menos dois caracteres.'

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim()))
    errors.email = 'Informe um e-mail válido, como nome@exemplo.com.'

  if (!/^[0-9 ()+.-]+$/.test(customer.phone.trim()) || !/^\d{10,11}$/.test(nationalPhone))
    errors.phone = 'Informe o telefone com DDD, como (11) 99999-9999.'

  if (checkoutDeliveryMethod.value === 'delivery') {
    if (!/^\d{5}-?\d{3}$/.test(address.cep.trim()))
      errors.cep = 'Informe os 8 números do CEP, com ou sem hífen.'

    if (!address.street.trim()) errors.street = 'Informe a rua ou avenida.'

    if (!address.number.trim()) errors.number = 'Informe o número ou S/N.'

    if (!address.district.trim()) errors.district = 'Informe o bairro.'

    if (!address.city.trim()) errors.city = 'Informe a cidade.'

    if (!brazilStates.includes(address.state)) errors.state = 'Selecione o estado.'
  }

  return errors
})

const checkoutDeliveryValid = computed(() => Object.keys(checkoutErrors.value).length === 0)

async function focusCheckout() {
  await nextTick()

  checkoutHeading.value?.focus({ preventScroll: true })

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  checkoutCustomer.value = { ...profile.value }
})
watch(cartCount, (count) => {
  if (!count) checkoutStep.value = 0
})

async function advanceCheckout() {
  if (!cartItems.value.length) return

  checkoutSubmitted.value = true

  if (!checkoutDeliveryValid.value) {
    checkoutStep.value = 0

    await nextTick()

    const firstField = Object.keys(checkoutErrors.value)[0]

    document.getElementById(`checkout-${firstField}`)?.focus()

    return
  }

  if (checkoutStep.value === 1 && !['pix', 'credit'].includes(checkoutPayment.value)) return

  checkoutSubmitted.value = false

  checkoutStep.value = Math.min(checkoutStep.value + 1, 2)

  focusCheckout()
}

function editCheckout(step) {
  checkoutStep.value = step === 1 && checkoutDeliveryValid.value ? 1 : 0

  focusCheckout()
}
</script>

<template>
  <main class="checkout-page">
    <div class="checkout-container">
      <button class="link-btn checkout-back" @click="openCatalog">← Continuar comprando</button>

      <p class="eyebrow">SEU MOMENTO BELLA GATA</p>

      <h1 ref="checkoutHeading" tabindex="-1">Finalizar compra</h1>

      <template v-if="cartItems.length">
        <ol class="checkout-steps" aria-label="Etapas da compra">
          <li
            v-for="(step, index) in checkoutSteps"
            :key="step"
            :class="{ active: checkoutStep === index, completed: checkoutStep > index }"
            :aria-current="checkoutStep === index ? 'step' : undefined"
          >
            <span>{{ index + 1 }}</span
            >{{ step }}
          </li>
        </ol>

        <div class="checkout-layout">
          <section class="checkout-panel" aria-label="Dados da compra">
            <form v-if="checkoutStep === 0" novalidate @submit.prevent="advanceCheckout">
              <h2>Quem vai receber?</h2>

              <p class="checkout-intro">
                Confira seus dados e escolha como deseja receber a compra.
              </p>

              <div class="checkout-fields">
                <label class="checkout-field checkout-wide"
                  >Nome completo

                  <input
                    v-model="checkoutCustomer.name"
                    id="checkout-name"
                    :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.name)"
                    :aria-describedby="
                      checkoutSubmitted && checkoutErrors.name ? 'checkout-error-name' : undefined
                    "
                    name="name"
                    autocomplete="name"
                    required
                    minlength="2"
                    maxlength="100"
                  />

                  <span
                    v-if="checkoutSubmitted && checkoutErrors.name"
                    id="checkout-error-name"
                    class="checkout-field-error"
                    >{{ checkoutErrors.name }}</span
                  >
                </label>

                <label class="checkout-field"
                  >E-mail

                  <input
                    v-model="checkoutCustomer.email"
                    id="checkout-email"
                    :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.email)"
                    :aria-describedby="
                      checkoutSubmitted && checkoutErrors.email ? 'checkout-error-email' : undefined
                    "
                    type="email"
                    name="email"
                    autocomplete="email"
                    required
                    maxlength="254"
                  />

                  <span
                    v-if="checkoutSubmitted && checkoutErrors.email"
                    id="checkout-error-email"
                    class="checkout-field-error"
                    >{{ checkoutErrors.email }}</span
                  >
                </label>

                <label class="checkout-field"
                  >Telefone

                  <input
                    v-model="checkoutCustomer.phone"
                    id="checkout-phone"
                    :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.phone)"
                    :aria-describedby="
                      checkoutSubmitted && checkoutErrors.phone ? 'checkout-error-phone' : undefined
                    "
                    type="tel"
                    name="tel"
                    autocomplete="tel"
                    required
                    minlength="10"
                    maxlength="25"
                    placeholder="(00) 00000-0000"
                  />

                  <span
                    v-if="checkoutSubmitted && checkoutErrors.phone"
                    id="checkout-error-phone"
                    class="checkout-field-error"
                    >{{ checkoutErrors.phone }}</span
                  >
                </label>
              </div>

              <fieldset class="checkout-methods checkout-delivery-options">
                <legend>Como deseja receber?</legend>

                <label
                  class="checkout-method"
                  :class="{ selected: checkoutDeliveryMethod === 'delivery' }"
                >
                  <input
                    v-model="checkoutDeliveryMethod"
                    type="radio"
                    name="delivery-method"
                    value="delivery"
                  />

                  <Truck :size="25" />

                  <span
                    ><strong>Receber no endereço</strong
                    ><small>Entrega no endereço informado</small></span
                  >
                </label>

                <label
                  class="checkout-method"
                  :class="{ selected: checkoutDeliveryMethod === 'pickup' }"
                >
                  <input
                    v-model="checkoutDeliveryMethod"
                    type="radio"
                    name="delivery-method"
                    value="pickup"
                  />

                  <ShoppingBag :size="25" />

                  <span><strong>Retirar na loja</strong><small>Sem custo de frete</small></span>
                </label>
              </fieldset>

              <template v-if="checkoutDeliveryMethod === 'delivery'">
                <h2 class="checkout-address-title">Endereço de entrega</h2>

                <div class="checkout-fields">
                  <label class="checkout-field"
                    >CEP

                    <input
                      v-model="checkoutAddress.cep"
                      id="checkout-cep"
                      :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.cep)"
                      :aria-describedby="
                        checkoutSubmitted && checkoutErrors.cep ? 'checkout-error-cep' : undefined
                      "
                      name="postal-code"
                      autocomplete="postal-code"
                      inputmode="numeric"
                      pattern="[0-9]{5}-?[0-9]{3}"
                      title="Informe um CEP com 8 números, como 00000-000"
                      placeholder="00000-000"
                      required
                      maxlength="9"
                    />

                    <span
                      v-if="checkoutSubmitted && checkoutErrors.cep"
                      id="checkout-error-cep"
                      class="checkout-field-error"
                      >{{ checkoutErrors.cep }}</span
                    >
                  </label>

                  <label class="checkout-field"
                    >Estado

                    <select
                      v-model="checkoutAddress.state"
                      id="checkout-state"
                      :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.state)"
                      :aria-describedby="
                        checkoutSubmitted && checkoutErrors.state
                          ? 'checkout-error-state'
                          : undefined
                      "
                      name="address-level1"
                      autocomplete="address-level1"
                      required
                    >
                      <option disabled value="">Selecione</option>

                      <option v-for="state in brazilStates" :key="state" :value="state">
                        {{ state }}
                      </option>
                    </select>

                    <span
                      v-if="checkoutSubmitted && checkoutErrors.state"
                      id="checkout-error-state"
                      class="checkout-field-error"
                      >{{ checkoutErrors.state }}</span
                    >
                  </label>

                  <label class="checkout-field checkout-wide"
                    >Rua ou avenida

                    <input
                      v-model="checkoutAddress.street"
                      id="checkout-street"
                      :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.street)"
                      :aria-describedby="
                        checkoutSubmitted && checkoutErrors.street
                          ? 'checkout-error-street'
                          : undefined
                      "
                      name="address-line1"
                      autocomplete="address-line1"
                      required
                      maxlength="150"
                    />

                    <span
                      v-if="checkoutSubmitted && checkoutErrors.street"
                      id="checkout-error-street"
                      class="checkout-field-error"
                      >{{ checkoutErrors.street }}</span
                    >
                  </label>

                  <label class="checkout-field"
                    >Número

                    <input
                      v-model="checkoutAddress.number"
                      id="checkout-number"
                      :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.number)"
                      :aria-describedby="
                        checkoutSubmitted && checkoutErrors.number
                          ? 'checkout-error-number'
                          : undefined
                      "
                      required
                      maxlength="15"
                      placeholder="Número ou S/N"
                    />

                    <span
                      v-if="checkoutSubmitted && checkoutErrors.number"
                      id="checkout-error-number"
                      class="checkout-field-error"
                      >{{ checkoutErrors.number }}</span
                    >
                  </label>

                  <label class="checkout-field"
                    >Complemento (opcional)

                    <input
                      v-model="checkoutAddress.complement"
                      name="address-line2"
                      autocomplete="address-line2"
                      maxlength="100"
                      placeholder="Apartamento, bloco..."
                    />
                  </label>

                  <label class="checkout-field"
                    >Bairro

                    <input
                      v-model="checkoutAddress.district"
                      id="checkout-district"
                      :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.district)"
                      :aria-describedby="
                        checkoutSubmitted && checkoutErrors.district
                          ? 'checkout-error-district'
                          : undefined
                      "
                      required
                      maxlength="100"
                    />

                    <span
                      v-if="checkoutSubmitted && checkoutErrors.district"
                      id="checkout-error-district"
                      class="checkout-field-error"
                      >{{ checkoutErrors.district }}</span
                    >
                  </label>

                  <label class="checkout-field"
                    >Cidade

                    <input
                      v-model="checkoutAddress.city"
                      id="checkout-city"
                      :aria-invalid="checkoutSubmitted && Boolean(checkoutErrors.city)"
                      :aria-describedby="
                        checkoutSubmitted && checkoutErrors.city ? 'checkout-error-city' : undefined
                      "
                      name="address-level2"
                      autocomplete="address-level2"
                      required
                      maxlength="100"
                    />

                    <span
                      v-if="checkoutSubmitted && checkoutErrors.city"
                      id="checkout-error-city"
                      class="checkout-field-error"
                      >{{ checkoutErrors.city }}</span
                    >
                  </label>
                </div>
              </template>

              <p v-else class="checkout-hint">
                O local e as orientações de retirada serão informados pela Bella Gata. Aguarde a
                confirmação de disponibilidade antes de ir à loja.
              </p>

              <p
                v-if="checkoutSubmitted && !checkoutDeliveryValid"
                class="profile-message is-error"
                role="alert"
              >
                Confira os campos indicados acima para escolher o pagamento.
              </p>

              <div class="checkout-actions">
                <button type="submit" class="primary">Escolher pagamento →</button>
              </div>
            </form>

            <form v-else-if="checkoutStep === 1" @submit.prevent="advanceCheckout">
              <h2>Como você prefere pagar?</h2>

              <p class="checkout-intro">Escolha a forma de pagamento para revisar sua compra.</p>

              <fieldset class="checkout-methods">
                <legend class="consultant-sr-only">Forma de pagamento</legend>

                <label class="checkout-method" :class="{ selected: checkoutPayment === 'pix' }">
                  <input v-model="checkoutPayment" type="radio" name="payment" value="pix" />

                  <PixIcon />

                  <span><strong>Pix</strong><small>Pagamento à vista</small></span>

                  <Check v-if="checkoutPayment === 'pix'" :size="20" />
                </label>

                <label class="checkout-method" :class="{ selected: checkoutPayment === 'credit' }">
                  <input v-model="checkoutPayment" type="radio" name="payment" value="credit" />

                  <CreditCard :size="26" />

                  <span
                    ><strong>Cartão de crédito</strong
                    ><small>Escolha o número de parcelas</small></span
                  >

                  <Check v-if="checkoutPayment === 'credit'" :size="20" />
                </label>
              </fieldset>

              <label
                v-if="checkoutPayment === 'credit'"
                class="checkout-field checkout-installments"
                >Parcelamento

                <select v-model="checkoutInstallments">
                  <option v-for="count in 6" :key="count" :value="String(count)">
                    {{ count }}x{{ count === 1 ? ' — à vista' : '' }}
                  </option>
                </select>
              </label>

              <p class="checkout-hint">
                {{
                  checkoutPayment === 'pix'
                    ? 'O código Pix será disponibilizado quando o pagamento estiver disponível.'
                    : 'Os dados do cartão serão solicitados na etapa segura de pagamento, quando ela estiver disponível.'
                }}
              </p>

              <div class="checkout-actions">
                <button type="button" class="profile-cancel" @click="editCheckout(0)">
                  ← Entrega
                </button>

                <button type="submit" class="primary">Revisar pedido →</button>
              </div>
            </form>

            <div v-else class="checkout-review">
              <h2>Confira sua compra</h2>

              <p class="checkout-intro">Revise os dados e os itens da sacola.</p>

              <section class="checkout-review-card">
                <div>
                  <h3>Seus dados</h3>
                  <button class="link-btn" @click="editCheckout(0)">Editar</button>
                </div>

                <p>{{ checkoutCustomer.name }}</p>

                <p>{{ checkoutCustomer.email }}</p>

                <p>{{ checkoutCustomer.phone }}</p>
              </section>

              <section class="checkout-review-card">
                <div>
                  <h3>
                    {{ checkoutDeliveryMethod === 'pickup' ? 'Retirada na loja' : 'Entrega' }}
                  </h3>
                  <button class="link-btn" @click="editCheckout(0)">Editar</button>
                </div>

                <template v-if="checkoutDeliveryMethod === 'delivery'">
                  <p>{{ checkoutAddress.street }}, {{ checkoutAddress.number }}</p>

                  <p v-if="checkoutAddress.complement">{{ checkoutAddress.complement }}</p>

                  <p>
                    {{ checkoutAddress.district }} · {{ checkoutAddress.city }}/{{
                      checkoutAddress.state
                    }}
                  </p>

                  <p>CEP {{ checkoutAddress.cep }}</p>

                  <p>Prazo de entrega a confirmar.</p>
                </template>

                <template v-else>
                  <p>Retirar na loja · Sem custo de frete.</p>

                  <p>
                    Aguarde a confirmação da Bella Gata sobre disponibilidade, local e horário de
                    retirada.
                  </p>
                </template>
              </section>

              <section class="checkout-review-card">
                <div>
                  <h3>Pagamento</h3>
                  <button class="link-btn" @click="editCheckout(1)">Editar</button>
                </div>

                <p class="payment-review-label">
                  <PixIcon v-if="checkoutPayment === 'pix'" />

                  <span>{{ checkoutPaymentLabel }}</span>
                </p>
              </section>

              <div class="checkout-unavailable" role="status">
                <strong>Pagamento online indisponível no momento</strong>

                <p>Sua sacola foi mantida. Nenhum pedido foi enviado e nenhum valor foi cobrado.</p>
              </div>

              <div class="checkout-actions">
                <button class="profile-cancel" @click="editCheckout(1)">← Pagamento</button>

                <button class="primary" disabled>Pagamento indisponível</button>
              </div>
            </div>
          </section>

          <aside class="checkout-summary" aria-label="Resumo da compra">
            <h2>
              Sua sacola <span>({{ cartCount }})</span>
            </h2>

            <div class="checkout-items">
              <article v-for="item in cartItems" :key="item.cartKey" class="checkout-item">
                <img :src="item.image" :alt="item.name" />

                <div class="checkout-item-content">
                  <h3>{{ item.name }}</h3>

                  <p v-if="item.shade">Tom {{ item.shade.code }} · {{ item.shade.name }}</p>

                  <p>{{ item.price }} por unidade</p>

                  <strong>{{
                    formatPrice((Math.round(priceNumber(item.price) * 100) * item.quantity) / 100)
                  }}</strong>

                  <div class="quantity-control">
                    <button
                      :aria-label="`Diminuir quantidade de ${item.name}${item.shade ? ', tom ' + item.shade.code : ''}`"
                      @click="changeQuantity(item.cartKey, -1)"
                    >
                      −
                    </button>

                    <span>{{ item.quantity }}</span>

                    <button
                      :aria-label="`Aumentar quantidade de ${item.name}${item.shade ? ', tom ' + item.shade.code : ''}`"
                      @click="changeQuantity(item.cartKey, 1)"
                    >
                      +
                    </button>

                    <button class="remove-item" @click="removeFromCart(item.cartKey)">
                      Remover
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <div class="checkout-totals" aria-live="polite">
              <div>
                <span>Produtos</span><span>{{ formatPrice(checkoutSubtotalCents / 100) }}</span>
              </div>

              <div>
                <span>{{ checkoutDeliveryMethod === 'pickup' ? 'Retirada na loja' : 'Frete' }}</span
                ><span>{{ checkoutShippingCents === 0 ? 'Grátis' : 'A calcular' }}</span>
              </div>

              <div class="checkout-grand-total">
                <strong>{{ checkoutTotalCents === null ? 'Subtotal' : 'Total' }}</strong
                ><strong>{{
                  formatPrice(
                    (checkoutTotalCents === null ? checkoutSubtotalCents : checkoutTotalCents) / 100
                  )
                }}</strong>
              </div>

              <p v-if="checkoutShippingCents === null">
                Frete ainda não incluído. O valor final depende da entrega.
              </p>

              <p v-else-if="checkoutDeliveryMethod === 'pickup'">
                Retirada na loja sem custo de frete.
              </p>

              <p v-else>Frete grátis para compras acima de R$ 199.</p>
            </div>

            <button class="link-btn checkout-more" @click="openCatalog">
              Adicionar mais produtos →
            </button>
          </aside>
        </div>
      </template>

      <div v-else class="checkout-empty">
        <ShoppingBag :size="45" :stroke-width="1.4" />

        <h2>Sua sacola está vazia</h2>

        <p>Adicione seus produtos favoritos para continuar.</p>

        <button class="primary" @click="openCatalog">Explorar produtos</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.checkout-btn {
  width: 100%;

  margin-top: 8px;
}

.checkout-page {
  min-height: 75vh;

  background: #fffafb;
}

.checkout-container {
  max-width: 1250px;

  margin: 0 auto;

  padding: 35px 5% 70px;
}

.checkout-back {
  padding: 0;

  margin-bottom: 30px;
}

.checkout-container > h1 {
  margin: 0;

  color: var(--pink-dark);

  font:
    600 clamp(38px, 5vw, 56px)/1.1 'Cormorant Garamond',
    serif;
}

.checkout-steps {
  display: flex;

  gap: 24px;

  list-style: none;

  padding: 0;

  margin: 30px 0;
}

.checkout-steps li {
  display: flex;

  align-items: center;

  gap: 9px;

  color: #8d7d80;

  font-size: 13px;
}

.checkout-steps li > span {
  display: grid;

  place-items: center;

  width: 30px;

  height: 30px;

  border: 1px solid #efcfd8;

  border-radius: 50%;

  background: white;
}

.checkout-steps li.active {
  color: var(--pink-dark);

  font-weight: 700;
}

.checkout-steps li.active > span {
  background: var(--pink);

  border-color: var(--pink);

  color: white;
}

.checkout-steps li.completed > span {
  background: var(--pink-light);

  color: var(--pink-dark);
}

.checkout-layout {
  display: grid;

  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);

  align-items: start;

  gap: 28px;
}

.checkout-panel,
.checkout-summary {
  padding: 30px;

  background: white;

  border: 1px solid var(--border);

  border-radius: 16px;

  box-shadow: var(--shadow);

  min-width: 0;
}

.checkout-panel h2,
.checkout-summary h2 {
  margin: 0;

  color: #a46c48;

  font:
    600 31px/1.2 'Cormorant Garamond',
    serif;
}

.checkout-intro {
  margin: 12px 0 25px;

  color: #765d62;

  font-size: 13px;

  line-height: 1.8;
}

.checkout-fields {
  display: grid;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 20px 16px;
}

.checkout-field {
  display: grid;

  align-content: start;

  gap: 9px;

  color: #684b53;

  font-size: 13px;

  font-weight: 600;

  min-width: 0;
}

.checkout-wide {
  grid-column: 1 / -1;
}

.checkout-field input,
.checkout-field select {
  width: 100%;

  min-width: 0;

  padding: 13px 12px;

  border: 1px solid #efcfd8;

  border-radius: 9px;

  color: var(--text);

  background: #fffcfd;

  font: inherit;

  font-size: 13px;

  font-weight: 400;
}

.checkout-panel .checkout-address-title {
  margin: 32px 0 22px;

  padding-top: 25px;

  border-top: 1px solid var(--border);
}

.checkout-hint {
  color: #765d62;

  font-size: 12px;

  line-height: 1.8;

  margin: 18px 0;
}

.checkout-actions {
  display: flex;

  justify-content: flex-end;

  flex-wrap: wrap;

  gap: 12px;

  margin-top: 25px;
}

.checkout-page button:disabled {
  opacity: 0.55;

  cursor: not-allowed;

  box-shadow: none;
}

.checkout-methods {
  display: grid;

  gap: 14px;

  border: 0;

  padding: 0;

  margin: 0;

  min-width: 0;
}

.checkout-method {
  display: flex;

  align-items: center;

  gap: 12px;

  padding: 20px 16px;

  border: 1px solid var(--border);

  border-radius: 12px;

  background: #fffdfd;

  color: var(--pink-dark);

  cursor: pointer;
}

.checkout-method.selected {
  border-color: var(--pink);

  background: var(--pink-soft);
}

.checkout-method input {
  accent-color: var(--pink-dark);

  margin: 0;
}

.checkout-method > span:not(.checkout-method-icon) {
  flex: 1;
}

.checkout-method strong {
  font-size: 14px;
}

.checkout-method small {
  display: block;

  margin-top: 6px;

  color: #765d62;

  font-size: 12px;
}

.checkout-method-icon {
  font-size: 27px;
}

.checkout-installments {
  margin-top: 22px;
}

.checkout-review-card {
  padding: 18px;

  margin-top: 15px;

  background: #fffafb;

  border: 1px solid var(--border);

  border-radius: 10px;

  overflow-wrap: anywhere;
}

.checkout-review-card > div {
  display: flex;

  justify-content: space-between;

  gap: 12px;

  margin-bottom: 10px;
}

.checkout-review-card h3 {
  margin: 0;

  font-size: 14px;

  color: #684b53;
}

.checkout-review-card .link-btn {
  padding: 0;

  font-size: 12px;
}

.checkout-review-card p {
  margin: 5px 0;

  color: #765d62;

  font-size: 13px;

  line-height: 1.7;
}

.checkout-unavailable {
  margin-top: 24px;

  padding: 18px;

  border-radius: 10px;

  background: var(--pink-light);

  color: #754c55;

  font-size: 13px;

  line-height: 1.7;
}

.checkout-unavailable p {
  margin: 8px 0 0;
}

.checkout-summary h2 span {
  color: var(--pink-dark);

  font:
    500 15px 'Montserrat',
    sans-serif;
}

.checkout-item {
  display: flex;

  gap: 13px;

  padding: 22px 0;

  border-bottom: 1px solid var(--border);
}

.checkout-item > img {
  width: 70px;

  height: 85px;

  object-fit: cover;

  border-radius: 8px;

  flex-shrink: 0;
}

.checkout-item-content {
  flex: 1;

  min-width: 0;
}

.checkout-item h3 {
  margin: 0 0 8px;

  color: var(--text);

  font-size: 13px;

  line-height: 1.5;
}

.checkout-item p {
  margin: 4px 0 8px;

  color: #765d62;

  font-size: 11px;

  line-height: 1.7;
}

.checkout-item strong {
  color: var(--pink-dark);

  font-size: 14px;
}

.checkout-totals {
  margin-top: 22px;
}

.checkout-totals > div {
  display: flex;

  justify-content: space-between;

  gap: 15px;

  margin-bottom: 14px;

  color: #765d62;

  font-size: 13px;
}

.checkout-totals .checkout-grand-total {
  padding-top: 18px;

  border-top: 1px solid var(--border);

  font-size: 19px;

  color: var(--pink-dark);
}

.checkout-totals p {
  color: #765d62;

  font-size: 11px;

  line-height: 1.8;
}

.checkout-more {
  padding: 0;

  margin-top: 14px;

  font-size: 13px;
}

.checkout-empty {
  padding: 70px 20px;

  text-align: center;

  color: var(--pink-dark);
}

.checkout-empty h2 {
  color: #a46c48;

  font:
    600 34px 'Cormorant Garamond',
    serif;
}

.checkout-empty p {
  color: #765d62;

  font-size: 14px;

  margin-bottom: 25px;
}

.checkout-page button:focus-visible,
.checkout-page input:focus-visible,
.checkout-page select:focus-visible {
  outline: 2px solid var(--pink-dark);

  outline-offset: 3px;
}

@media (max-width: 800px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .checkout-panel,
  .checkout-summary {
    padding: 22px 18px;
  }
}

@media (max-width: 480px) {
  .checkout-fields {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .checkout-steps {
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .checkout-steps li {
    gap: 5px;

    font-size: 11px;
  }
}

@media (max-width: 480px) {
  .checkout-steps li > span {
    width: 25px;

    height: 25px;
  }
}

@media (max-width: 480px) {
  .checkout-actions {
    flex-direction: column-reverse;
  }
}

@media (max-width: 480px) {
  .checkout-item .quantity-control {
    flex-wrap: wrap;
  }
}

.checkout-field-error {
  color: #972848;

  font-size: 12px;

  font-weight: 400;

  line-height: 1.6;
}

.checkout-field input[aria-invalid='true'],
.checkout-field select[aria-invalid='true'] {
  border-color: #b62b50;

  background: #fff5f7;
}

.checkout-delivery-options {
  margin-top: 30px;
}

.checkout-delivery-options legend {
  margin-bottom: 18px;

  color: #a46c48;

  font:
    600 29px/1.2 'Cormorant Garamond',
    serif;
}
</style>
