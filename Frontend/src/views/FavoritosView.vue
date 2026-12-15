<script setup>
import { onMounted } from 'vue'
import { products } from '@/data/produtos.js'
import {
  favoriteCount,
  favoriteSearch,
  storageNotice,
  visibleFavorites
} from '@/stores/favoritos.js'
import { search } from '@/stores/catalogo.js'
import { openCatalog } from '@/composables/navegacao.js'
import { Heart } from 'lucide-vue-next'
import ProductCard from '@/components/ProductCard.vue'

onMounted(() => {
  favoriteSearch.value = ''
})
</script>

<template>
  <main class="favorites-page">
    <section class="favorites-hero">
      <button class="link-btn favorites-back" @click="openCatalog">← Voltar aos produtos</button>

      <span class="favorites-emblem"><Heart :size="32" :stroke-width="1.5" /></span>

      <p class="eyebrow">SEUS QUERIDINHOS</p>

      <h1>Meus favoritos</h1>

      <p>Guarde os produtos que você ama e encontre tudo aqui, no seu tempo.</p>

      <span class="favorites-count" aria-live="polite"
        >{{ favoriteCount }} {{ favoriteCount === 1 ? 'produto salvo' : 'produtos salvos' }}</span
      >
    </section>

    <section class="section favorites-content" aria-label="Produtos favoritos">
      <p v-if="storageNotice" class="favorites-notice" role="status">{{ storageNotice }}</p>

      <template v-if="favoriteCount">
        <div class="favorites-toolbar">
          <h2>Sua seleção de beleza</h2>

          <label class="favorites-search">
            <span>Buscar nos favoritos</span>

            <input v-model="favoriteSearch" type="search" placeholder="Nome do produto..." />
          </label>
        </div>

        <div v-if="visibleFavorites.length" class="products-grid">
          <ProductCard
            v-for="product in visibleFavorites"
            :key="product.id"
            :product="product"
            badge="Favorito"
          ></ProductCard>
        </div>

        <div v-else class="favorites-empty" role="status">
          <h2>Nenhum produto encontrado</h2>

          <p>Tente outro nome para encontrar seu favorito.</p>

          <button class="primary" @click="favoriteSearch = ''">Limpar busca</button>
        </div>
      </template>

      <div v-else class="favorites-empty">
        <span class="favorites-emblem"><Heart :size="36" :stroke-width="1.4" /></span>

        <h2>Seus próximos queridinhos estão esperando</h2>

        <p>Toque no coração dos produtos para montar sua seleção de beleza.</p>

        <button class="primary" @click="openCatalog">Explorar produtos →</button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.favorites-page {
  min-height: 65vh;

  background: #fffdfd;
}

.favorites-hero {
  position: relative;

  padding: 65px 7% 42px;

  text-align: center;

  background:
    radial-gradient(ellipse at top right, #f8d5df 0%, transparent 60%),
    linear-gradient(120deg, #fff8fa, #fce9ef);

  border-bottom: 1px solid var(--border);
}

.favorites-back {
  display: block;

  margin-bottom: 26px;

  padding: 0;
}

.favorites-emblem {
  display: grid;

  place-items: center;

  width: 76px;

  height: 76px;

  margin: 0 auto 20px;

  border: 1px solid var(--gold-light);

  border-radius: 50%;

  background: #fff8fb;

  color: var(--pink-dark);
}

.favorites-hero h1 {
  margin: 0;

  color: var(--pink-dark);

  font:
    600 clamp(40px, 6vw, 62px)/1.1 'Cormorant Garamond',
    serif;
}

.favorites-hero > p:not(.eyebrow) {
  max-width: 540px;

  margin: 17px auto;

  color: #765d62;

  line-height: 1.8;

  font-size: 14px;
}

.favorites-count {
  display: inline-block;

  padding: 8px 17px;

  background: #fff8fb;

  color: var(--pink-dark);

  border: 1px solid #efcfd8;

  border-radius: 24px;

  font-size: 12px;
}

.favorites-content {
  padding-top: 40px;
}

.favorites-toolbar {
  display: flex;

  justify-content: space-between;

  align-items: center;

  gap: 24px;

  margin-bottom: 25px;
}

.favorites-toolbar h2 {
  margin: 0;

  font:
    600 32px 'Cormorant Garamond',
    serif;

  color: #a46c48;
}

.favorites-search {
  display: grid;

  gap: 7px;

  font-size: 12px;

  color: #765d62;
}

.favorites-search input {
  width: 280px;

  max-width: 100%;

  padding: 12px 17px;

  background: white;

  color: var(--text);

  border: 1px solid #efcfd8;

  border-radius: 24px;
}

.favorites-empty {
  text-align: center;

  max-width: 650px;

  margin: 0 auto;

  padding: 45px 0 60px;
}

.favorites-empty h2 {
  margin: 0;

  font:
    600 34px/1.15 'Cormorant Garamond',
    serif;

  color: #a46c48;
}

.favorites-empty p {
  margin: 16px 0 24px;

  font-size: 14px;

  line-height: 1.8;

  color: #765d62;
}

.favorites-notice {
  padding: 14px;

  background: var(--pink-light);

  color: var(--pink-dark);

  border-radius: 10px;

  font-size: 13px;
}

@media (max-width: 480px) {
  .favorites-hero {
    padding: 30px 5%;
  }
}

@media (max-width: 480px) {
  .favorites-toolbar {
    flex-direction: column;

    align-items: stretch;
  }
}

@media (max-width: 480px) {
  .favorites-search input {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .favorites-empty h2 {
    font-size: 29px;
  }
}
</style>
