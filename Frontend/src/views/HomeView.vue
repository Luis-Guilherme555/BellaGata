<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { categories, products } from '@/data/produtos.js'
import { promoSlides } from '@/data/promocoes.js'
import { activeCategory, filteredProducts } from '@/stores/catalogo.js'
import { openCatalog, openConsultant, openInformationPage } from '@/composables/navegacao.js'
import { Truck, BadgeCheck, CreditCard, Headset, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import ProductCard from '@/components/ProductCard.vue'

const activePromo = ref(0)

let promoTimer

function nextPromo() {
  activePromo.value = (activePromo.value + 1) % promoSlides.length
}

function previousPromo() {
  activePromo.value = (activePromo.value - 1 + promoSlides.length) % promoSlides.length
}

function goToPromo(index) {
  activePromo.value = index
}

function startPromoTimer() {
  stopPromoTimer()

  promoTimer = setInterval(nextPromo, 5000)
}

function stopPromoTimer() {
  if (promoTimer) clearInterval(promoTimer)
}

onMounted(startPromoTimer)

onBeforeUnmount(stopPromoTimer)
</script>

<template>
  <main>
    <section id="inicio" class="promo-area">
      <div class="promo-ticker">
        <div class="promo-ticker-track">
          <div class="promo-ticker-group">
            <span>BELLA GATA</span>

            <b>•</b>

            <span>BELEZA</span>

            <b>•</b>

            <span>AUTOCUIDADO</span>

            <b>•</b>

            <span>BELLA GATA</span>

            <b>•</b>

            <span>BELEZA</span>

            <b>•</b>

            <span>AUTOCUIDADO</span>

            <b>•</b>
          </div>

          <div class="promo-ticker-group" aria-hidden="true">
            <span>BELLA GATA</span>

            <b>•</b>

            <span>BELEZA</span>

            <b>•</b>

            <span>AUTOCUIDADO</span>

            <b>•</b>

            <span>BELLA GATA</span>

            <b>•</b>

            <span>BELEZA</span>

            <b>•</b>

            <span>AUTOCUIDADO</span>

            <b>•</b>
          </div>
        </div>
      </div>

      <div class="promo-carousel" @mouseenter="stopPromoTimer" @mouseleave="startPromoTimer">
        <transition name="promo-fade" mode="out-in">
          <article
            :key="activePromo"
            class="promo-slide"
            :style="{
              backgroundImage: `linear-gradient(90deg, rgba(118, 26, 58, .88) 0%, rgba(174, 45, 87, .72) 42%, rgba(117, 24, 53, .2) 72%), url(${promoSlides[activePromo].image})`
            }"
          >
            <div class="promo-content">
              <p class="promo-eyebrow">{{ promoSlides[activePromo].eyebrow }}</p>

              <h1>{{ promoSlides[activePromo].title }}</h1>

              <p class="promo-description">{{ promoSlides[activePromo].subtitle }}</p>

              <div class="promo-pricing">
                <span>A partir de</span>

                <del>{{ promoSlides[activePromo].oldPrice }}</del>

                <strong>{{ promoSlides[activePromo].price }}</strong>
              </div>

              <button class="promo-cta" @click="openCatalog">Aproveite agora <span>→</span></button>
            </div>

            <div class="promo-card">
              <small>OFERTA</small>

              <strong>{{ promoSlides[activePromo].price }}</strong>

              <span>por tempo limitado</span>
            </div>
          </article>
        </transition>

        <button
          class="carousel-arrow carousel-arrow-left"
          aria-label="Promoção anterior"
          @click="previousPromo"
        >
          <ChevronLeft />
        </button>

        <button
          class="carousel-arrow carousel-arrow-right"
          aria-label="Próxima promoção"
          @click="nextPromo"
        >
          <ChevronRight />
        </button>

        <div class="carousel-dots" aria-label="Selecionar promoção">
          <button
            v-for="(_, index) in promoSlides"
            :key="index"
            :class="{ active: activePromo === index }"
            :aria-label="`Ir para promoção ${index + 1}`"
            @click="goToPromo(index)"
          ></button>
        </div>
      </div>
    </section>

    <section class="benefits">
      <article>
        <span class="benefit-icon">
          <Truck :size="27" :stroke-width="1.7" />
        </span>

        <div>
          <strong>Entrega rápida</strong>

          <small>e segura</small>
        </div>
      </article>

      <article>
        <span class="benefit-icon">
          <BadgeCheck :size="27" :stroke-width="1.7" />
        </span>

        <div>
          <strong>Produtos originais</strong>

          <small>e de qualidade</small>
        </div>
      </article>

      <article>
        <span class="benefit-icon">
          <CreditCard :size="27" :stroke-width="1.7" />
        </span>

        <div>
          <strong>Pagamento facilitado</strong>

          <small>em até 6x sem juros</small>
        </div>
      </article>

      <article>
        <span class="benefit-icon">
          <Headset :size="27" :stroke-width="1.7" />
        </span>

        <div>
          <strong>Atendimento</strong>

          <small>personalizado</small>
        </div>
      </article>
    </section>

    <section id="produtos" class="section products-section">
      <div class="section-heading">
        <div>
          <h2>Novidades</h2>

          <p>Confira os lançamentos que acabaram de chegar na Bella Gata!</p>
        </div>

        <button class="link-btn" @click="openCatalog">Ver todos →</button>
      </div>

      <div class="categories">
        <button
          v-for="category in categories"
          :key="category"
          :class="{ selected: activeCategory === category }"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <div class="products-grid">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          badge="Novo"
        ></ProductCard>
      </div>
    </section>

    <section class="feature-grid">
      <article class="feature quiz" id="questionario">
        <div>
          <span class="feature-icon">☑</span>

          <p class="eyebrow">CONSULTOR VIRTUAL</p>

          <h3>Não sabe qual<br />produto escolher?</h3>

          <p>Responda algumas perguntas e receba sugestões personalizadas para você.</p>

          <button class="primary small" @click="openConsultant">Fazer questionário →</button>
        </div>
      </article>

      <article class="feature promotion" id="promocoes">
        <div>
          <p class="eyebrow">OFERTAS ESPECIAIS</p>

          <h3>Promoções</h3>

          <p>Produtos selecionados com descontos especiais.</p>

          <button class="primary small" @click="openCatalog">Aproveitar →</button>
        </div>

        <strong class="discount">ATÉ<br /><b>50%</b><br />OFF</strong>
      </article>

      <article class="feature studio" id="servicos">
        <div>
          <p class="eyebrow">BELLA GATA</p>

          <h3>Studio Bella Gata</h3>

          <p>Maquiagem profissional para todas as ocasiões. Realce o que faz você única!</p>

          <button class="primary small" @click="openInformationPage('services')">
            Agendar maquiagem →
          </button>
        </div>
      </article>
    </section>

    <section id="sobre" class="about">
      <div>
        <p class="eyebrow">SOBRE A BELLA GATA</p>

        <h2>Uma experiência de beleza feita para você.</h2>
      </div>

      <p>
        A Bella Gata une produtos de beleza, maquiagem profissional e atendimento personalizado em
        uma experiência acolhedora, elegante e moderna.
      </p>
    </section>
  </main>
</template>
