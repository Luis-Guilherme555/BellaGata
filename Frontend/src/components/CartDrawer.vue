<script setup>
import { formatPrice } from '@/utils/moeda.js'
import {
  cartCount,
  cartItems,
  cartOpen,
  cartTotal,
  changeQuantity,
  removeFromCart
} from '@/stores/sacola.js'
import { openCatalog, openCheckout } from '@/composables/navegacao.js'
function exploreProducts() {
  cartOpen.value = false
  openCatalog()
}
</script>

<template>
  <div v-if="cartOpen" class="cart-overlay" @click.self="cartOpen = false">
    <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <div class="cart-drawer-header">
        <div>
          <p class="eyebrow">BELLA GATA</p>
          <h2>
            Sua sacola <span>({{ cartCount }})</span>
          </h2>
        </div>

        <button class="cart-close" aria-label="Fechar carrinho" @click="cartOpen = false">×</button>
      </div>

      <div v-if="cartItems.length" class="cart-items">
        <article v-for="item in cartItems" :key="item.cartKey" class="cart-item">
          <img :src="item.image" :alt="item.name" />

          <div class="cart-item-info">
            <h3>{{ item.name }}</h3>

            <p>{{ item.description }}</p>

            <p v-if="item.shade" class="cart-shade">
              Tom {{ item.shade.code }} · {{ item.shade.name }}
            </p>

            <strong>{{ item.price }}</strong>

            <div class="quantity-control">
              <button @click="changeQuantity(item.cartKey, -1)" aria-label="Diminuir quantidade">
                −
              </button>

              <span>{{ item.quantity }}</span>

              <button @click="changeQuantity(item.cartKey, 1)" aria-label="Aumentar quantidade">
                +
              </button>

              <button class="remove-item" @click="removeFromCart(item.cartKey)">Remover</button>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="cart-empty">
        <span class="empty-bag">♡</span>

        <h3>Sua sacola está esperando por você</h3>

        <p>Descubra seus produtos favoritos e adicione-os aqui.</p>

        <button class="primary" @click="exploreProducts">Explorar produtos →</button>
      </div>

      <div v-if="cartItems.length" class="cart-summary">
        <div class="cart-subtotal">
          <span>Subtotal</span><strong>{{ formatPrice(cartTotal) }}</strong>
        </div>

        <p>Frete e formas de pagamento serão calculados na finalização.</p>

        <button class="primary checkout-btn" @click="openCheckout">Ir para pagamento →</button>

        <button class="continue-shopping" @click="cartOpen = false">Continuar comprando</button>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.cart-overlay {
  position: fixed;

  inset: 0;

  z-index: 100;

  display: flex;

  justify-content: flex-end;

  background: rgba(58, 34, 42, 0.35);

  backdrop-filter: blur(3px);
}

.cart-drawer {
  width: min(440px, 100%);

  height: 100%;

  display: flex;

  flex-direction: column;

  background: #fffdfd;

  box-shadow: -15px 0 45px rgba(85, 40, 55, 0.16);

  animation: drawer-in 0.25s ease-out;
}

.cart-drawer-header {
  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 27px 25px 20px;

  border-bottom: 1px solid var(--border);

  background: linear-gradient(120deg, #fff8fa, #fff);
}

.cart-drawer-header .eyebrow {
  margin-bottom: 5px;

  font-size: 9px;

  letter-spacing: 2px;
}

.cart-drawer-header h2 {
  margin: 0;

  color: #a46c48;

  font:
    600 31px/1.1 'Cormorant Garamond',
    serif;
}

.cart-drawer-header h2 span {
  color: var(--pink);

  font:
    500 14px 'Montserrat',
    sans-serif;
}

.cart-close {
  width: 35px;

  height: 35px;

  border: 1px solid var(--border);

  border-radius: 50%;

  background: white;

  color: var(--pink-dark);

  font-size: 25px;

  line-height: 1;
}

.cart-close:hover {
  background: var(--pink);

  color: white;
}

.cart-items {
  flex: 1;

  overflow-y: auto;

  padding: 8px 24px;
}

.cart-item {
  display: flex;

  gap: 14px;

  padding: 18px 0;

  border-bottom: 1px solid var(--border);
}

.cart-item img {
  width: 90px;

  height: 100px;

  flex-shrink: 0;

  object-fit: cover;

  border-radius: 7px;

  background: var(--pink-soft);
}

.cart-item-info {
  flex: 1;

  min-width: 0;
}

.cart-item-info h3 {
  margin: 2px 0 5px;

  color: var(--text);

  font-size: 12px;
}

.cart-item-info p {
  margin: 0 0 8px;

  color: var(--muted);

  font-size: 10px;
}

.cart-item-info > strong {
  color: var(--pink-dark);

  font-size: 13px;
}

.cart-empty {
  flex: 1;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  padding: 35px;

  text-align: center;
}

.empty-bag {
  width: 75px;

  height: 75px;

  display: grid;

  place-items: center;

  margin-bottom: 20px;

  border: 1px solid var(--gold-light);

  border-radius: 50%;

  color: var(--pink);

  font-size: 38px;

  background: var(--pink-soft);
}

.cart-empty h3 {
  margin: 0 0 8px;

  color: #a46c48;

  font:
    600 25px 'Cormorant Garamond',
    serif;
}

.cart-empty p {
  max-width: 270px;

  margin: 0 0 22px;

  color: var(--muted);

  font-size: 12px;

  line-height: 1.7;
}

.cart-summary {
  padding: 22px 25px 25px;

  border-top: 1px solid var(--border);

  background: white;
}

.cart-subtotal {
  display: flex;

  align-items: center;

  justify-content: space-between;

  color: var(--text);

  font-size: 13px;
}

.cart-subtotal strong {
  color: var(--pink-dark);

  font-size: 18px;
}

.cart-summary p {
  color: var(--muted);

  font-size: 10px;

  line-height: 1.5;
}

.continue-shopping {
  width: 100%;

  margin-top: 12px;

  border: 0;

  background: transparent;

  color: var(--pink-dark);

  font-size: 11px;
}

.cart-drawer-header .eyebrow {
  font-size: 11px;
}

.cart-item-info h3 {
  font-size: 15px;

  line-height: 1.4;
}

.cart-item-info p {
  font-size: 13px;

  line-height: 1.45;
}

.cart-item-info > strong {
  font-size: 15px;
}

.cart-empty p {
  font-size: 14px;
}

.cart-subtotal {
  font-size: 15px;
}

.cart-summary p {
  font-size: 13px;
}

.continue-shopping {
  font-size: 13px;
}

.cart-item-info .cart-shade {
  color: var(--pink-dark);

  font-size: 12px;

  line-height: 1.6;
}
</style>
