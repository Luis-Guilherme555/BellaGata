<script setup>
import { onMounted } from 'vue'
import {
  cancelProfileChanges,
  profile,
  profileDraft,
  profileFirstName,
  profileInitials,
  profileMessage,
  profileMessageType,
  saveProfile
} from '@/stores/perfil.js'
import { favoriteCount } from '@/stores/favoritos.js'
import { cartCount, cartOpen } from '@/stores/sacola.js'
import { openFavorites, scrollTo } from '@/composables/navegacao.js'
import { UserRound, ShoppingBag, ArrowRight, Heart } from 'lucide-vue-next'

onMounted(() => {
  profileDraft.value = { ...profile.value }
  profileMessage.value = ''
})
</script>

<template>
  <main class="profile-page">
    <section class="profile-hero">
      <button class="link-btn profile-back" @click="scrollTo('inicio')">← Voltar ao início</button>

      <p class="eyebrow">SEU ESPAÇO BELLA GATA</p>

      <h1>Meu perfil</h1>

      <p>Um cantinho para cuidar dos seus dados e encontrar seus favoritos.</p>
    </section>

    <div class="profile-layout">
      <aside class="profile-sidebar" aria-label="Resumo do perfil">
        <div class="profile-identity">
          <div class="profile-avatar" aria-hidden="true">
            <span v-if="profileInitials">{{ profileInitials }}</span>

            <UserRound v-else :size="38" :stroke-width="1.4" />
          </div>

          <p class="eyebrow">QUE BOM TER VOCÊ AQUI</p>

          <h2>Olá, {{ profileFirstName }}!</h2>

          <p>{{ profile.email || 'Deixe seu perfil com a sua cara.' }}</p>
        </div>

        <div class="profile-shortcuts">
          <button class="profile-shortcut" @click="openFavorites">
            <Heart :size="21" :stroke-width="1.7" />

            <span
              >Meus favoritos <small>{{ favoriteCount }} produtos salvos</small></span
            >

            <ArrowRight :size="18" />
          </button>

          <button class="profile-shortcut" @click="cartOpen = true">
            <ShoppingBag :size="21" :stroke-width="1.7" />

            <span
              >Minha sacola <small>{{ cartCount }} itens na sacola</small></span
            >

            <ArrowRight :size="18" />
          </button>
        </div>
      </aside>

      <section class="profile-panel" aria-labelledby="profile-form-title">
        <div class="profile-panel-heading">
          <span class="profile-panel-icon"><UserRound :size="24" :stroke-width="1.6" /></span>

          <div>
            <h2 id="profile-form-title">Meus dados</h2>

            <p>Preencha ou atualize suas informações pessoais.</p>
          </div>
        </div>

        <form class="profile-form" @submit.prevent="saveProfile">
          <div class="profile-field profile-field-full">
            <label for="profile-name">Nome completo <span>*</span></label>

            <input
              id="profile-name"
              v-model="profileDraft.name"
              name="name"
              type="text"
              autocomplete="name"
              placeholder="Como podemos chamar você?"
              required
              minlength="2"
              maxlength="100"
            />
          </div>

          <div class="profile-field">
            <label for="profile-email">E-mail <span>*</span></label>

            <input
              id="profile-email"
              v-model="profileDraft.email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="seuemail@exemplo.com"
              required
              maxlength="254"
            />
          </div>

          <div class="profile-field">
            <label for="profile-phone">Telefone <small>(opcional)</small></label>

            <input
              id="profile-phone"
              v-model="profileDraft.phone"
              name="tel"
              type="tel"
              autocomplete="tel"
              placeholder="(00) 00000-0000"
              maxlength="25"
            />
          </div>

          <p class="profile-local-note">
            Os dados ficam salvos apenas neste navegador. Este perfil ainda não possui login ou
            sincronização entre dispositivos.
          </p>

          <p
            v-if="profileMessage"
            class="profile-message"
            :class="{ 'is-error': profileMessageType === 'error' }"
            role="status"
          >
            {{ profileMessage }}
          </p>

          <div class="profile-form-actions">
            <button class="profile-cancel" type="button" @click="cancelProfileChanges">
              Cancelar alterações
            </button>

            <button class="primary" type="submit">Salvar alterações</button>
          </div>
        </form>
      </section>
    </div>
  </main>
</template>

<style scoped>
.profile-page {
  min-height: 70vh;

  background: #fffafb;
}

.profile-hero {
  padding: 35px 7% 45px;

  text-align: center;

  background:
    radial-gradient(ellipse at top right, #f8d5df, transparent 65%),
    linear-gradient(120deg, #fff8fa, #fce9ef);

  border-bottom: 1px solid var(--border);
}

.profile-back {
  display: block;

  margin-bottom: 32px;

  padding: 0;
}

.profile-hero h1 {
  margin: 0;

  color: var(--pink-dark);

  font:
    600 clamp(40px, 6vw, 62px)/1.1 'Cormorant Garamond',
    serif;
}

.profile-hero > p:last-child {
  margin: 17px auto 0;

  max-width: 540px;

  color: #765d62;

  font-size: 14px;

  line-height: 1.8;
}

.profile-layout {
  display: grid;

  grid-template-columns: minmax(240px, 310px) minmax(0, 1fr);

  gap: 28px;

  max-width: 1200px;

  margin: 0 auto;

  padding: 45px 5% 70px;

  align-items: start;
}

.profile-sidebar,
.profile-panel {
  background: white;

  border: 1px solid var(--border);

  border-radius: 16px;

  box-shadow: var(--shadow);

  overflow: hidden;

  min-width: 0;
}

.profile-identity {
  padding: 30px 22px 25px;

  text-align: center;

  background: linear-gradient(160deg, #fff5f7, #fff);
}

.profile-avatar {
  display: grid;

  place-items: center;

  width: 88px;

  height: 88px;

  margin: 0 auto 22px;

  border: 1px solid var(--gold-light);

  border-radius: 50%;

  background: #fce9ef;

  color: var(--pink-dark);

  font:
    600 32px 'Cormorant Garamond',
    serif;
}

.profile-identity .eyebrow {
  font-size: 9px;

  letter-spacing: 1.5px;
}

.profile-identity h2 {
  margin: 0 0 10px;

  color: #a46c48;

  font:
    600 32px 'Cormorant Garamond',
    serif;

  overflow-wrap: anywhere;
}

.profile-identity > p:last-child {
  margin: 0;

  color: #765d62;

  font-size: 12px;

  line-height: 1.7;

  overflow-wrap: anywhere;
}

.profile-shortcuts {
  padding: 10px 18px;

  border-top: 1px solid var(--border);
}

.profile-shortcut {
  display: flex;

  align-items: center;

  gap: 12px;

  width: 100%;

  padding: 18px 5px;

  border: 0;

  background: transparent;

  color: var(--pink-dark);

  text-align: left;
}

.profile-shortcut + .profile-shortcut {
  border-top: 1px solid var(--border);
}

.profile-shortcut > span {
  flex: 1;

  font-size: 13px;

  font-weight: 600;
}

.profile-shortcut small {
  display: block;

  margin-top: 6px;

  color: #765d62;

  font-size: 11px;

  font-weight: 400;
}

.profile-shortcut:hover {
  color: var(--gold);
}

.profile-panel {
  padding: 32px;
}

.profile-panel-heading {
  display: flex;

  align-items: center;

  gap: 14px;

  padding-bottom: 25px;

  margin-bottom: 25px;

  border-bottom: 1px solid var(--border);
}

.profile-panel-icon {
  display: grid;

  place-items: center;

  width: 48px;

  height: 48px;

  flex-shrink: 0;

  border-radius: 14px;

  background: var(--pink-light);

  color: var(--pink-dark);
}

.profile-panel-heading h2 {
  margin: 0;

  color: #a46c48;

  font:
    600 32px 'Cormorant Garamond',
    serif;
}

.profile-panel-heading p {
  margin: 6px 0 0;

  color: #765d62;

  font-size: 12px;

  line-height: 1.7;
}

.profile-form {
  display: grid;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 24px 18px;
}

.profile-field {
  display: flex;

  flex-direction: column;

  gap: 10px;

  min-width: 0;
}

.profile-field-full {
  grid-column: 1 / -1;
}

.profile-field label {
  color: #684b53;

  font-size: 13px;

  font-weight: 600;
}

.profile-field label span {
  color: var(--pink-dark);
}

.profile-field label small {
  font-weight: 400;

  font-size: 11px;
}

.profile-field input {
  width: 100%;

  min-width: 0;

  padding: 14px;

  border: 1px solid #efcfd8;

  border-radius: 10px;

  background: #fffcfd;

  color: var(--text);

  font-size: 13px;
}

.profile-field input::placeholder {
  color: #947e85;
}

.profile-field input:focus {
  background: white;

  border-color: var(--pink);
}

.profile-local-note {
  grid-column: 1 / -1;

  margin: 0;

  color: #765d62;

  font-size: 12px;

  line-height: 1.8;
}

.profile-form-actions {
  grid-column: 1 / -1;

  display: flex;

  flex-wrap: wrap;

  align-items: center;

  justify-content: flex-end;

  gap: 14px;

  padding-top: 24px;

  border-top: 1px solid var(--border);
}

@media (max-width: 800px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 800px) {
  .profile-panel {
    padding: 25px;
  }
}

@media (max-width: 480px) {
  .profile-hero {
    padding: 28px 5% 35px;
  }
}

@media (max-width: 480px) {
  .profile-layout {
    padding-top: 25px;

    gap: 20px;
  }
}

@media (max-width: 480px) {
  .profile-panel {
    padding: 22px 18px;
  }
}

@media (max-width: 480px) {
  .profile-form {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .profile-form-actions {
    flex-direction: column-reverse;

    align-items: stretch;
  }
}

@media (max-width: 480px) {
  .profile-form-actions button {
    width: 100%;
  }
}
</style>
