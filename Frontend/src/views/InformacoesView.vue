<script setup>
import { computed, ref } from 'vue'
import { frequentQuestions, informationPages, storeLinks } from '@/data/loja.js'
import { profile } from '@/stores/perfil.js'
import {
  activePage,
  openCatalog,
  openHelpAction,
  openInformationPage,
  scrollTo
} from '@/composables/navegacao.js'
import { Instagram } from 'lucide-vue-next'

const informationHeading = ref(null)
const currentInformationPage = computed(() => informationPages[activePage.value])
</script>

<template>
  <main class="information-page">
    <section class="information-hero">
      <button class="link-btn information-back" @click="scrollTo('inicio')">
        ← Voltar ao início
      </button>

      <p class="eyebrow">{{ currentInformationPage.eyebrow }}</p>

      <h1 ref="informationHeading" tabindex="-1">{{ currentInformationPage.title }}</h1>

      <p>{{ currentInformationPage.introduction }}</p>
    </section>

    <div class="information-content">
      <div v-if="currentInformationPage.cards.length" class="information-grid">
        <article
          v-for="card in currentInformationPage.cards"
          :key="card.title"
          class="information-card"
        >
          <h2>{{ card.title }}</h2>

          <p>{{ card.text }}</p>
        </article>
      </div>

      <div v-if="activePage === 'faq'" class="information-faq">
        <details v-for="item in frequentQuestions" :key="item.question">
          <summary>{{ item.question }}</summary>

          <p>{{ item.answer }}</p>

          <button v-if="item.action" class="link-btn" @click="openHelpAction(item.action)">
            {{ item.label }} →
          </button>
        </details>
      </div>

      <section v-if="activePage === 'services'" class="information-banner">
        <h2>Agende seu momento no Studio</h2>

        <a
          v-if="storeLinks.scheduling"
          :href="storeLinks.scheduling"
          target="_blank"
          rel="noopener noreferrer"
          class="primary information-cta"
          >Abrir aplicativo de agendamento ↗</a
        >

        <p v-else>O link de agendamento estará disponível em breve.</p>

        <video
          v-if="storeLinks.tutorialVideo"
          :src="storeLinks.tutorialVideo"
          controls
          preload="metadata"
          class="information-video"
        >
          Seu navegador não suporta este vídeo.
        </video>

        <p v-else class="information-caption">Tutorial em vídeo ainda não disponibilizado.</p>
      </section>

      <section v-if="activePage === 'contact'" class="information-banner">
        <h2>Nossos canais</h2>

        <div class="information-actions">
          <a
            v-if="storeLinks.whatsapp"
            :href="storeLinks.whatsapp"
            class="primary information-cta"
            target="_blank"
            rel="noopener noreferrer"
            >Conversar no WhatsApp ↗</a
          >

          <a
            v-if="storeLinks.instagram"
            :href="storeLinks.instagram"
            class="profile-cancel information-cta"
            target="_blank"
            rel="noopener noreferrer"
            >Visitar Instagram ↗</a
          >
        </div>

        <p v-if="!storeLinks.whatsapp && !storeLinks.instagram">Canais oficiais em breve.</p>
      </section>

      <section
        v-if="activePage === 'careers' && storeLinks.careersEmail"
        class="information-banner"
      >
        <h2>Entre em contato com a equipe</h2>

        <a :href="`mailto:${storeLinks.careersEmail}`" class="primary information-cta"
          >Enviar e-mail</a
        >
      </section>

      <div class="information-actions">
        <template v-if="activePage === 'about'">
          <button class="primary" @click="openCatalog">Explorar produtos</button>

          <button class="profile-cancel" @click="openInformationPage('services')">
            Conhecer o Studio
          </button>
        </template>

        <button
          v-if="activePage !== 'contact'"
          class="link-btn"
          @click="openInformationPage('contact')"
        >
          Ir para contato →
        </button>

        <button v-if="activePage !== 'faq'" class="link-btn" @click="openInformationPage('faq')">
          Dúvidas frequentes →
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.information-page {
  min-height: 65vh;

  background: #fffafb;
}

.information-hero {
  padding: 30px 7% 45px;

  text-align: center;

  background:
    radial-gradient(ellipse at top right, #f8d5df, transparent 65%),
    linear-gradient(120deg, #fff8fa, #fce9ef);

  border-bottom: 1px solid var(--border);
}

.information-back {
  display: block;

  margin-bottom: 30px;

  padding: 0;
}

.information-hero h1 {
  max-width: 800px;

  margin: 0 auto;

  color: var(--pink-dark);

  font:
    600 clamp(38px, 5vw, 58px)/1.12 'Cormorant Garamond',
    serif;
}

.information-hero > p:last-child {
  max-width: 700px;

  margin: 18px auto 0;

  color: #765d62;

  font-size: 15px;

  line-height: 1.8;
}

.information-content {
  max-width: 1150px;

  margin: 0 auto;

  padding: 40px 5% 65px;
}

.information-grid {
  display: grid;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 22px;
}

.information-card {
  padding: 28px;

  border: 1px solid var(--border);

  border-radius: 14px;

  background: white;

  box-shadow: var(--shadow);
}

.information-card h2,
.information-banner h2 {
  margin: 0 0 12px;

  color: #a46c48;

  font:
    600 30px/1.2 'Cormorant Garamond',
    serif;
}

.information-card p,
.information-banner p,
.information-faq p {
  margin: 0;

  color: #765d62;

  font-size: 15px;

  line-height: 1.85;
}

.information-actions {
  display: flex;

  flex-wrap: wrap;

  align-items: center;

  gap: 18px;

  margin-top: 30px;
}

.information-banner {
  padding: 28px;

  margin-top: 26px;

  border: 1px solid #efcfd8;

  border-radius: 14px;

  background: var(--pink-soft);
}

.information-cta {
  display: inline-block;

  text-decoration: none;

  text-align: center;
}

.information-banner .information-caption {
  margin-top: 16px;

  font-size: 13px;
}

.information-video {
  display: block;

  width: 100%;

  max-height: 500px;

  margin-top: 24px;

  border-radius: 12px;

  background: #493b3d;
}

.information-faq {
  display: grid;

  gap: 14px;
}

.information-faq details {
  padding: 22px 25px;

  background: white;

  border: 1px solid var(--border);

  border-radius: 12px;
}

.information-faq summary {
  color: #754c55;

  font-size: 16px;

  font-weight: 600;

  line-height: 1.6;

  cursor: pointer;
}

.information-faq details[open] summary {
  margin-bottom: 14px;

  color: var(--pink-dark);
}

.information-faq .link-btn {
  margin-top: 16px;

  padding: 0;
}

@media (max-width: 800px) {
  .information-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .information-hero {
    padding: 25px 5% 35px;
  }
}

@media (max-width: 480px) {
  .information-card,
  .information-banner {
    padding: 22px;
  }
}

@media (max-width: 480px) {
  .information-actions {
    align-items: stretch;

    flex-direction: column;
  }
}
</style>
