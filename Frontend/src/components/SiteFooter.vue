<script setup>
import { ref } from 'vue'
import { storeLinks } from '@/data/loja.js'
import { activePage, openInformationPage } from '@/composables/navegacao.js'
import { Mail, Instagram } from 'lucide-vue-next'
import PixIcon from '@/components/PixIcon.vue'

const socialNotice = ref('')
</script>

<template>
  <footer id="contato" class="footer">
    <div class="footer-brand">
      <span class="brand-mark">
        <img :src="'/logo-gatinha.png'" alt="" class="brand-icon" />
      </span>

      <strong>BELLA GATA</strong>

      <small>BELEZA E ESTÉTICA</small>
    </div>

    <div>
      <h4>Institucional</h4>

      <button
        type="button"
        class="footer-link"
        :aria-current="activePage === 'about' ? 'page' : undefined"
        @click="openInformationPage('about')"
      >
        Sobre nós
      </button>

      <button
        type="button"
        class="footer-link"
        :aria-current="activePage === 'contact' ? 'page' : undefined"
        @click="openInformationPage('contact')"
      >
        Contato
      </button>

      <button
        type="button"
        class="footer-link"
        :aria-current="activePage === 'careers' ? 'page' : undefined"
        @click="openInformationPage('careers')"
      >
        Trabalhe conosco
      </button>
    </div>

    <div>
      <h4>Ajuda</h4>

      <button
        type="button"
        class="footer-link"
        :aria-current="activePage === 'faq' ? 'page' : undefined"
        @click="openInformationPage('faq')"
      >
        Dúvidas frequentes
      </button>

      <button
        type="button"
        class="footer-link"
        :aria-current="activePage === 'returns' ? 'page' : undefined"
        @click="openInformationPage('returns')"
      >
        Trocas e devoluções
      </button>

      <button
        type="button"
        class="footer-link"
        :aria-current="activePage === 'privacy' ? 'page' : undefined"
        @click="openInformationPage('privacy')"
      >
        Política de privacidade
      </button>
    </div>

    <div class="payment-section">
      <h4>Formas de pagamento</h4>

      <div class="payment-methods" aria-label="Formas de pagamento aceitas">
        <div class="payment-card visa">VISA</div>

        <div class="payment-card mastercard">
          <span></span>

          <span></span>
        </div>

        <div class="payment-card hipercard">Hipercard</div>

        <div class="payment-card elo">elo</div>

        <div class="payment-card amex">
          AMERICAN<br />

          EXPRESS
        </div>

        <div class="payment-card pix">
          <PixIcon />

          pix
        </div>
      </div>
    </div>

    <div class="social-section">
      <h4>Acompanhe nossas redes</h4>

      <div class="social-links">
        <a
          :href="storeLinks.instagram || 'https://www.instagram.com/bellagatamakes/'"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram da Bella Gata"
          title="Instagram"
        >
          <Instagram :size="24" :stroke-width="1.8" />
        </a>

        <a
          href="https://wa.me/557199000011"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp da Bella Gata"
          title="WhatsApp"
        >
          <svg class="whatsapp-logo" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12.04 2a9.82 9.82 0 0 0-8.42 14.87L2.3 22l5.26-1.38A9.86 9.86 0 1 0 12.04 2Zm0 17.94a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.12.82.83-3.04-.2-.31a8.13 8.13 0 1 1 6.92 3.84Zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.57.18 1.09.16 1.5.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"
            />
          </svg>
        </a>

        <component
          :is="storeLinks.email ? 'a' : 'button'"
          :href="
            storeLinks.email
              ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(storeLinks.email)}`
              : undefined
          "
          target="_blank"
          rel="noopener noreferrer"
          :type="storeLinks.email ? undefined : 'button'"
          aria-label="Enviar e-mail para a Bella Gata"
          title="E-mail"
          @click="
            socialNotice = storeLinks.email
              ? ''
              : 'O e-mail de contato será disponibilizado em breve.'
          "
        >
          <Mail :size="24" :stroke-width="1.8" aria-hidden="true" />
        </component>

        <component
          :is="storeLinks.tiktok ? 'a' : 'button'"
          :href="storeLinks.tiktok || undefined"
          :type="storeLinks.tiktok ? undefined : 'button'"
          :target="storeLinks.tiktok ? '_blank' : undefined"
          :rel="storeLinks.tiktok ? 'noopener noreferrer' : undefined"
          aria-label="TikTok da Bella Gata"
          title="TikTok"
          @click="
            socialNotice = storeLinks.tiktok
              ? ''
              : 'O perfil oficial do TikTok será disponibilizado em breve.'
          "
        >
          <svg
            class="tiktok-logo"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M16.6 2h-3.2v13.4a3.1 3.1 0 1 1-2.7-3.08V9.08a6.3 6.3 0 1 0 5.9 6.32V8.58A8.5 8.5 0 0 0 21 9.8V6.6A4.4 4.4 0 0 1 16.6 2Z"
            />
          </svg>
        </component>
      </div>

      <p v-if="socialNotice" class="social-notice" role="status">{{ socialNotice }}</p>
    </div>

    <p class="copyright">© 2026 Bella Gata. Todos os direitos reservados. ♥</p>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;

  padding: 48px 8% 25px;

  display: grid;

  grid-template-columns: 1.3fr repeat(4, 1fr);

  gap: 30px;

  background: linear-gradient(120deg, #f8dce3, #fdecef);

  color: #875f67;
}

.footer-brand {
  color: var(--gold);
}

.footer-brand strong {
  display: block;

  margin-top: 10px;

  font:
    600 29px 'Cormorant Garamond',
    serif;

  letter-spacing: 3px;
}

.footer-brand small {
  display: block;

  font-size: 9px;

  letter-spacing: 2px;
}

.footer h4 {
  margin: 0 0 14px;

  color: #754c55;

  font-size: 18px;
}

.footer a {
  display: block;

  margin: 8px 0;

  color: #956d76;

  font-size: 16px;

  line-height: 1.4;
}

.payments,
.social-links {
  display: flex;

  align-items: center;

  gap: 12px;
}

.social-links a,
.social-links button {
  width: 42px;

  height: 42px;

  display: flex;

  align-items: center;

  justify-content: center;

  border: 1px solid #efb8c8;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.55);

  color: var(--pink-dark);

  text-decoration: none;

  transition:
    transform 0.2s ease,
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.social-links a:hover,
.social-links button:hover {
  background: var(--pink);

  color: white;

  border-color: var(--pink);

  transform: translateY(-3px);
}

.copyright {
  grid-column: 1 / -1;

  text-align: center;

  margin: 10px 0 0;

  padding-top: 20px;

  border-top: 1px solid #edcbd3;

  font-size: 12px;
}

@media (max-width: 800px) {
  .footer {
    grid-template-columns: repeat(2, 1fr);

    padding-left: 8%;

    padding-right: 8%;
  }
}

@media (max-width: 480px) {
  .footer {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .copyright {
    grid-column: auto;
  }
}

.payment-methods {
  display: flex;

  align-items: center;

  flex-wrap: wrap;

  gap: 6px;
}

.payment-card {
  height: 29px;

  min-width: 41px;

  padding: 0 5px;

  display: flex;

  align-items: center;

  justify-content: center;

  gap: 1px;

  border: 1px solid #ffc3d6;

  border-radius: 3px;

  color: #ff1680;

  background: #fff8fb;

  box-sizing: border-box;

  font-size: 11px;

  font-weight: 800;

  font-style: italic;

  white-space: nowrap;
}

.payment-card.hipercard {
  font-size: 9px;

  font-weight: 600;
}

.payment-card.elo {
  font-size: 11px;
}

.payment-card.amex {
  font-size: 6px;

  line-height: 7px;

  text-align: center;
}

.payment-card.pix {
  font-size: 12px;
}

.pix-symbol {
  font-size: 14px;
}

.mastercard span {
  display: block;

  width: 15px;

  height: 15px;

  border-radius: 50%;

  background: #ff1680;
}

.mastercard span + span {
  margin-left: -6px;

  opacity: 0.75;
}

@media (max-width: 800px) {
  .footer {
    gap: 24px;
  }
}

.footer .footer-link {
  display: block;

  width: fit-content;

  max-width: 100%;

  margin: 8px 0;

  padding: 0;

  border: 0;

  background: transparent;

  color: #956d76;

  font: inherit;

  font-size: 16px;

  line-height: 1.4;

  text-align: left;

  cursor: pointer;
}

.footer .footer-link:hover,
.footer .footer-link[aria-current='page'] {
  color: var(--pink-dark);

  text-decoration: underline;

  text-underline-offset: 4px;
}

.payment-card.pix :deep(.pix-icon) {
  width: 17px;

  height: 17px;
}

.payment-card.pix {
  gap: 4px;
}

.social-links {
  flex-wrap: wrap;
}

.social-links button {
  margin: 8px 0;

  padding: 0;

  cursor: pointer;
}

.social-links a:focus-visible,
.social-links button:focus-visible {
  outline: 2px solid var(--pink-dark);

  outline-offset: 4px;
}

.tiktok-logo {
  display: block;

  flex-shrink: 0;
}

.social-notice {
  margin: 10px 0 0;

  color: #754c55;

  font-size: 12px;

  line-height: 1.7;
}
</style>
