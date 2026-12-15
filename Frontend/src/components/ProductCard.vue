<script setup>
import { isFavorite, toggleFavorite } from '@/stores/favoritos.js'
import { addToCart } from '@/stores/sacola.js'
import { matchingShades } from '@/stores/catalogo.js'
import { openProduct } from '@/composables/navegacao.js'

defineProps({
  product: { type: Object, required: true },
  badge: { type: String, default: '' },
  catalog: { type: Boolean, default: false }
})
</script>

<template>
  <article class="product-card">
    <div class="product-image">
      <span v-if="badge" class="badge">{{ badge }}</span>

      <button
        type="button"
        class="favorite"
        :class="{ 'is-favorite': isFavorite(product.id) }"
        :aria-pressed="isFavorite(product.id)"
        :aria-label="
          isFavorite(product.id)
            ? `Remover ${product.name} dos favoritos`
            : `Adicionar ${product.name} aos favoritos`
        "
        @click="toggleFavorite(product.id)"
      >
        {{ isFavorite(product.id) ? '♥' : '♡' }}
      </button>

      <img :src="product.image" :alt="product.name" loading="lazy" />
    </div>

    <div class="product-info">
      <h3>{{ product.name }}</h3>

      <p>{{ product.description }}</p>

      <p v-if="catalog && product.shades?.length">
        {{ matchingShades(product).length }} tonalidades disponíveis
      </p>

      <slot></slot>

      <div class="prices">
        <del>{{ product.oldPrice }}</del>

        <strong>{{ product.price }}</strong>
      </div>

      <button type="button" class="buy" @click="addToCart(product)">
        {{ product.shades?.length ? 'Escolher tonalidade' : 'Adicionar à sacola' }}
      </button>

      <button type="button" class="link-btn" @click="openProduct(product)">Ver detalhes</button>
    </div>
  </article>
</template>
