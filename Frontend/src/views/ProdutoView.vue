<script setup>
import ProductReviews from '@/components/ProductReviews.vue'
import { ref, watch } from 'vue'
import { profile } from '@/stores/perfil.js'
import { isFavorite, toggleFavorite } from '@/stores/favoritos.js'
import {
  addSelectedProduct,
  catalogTone,
  catalogUndertone,
  chooseShade,
  matchingShades,
  selectedProduct,
  selectedProductId,
  selectedShade,
  selectedShadeId,
  shadeNotice
} from '@/stores/catalogo.js'
import { openCatalog } from '@/composables/navegacao.js'
import { Heart } from 'lucide-vue-next'

const productHeading = ref(null)
watch(
  selectedProductId,
  () => {
    selectedShadeId.value = ''
    shadeNotice.value = ''
  },
  { immediate: true }
)
function showAllShades() {
  catalogTone.value = ''
  catalogUndertone.value = ''
}
</script>

<template>
  <main v-if="selectedProduct" class="product-detail-page">
    <div class="product-detail-container">
      <button class="link-btn detail-back" @click="openCatalog">← Voltar aos produtos</button>

      <div class="product-detail-layout">
        <div class="detail-photo">
          <img :src="selectedProduct.image" :alt="selectedProduct.name" />

          <span v-if="selectedProduct.isDemo" class="badge">Produto de demonstração</span>
        </div>

        <section class="detail-content">
          <p class="eyebrow">{{ selectedProduct.category }}</p>

          <h1 ref="productHeading" tabindex="-1">{{ selectedProduct.name }}</h1>

          <p class="detail-description">{{ selectedProduct.description }}</p>

          <div class="prices detail-prices">
            <del>{{ selectedProduct.oldPrice }}</del
            ><strong>{{ selectedProduct.price }}</strong>
          </div>

          <template v-if="selectedProduct.shades?.length">
            <div class="detail-tone-heading">
              <h2>Escolha sua tonalidade</h2>

              <span>{{ matchingShades(selectedProduct).length }} opções</span>
            </div>

            <p class="detail-shade-summary" role="status">
              {{
                selectedShade
                  ? `Tom ${selectedShade.code} — ${selectedShade.name}`
                  : 'Selecione uma opção abaixo.'
              }}
            </p>

            <fieldset v-if="matchingShades(selectedProduct).length" class="detail-swatches">
              <legend class="consultant-sr-only">Tonalidades disponíveis</legend>

              <label
                v-for="shade in matchingShades(selectedProduct)"
                :key="shade.id"
                class="detail-swatch"
                :class="{ selected: selectedShadeId === shade.id }"
              >
                <input
                  type="radio"
                  name="product-shade"
                  :value="shade.id"
                  :checked="selectedShadeId === shade.id"
                  :aria-label="`Tom ${shade.code}, ${shade.name}`"
                  @change="chooseShade(shade)"
                />

                <span
                  class="detail-swatch-color"
                  :style="{ backgroundColor: shade.color }"
                  aria-hidden="true"
                ></span>

                <strong>{{ shade.code }}</strong>

                <small>{{ shade.name }}</small>
              </label>
            </fieldset>

            <p v-else class="catalog-filter-note">Nenhum tom corresponde aos filtros atuais.</p>

            <button
              v-if="catalogTone || catalogUndertone"
              class="link-btn detail-all-shades"
              @click="showAllShades"
            >
              Ver todas as tonalidades
            </button>

            <p class="detail-demo-note">
              Tonalidades fictícias para testar o site. As cores são ilustrativas e não garantem
              correspondência com a pele.
            </p>
          </template>

          <p v-if="shadeNotice" class="profile-message is-error" role="alert">{{ shadeNotice }}</p>

          <div class="detail-actions">
            <button class="primary" @click="addSelectedProduct">Adicionar à sacola</button>

            <button
              class="detail-favorite"
              :aria-pressed="isFavorite(selectedProduct.id)"
              @click="toggleFavorite(selectedProduct.id)"
            >
              <Heart :size="20" :fill="isFavorite(selectedProduct.id) ? 'currentColor' : 'none'" />

              {{ isFavorite(selectedProduct.id) ? 'Salvo nos favoritos' : 'Favoritar' }}
            </button>
          </div>

          <details class="detail-information">
            <summary>Informações do produto</summary>

            <p>Categoria: {{ selectedProduct.category }}.</p>

            <p>Validade: ainda não informada.</p>

            <p v-if="selectedProduct.isDemo">
              Esta base foi preparada como exemplo para testar filtros e seleção de tonalidades.
            </p>
          </details>
        </section>
      </div>
      <ProductReviews :product="selectedProduct" />
    </div>
  </main>
  <main v-else class="catalog-empty">
    <h1>Produto não encontrado</h1>
    <button class="primary" @click="openCatalog">Voltar aos produtos</button>
  </main>
</template>

<style scoped>
.product-detail-container {
  max-width: 1250px;

  padding: 35px 5% 70px;

  margin: 0 auto;
}

.detail-back {
  padding: 0;

  margin-bottom: 30px;
}

.product-detail-layout {
  display: grid;

  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);

  gap: 45px;

  align-items: start;
}

.detail-photo {
  position: relative;

  border-radius: 16px;

  overflow: hidden;

  background: var(--pink-light);
}

.detail-photo > img {
  display: block;

  width: 100%;

  aspect-ratio: 4 / 5;

  object-fit: cover;
}

.detail-content {
  min-width: 0;
}

.detail-content h1 {
  margin: 0;

  color: #a46c48;

  font:
    600 clamp(34px, 4vw, 46px)/1.1 'Cormorant Garamond',
    serif;
}

.detail-description {
  margin: 16px 0;

  color: #765d62;

  font-size: 14px;

  line-height: 1.8;
}

.detail-prices {
  margin: 22px 0;
}

.detail-prices strong {
  font-size: 27px;
}

.detail-tone-heading {
  display: flex;

  justify-content: space-between;

  align-items: baseline;

  gap: 12px;
}

.detail-tone-heading h2 {
  margin: 0;

  color: #684b53;

  font-size: 16px;
}

.detail-tone-heading > span {
  font-size: 12px;

  color: #765d62;
}

.detail-shade-summary {
  margin: 12px 0 18px;

  color: var(--pink-dark);

  font-size: 13px;

  line-height: 1.6;
}

.detail-swatches {
  display: grid;

  grid-template-columns: repeat(3, minmax(0, 1fr));

  gap: 10px;

  margin: 0;

  padding: 0;

  border: 0;

  min-width: 0;
}

.detail-swatch {
  position: relative;

  display: flex;

  flex-direction: column;

  align-items: center;

  gap: 7px;

  padding: 12px 8px;

  background: white;

  border: 1px solid var(--border);

  border-radius: 10px;

  text-align: center;

  cursor: pointer;
}

.detail-swatch input {
  position: absolute;

  top: 8px;

  left: 8px;

  margin: 0;

  accent-color: var(--pink-dark);
}

.detail-swatch.selected {
  border-color: var(--pink-dark);

  box-shadow: 0 0 0 1px var(--pink-dark);

  background: var(--pink-soft);
}

.detail-swatch-color {
  width: 36px;

  height: 36px;

  border: 1px solid rgba(73, 59, 61, 0.18);

  border-radius: 50%;
}

.detail-swatch strong {
  font-size: 12px;

  color: #684b53;
}

.detail-swatch small {
  font-size: 10px;

  color: #765d62;

  line-height: 1.5;
}

.detail-all-shades {
  padding: 0;

  margin-top: 16px;

  font-size: 13px;
}

.detail-demo-note {
  margin: 18px 0;

  padding: 12px;

  background: var(--pink-light);

  border-radius: 8px;

  color: #765d62;

  font-size: 12px;

  line-height: 1.8;
}

.detail-actions {
  display: flex;

  flex-wrap: wrap;

  gap: 14px;

  margin: 22px 0;
}

.detail-favorite {
  display: flex;

  align-items: center;

  justify-content: center;

  gap: 8px;

  padding: 12px 15px;

  border: 1px solid #efcfd8;

  border-radius: 24px;

  background: white;

  color: var(--pink-dark);

  font-size: 12px;
}

.detail-information {
  border-top: 1px solid var(--border);

  padding-top: 20px;
}

.detail-information summary {
  color: #684b53;

  font-size: 14px;

  font-weight: 600;

  cursor: pointer;
}

.detail-information p {
  color: #765d62;

  font-size: 13px;

  line-height: 1.8;
}

@media (max-width: 800px) {
  .product-detail-layout {
    grid-template-columns: 1fr;

    gap: 28px;
  }
}

@media (max-width: 800px) {
  .detail-photo > img {
    aspect-ratio: 4 / 3;
  }
}

@media (max-width: 480px) {
  .detail-actions {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .detail-swatches {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
