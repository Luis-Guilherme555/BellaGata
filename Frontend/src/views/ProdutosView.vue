<script setup>
import { ref } from 'vue'
import { categories, products, skinTones, undertones } from '@/data/produtos.js'
import {
  activeCategory,
  catalogProducts,
  catalogSort,
  catalogTone,
  catalogUndertone,
  clearCatalogFilters,
  search
} from '@/stores/catalogo.js'
import { SlidersHorizontal, Search } from 'lucide-vue-next'
import ProductCard from '@/components/ProductCard.vue'

const catalogHeading = ref(null)
</script>

<template>
  <main class="catalog-page">
    <section class="catalog-hero">
      <p class="eyebrow">SUA BELEZA, SUAS ESCOLHAS</p>

      <h1 ref="catalogHeading" tabindex="-1">Encontre seus favoritos</h1>

      <p>Explore o catálogo e descubra as tonalidades disponíveis para sua maquiagem.</p>
    </section>

    <div class="catalog-layout">
      <aside class="catalog-filters" aria-label="Filtros de produtos">
        <div class="catalog-filter-heading">
          <h2><SlidersHorizontal :size="19" /> Filtros</h2>

          <button class="link-btn" @click="clearCatalogFilters">Limpar</button>
        </div>

        <label class="catalog-field">
          <span>Buscar produto</span>

          <input v-model="search" type="search" placeholder="Nome ou descrição" />
        </label>

        <label class="catalog-field">
          <span>Categoria</span>

          <select v-model="activeCategory">
            <option v-for="category in categories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </label>

        <fieldset class="tone-filter">
          <legend>Tom de pele</legend>

          <label class="tone-choice" :class="{ selected: catalogTone === '' }">
            <input v-model="catalogTone" type="radio" name="skin-tone" value="" />

            <span>Todos os tons</span>
          </label>

          <label
            v-for="tone in skinTones"
            :key="tone.value"
            class="tone-choice"
            :class="{ selected: catalogTone === tone.value }"
          >
            <input v-model="catalogTone" type="radio" name="skin-tone" :value="tone.value" />

            <span
              class="tone-dot"
              :style="{ backgroundColor: tone.color }"
              aria-hidden="true"
            ></span>

            <span>{{ tone.label }}</span>
          </label>
        </fieldset>

        <label class="catalog-field">
          <span>Subtom</span>

          <select v-model="catalogUndertone">
            <option value="">Todos os subtons</option>

            <option v-for="undertone in undertones" :key="undertone.value" :value="undertone.value">
              {{ undertone.label }}
            </option>
          </select>
        </label>

        <p class="catalog-filter-note">
          Tom e subtom filtram apenas produtos com tonalidades cadastradas.
        </p>

        <details class="tone-help">
          <summary>Qual a diferença?</summary>

          <p>
            Tom é a intensidade da cor, do mais claro ao mais profundo. Subtom é o fundo da cor da
            pele.
          </p>

          <p v-for="undertone in undertones" :key="undertone.value">
            <strong>{{ undertone.label }}:</strong> {{ undertone.description }}.
          </p>

          <p>
            As cores da tela são ilustrativas. Confira a tonalidade do produto antes de escolher.
          </p>
        </details>
      </aside>

      <section class="catalog-results" aria-label="Produtos encontrados">
        <div class="catalog-toolbar">
          <p role="status">
            {{ catalogProducts.length }}
            {{ catalogProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados' }}
          </p>

          <label class="catalog-sort">
            <span>Ordenar por</span>

            <select v-model="catalogSort">
              <option value="featured">Destaques</option>

              <option value="price-asc">Menor preço</option>

              <option value="price-desc">Maior preço</option>

              <option value="name">Nome: A–Z</option>
            </select>
          </label>
        </div>

        <div v-if="catalogProducts.length" class="products-grid catalog-grid">
          <ProductCard
            v-for="product in catalogProducts"
            :key="product.id"
            :product="product"
            badge="Novidade"
            catalog
          ></ProductCard>
        </div>

        <div v-else class="catalog-empty">
          <Search :size="34" />

          <h2>Nenhum produto encontrado</h2>

          <p>Tente outra combinação de categoria, tom ou subtom.</p>

          <button class="primary" @click="clearCatalogFilters">Limpar filtros</button>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.catalog-hero {
  padding: 45px 7%;

  text-align: center;

  background:
    radial-gradient(ellipse at top right, #f8d5df, transparent 65%),
    linear-gradient(120deg, #fff8fa, #fce9ef);

  border-bottom: 1px solid var(--border);
}

.catalog-hero h1 {
  margin: 0;

  color: var(--pink-dark);

  font:
    600 clamp(38px, 5vw, 58px)/1.12 'Cormorant Garamond',
    serif;
}

.catalog-hero > p:last-child {
  margin: 16px auto 0;

  max-width: 630px;

  color: #765d62;

  font-size: 14px;

  line-height: 1.8;
}

.catalog-layout {
  display: grid;

  grid-template-columns: 250px minmax(0, 1fr);

  gap: 30px;

  max-width: 1440px;

  margin: 0 auto;

  padding: 40px 5% 65px;

  align-items: start;
}

.catalog-filters {
  padding: 23px;

  border: 1px solid var(--border);

  border-radius: 14px;

  background: white;
}

.catalog-filter-heading {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 12px;

  margin-bottom: 25px;
}

.catalog-filter-heading h2 {
  display: flex;

  align-items: center;

  gap: 9px;

  margin: 0;

  font-size: 17px;

  color: var(--pink-dark);
}

.catalog-filter-heading .link-btn {
  font-size: 12px;

  padding: 0;
}

.catalog-field {
  display: grid;

  gap: 10px;

  margin-bottom: 22px;

  color: #684b53;

  font-size: 13px;

  font-weight: 600;
}

.catalog-field input,
.catalog-field select,
.catalog-sort select {
  width: 100%;

  min-width: 0;

  padding: 11px 10px;

  border: 1px solid #efcfd8;

  border-radius: 9px;

  background: #fffdfd;

  color: var(--text);

  font: inherit;

  font-size: 13px;
}

.tone-filter {
  min-width: 0;

  padding: 0;

  margin: 0 0 24px;

  border: 0;
}

.tone-filter legend {
  margin-bottom: 12px;

  color: #684b53;

  font-weight: 600;

  font-size: 13px;
}

.tone-choice {
  display: flex;

  align-items: center;

  gap: 10px;

  padding: 9px 7px;

  border-radius: 8px;

  cursor: pointer;

  font-size: 13px;

  color: #765d62;
}

.tone-choice.selected {
  background: var(--pink-soft);

  color: var(--pink-dark);
}

.tone-choice input {
  accent-color: var(--pink-dark);

  margin: 0;
}

.tone-dot {
  display: inline-block;

  width: 23px;

  height: 23px;

  border-radius: 50%;

  border: 1px solid rgba(73, 59, 61, 0.18);

  flex-shrink: 0;
}

.catalog-filter-note,
.tone-help p {
  margin: 0 0 12px;

  color: #765d62;

  font-size: 12px;

  line-height: 1.8;
}

.tone-help {
  border-top: 1px solid var(--border);

  padding-top: 16px;
}

.tone-help summary {
  color: var(--pink-dark);

  font-size: 12px;

  font-weight: 600;

  cursor: pointer;

  line-height: 1.6;
}

.tone-help[open] summary {
  margin-bottom: 12px;
}

.catalog-results {
  min-width: 0;
}

.catalog-toolbar {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 16px;

  margin-bottom: 24px;
}

.catalog-toolbar > p {
  margin: 0;

  font-size: 13px;

  color: #765d62;
}

.catalog-sort {
  display: flex;

  align-items: center;

  gap: 10px;

  color: #765d62;

  font-size: 12px;
}

.catalog-sort > span {
  white-space: nowrap;
}

.catalog-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));

  gap: 20px;
}

.catalog-grid :deep(.product-card) {
  display: flex;

  flex-direction: column;
}

.catalog-grid :deep(.product-info) {
  flex: 1;

  display: flex;

  flex-direction: column;
}

.catalog-grid :deep(.buy) {
  margin-top: auto;
}

.catalog-empty {
  padding: 60px 25px;

  text-align: center;

  background: white;

  border: 1px solid var(--border);

  border-radius: 14px;

  color: var(--pink-dark);
}

.catalog-empty h2 {
  color: #a46c48;

  font:
    600 32px 'Cormorant Garamond',
    serif;
}

.catalog-empty p {
  margin-bottom: 25px;

  font-size: 14px;

  line-height: 1.8;

  color: #765d62;
}

@media (max-width: 1100px) {
  .catalog-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1100px) {
  .catalog-layout {
    grid-template-columns: 220px minmax(0, 1fr);

    gap: 22px;
  }
}

@media (max-width: 800px) {
  .catalog-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 800px) {
  .catalog-filters {
    display: grid;

    grid-template-columns: repeat(2, minmax(0, 1fr));

    gap: 16px;
  }
}

@media (max-width: 800px) {
  .catalog-filter-heading,
  .tone-filter,
  .catalog-filter-note,
  .tone-help {
    grid-column: 1 / -1;
  }
}

@media (max-width: 800px) {
  .catalog-filter-heading,
  .catalog-field,
  .tone-filter {
    margin-bottom: 0;
  }
}

@media (max-width: 800px) {
  .tone-filter {
    display: flex;

    flex-wrap: wrap;

    gap: 5px;
  }
}

@media (max-width: 800px) {
  .tone-filter legend {
    margin-bottom: 10px;
  }
}

@media (max-width: 480px) {
  .catalog-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .catalog-toolbar {
    align-items: stretch;

    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .catalog-filters {
    padding: 18px;

    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .catalog-sort select {
    flex: 1;
  }
}
</style>
