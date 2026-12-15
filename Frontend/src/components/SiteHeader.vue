<script setup>
import { products } from '@/data/produtos.js'
import { profile } from '@/stores/perfil.js'
import { favoriteCount } from '@/stores/favoritos.js'
import { cartCount, cartOpen } from '@/stores/sacola.js'
import { search } from '@/stores/catalogo.js'
import {
  activePage,
  openCatalog,
  openFavorites,
  openInformationPage,
  openProfile,
  scrollTo
} from '@/composables/navegacao.js'
import { Truck, Search, UserRound, Heart } from 'lucide-vue-next'
</script>

<template>
  <div class="topbar">
    <div>♥ Beleza</div>

    <div class="top-links">
      <span>Autocuidado</span>

      <span>•</span>

      <span>Você</span>
    </div>

    <div class="shipping">
      <Truck :size="17" :stroke-width="1.7" />

      <span>Frete grátis em compras acima de R$ 199</span>
    </div>
  </div>

  <header class="header">
    <button class="brand" @click="scrollTo('inicio')" aria-label="Voltar ao início">
      <img :src="'/logo-gatinha.png'" alt="" class="brand-icon" />

      <span>
        <strong>BELLA GATA</strong>

        <small>BELEZA E ESTÉTICA</small>
      </span>
    </button>

    <nav class="nav">
      <button :class="{ active: activePage === 'home' }" @click="scrollTo('inicio')">Início</button>

      <button
        :class="{ active: activePage === 'products' || activePage === 'product' }"
        @click="openCatalog"
      >
        Produtos
      </button>

      <button
        :class="{ active: activePage === 'services' }"
        @click="openInformationPage('services')"
      >
        Serviços
      </button>

      <button @click="scrollTo('promocoes')">Promoções</button>

      <button :class="{ active: activePage === 'about' }" @click="openInformationPage('about')">
        Sobre
      </button>

      <button :class="{ active: activePage === 'contact' }" @click="openInformationPage('contact')">
        Contato
      </button>
    </nav>

    <div class="header-actions">
      <form class="search" role="search" @submit.prevent="openCatalog">
        <input
          v-model="search"
          type="search"
          placeholder="O que você procura?"
          aria-label="Buscar produtos"
        />

        <button type="submit" class="header-search-submit" aria-label="Buscar">
          <Search :size="18" />
        </button>
      </form>

      <button
        class="icon-btn profile-header-btn"
        :class="{ 'is-active': activePage === 'profile' }"
        title="Meu perfil"
        aria-label="Abrir meu perfil"
        :aria-current="activePage === 'profile' ? 'page' : undefined"
        @click="openProfile"
      >
        <UserRound :size="23" :stroke-width="1.7" />
      </button>

      <button
        class="icon-btn favorites-header-btn"
        :class="{ 'is-active': activePage === 'favorites' }"
        title="Favoritos"
        :aria-label="`Abrir favoritos: ${favoriteCount} produtos`"
        :aria-current="activePage === 'favorites' ? 'page' : undefined"
        @click="openFavorites"
      >
        <Heart :size="23" :fill="activePage === 'favorites' ? 'currentColor' : 'none'" />

        <b v-if="favoriteCount">{{ favoriteCount }}</b>
      </button>

      <button
        class="icon-btn cart-icon-btn"
        title="Abrir carrinho"
        aria-label="Abrir carrinho"
        @click="cartOpen = true"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6" />

          <circle cx="9.5" cy="20" r="1" />

          <circle cx="17.5" cy="20" r="1" />
        </svg>

        <b>{{ cartCount }}</b>
      </button>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  min-height: 36px;

  padding: 5px 7%;

  display: flex;

  align-items: center;

  justify-content: space-between;

  background: #fbe4e9;

  color: #9b5969;

  font-size: 13px;
}

.top-links {
  display: flex;

  gap: 12px;
}

.shipping {
  color: #875e66;

  display: flex;

  align-items: center;

  gap: 8px;
}

.shipping svg {
  color: var(--pink-dark);

  flex-shrink: 0;
}

.header {
  position: sticky;

  top: 0;

  z-index: 20;

  min-height: 82px;

  padding: 10px 6%;

  display: flex;

  align-items: center;

  gap: 30px;

  background: rgba(255, 255, 255, 0.96);

  border-bottom: 1px solid #f5e7e9;

  backdrop-filter: blur(10px);
}

.brand {
  border: 0;

  background: transparent;

  display: flex;

  align-items: center;

  gap: 10px;

  color: var(--gold);

  text-align: left;

  padding: 0;
}

.brand strong {
  display: block;

  font:
    600 29px/25px 'Cormorant Garamond',
    serif;

  letter-spacing: 2px;
}

.brand small {
  display: block;

  margin-top: 4px;

  font-size: 9px;

  letter-spacing: 2.5px;

  color: #b68b65;
}

.nav {
  flex: 1;

  display: flex;

  justify-content: center;

  gap: 27px;
}

.nav button {
  padding: 28px 0 10px;

  border-bottom: 2px solid transparent;
}

.nav button.active,
.nav button:hover {
  color: var(--pink);

  border-bottom-color: var(--pink);
}

.header-actions {
  display: flex;

  align-items: center;

  gap: 8px;
}

.search {
  width: 270px;

  height: 38px;

  border: 1px solid #efcfd8;

  border-radius: 22px;

  display: flex;

  align-items: center;

  padding: 0 13px;
}

.search input {
  width: 100%;

  border: 0;

  outline: 0;

  color: var(--text);

  font-size: 13px;
}

.search span {
  color: var(--pink);

  font-size: 21px;
}

.icon-btn {
  position: relative;

  width: 34px;

  height: 36px;

  display: grid;

  place-items: center;

  border: 0;

  background: transparent;

  color: var(--pink-dark);

  font-size: 22px;

  transition:
    color 0.2s,
    transform 0.2s;
}

.icon-btn:hover {
  color: var(--gold);

  transform: translateY(-1px);
}

.cart-icon-btn svg {
  width: 23px;

  height: 23px;

  fill: none;

  stroke: currentColor;

  stroke-width: 1.55;

  stroke-linecap: round;

  stroke-linejoin: round;
}

.cart-icon-btn b {
  position: absolute;

  right: -1px;

  top: 0;

  min-width: 16px;

  height: 16px;

  padding: 0 4px;

  border-radius: 50%;

  display: grid;

  place-items: center;

  background: var(--pink);

  color: white;

  font-size: 9px;

  font-weight: 700;
}

@media (max-width: 1100px) {
  .nav {
    gap: 13px;
  }
}

@media (max-width: 1100px) {
  .search {
    width: 180px;
  }
}

@media (max-width: 800px) {
  .topbar {
    padding: 0 4%;
  }
}

@media (max-width: 800px) {
  .shipping,
  .top-links {
    display: none;
  }
}

@media (max-width: 800px) {
  .header {
    padding: 12px 5%;

    flex-wrap: wrap;
  }
}

@media (max-width: 800px) {
  .nav {
    order: 3;

    width: 100%;

    overflow-x: auto;

    justify-content: flex-start;
  }
}

@media (max-width: 800px) {
  .nav button {
    padding: 7px 0;

    white-space: nowrap;
  }
}

@media (max-width: 800px) {
  .header-actions {
    margin-left: auto;
  }
}

@media (max-width: 800px) {
  .search {
    display: none;
  }
}

@media (max-width: 480px) {
  .brand strong {
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .icon-btn:not(.cart-icon-btn) {
    display: none;
  }
}

.top-links {
  font-size: 13px;
}

@media (max-width: 800px) {
  .topbar {
    font-size: 12px;
  }
}

@media (max-width: 480px) {
  .icon-btn.favorites-header-btn {
    display: grid;
  }
}

@media (max-width: 480px) {
  .icon-btn.profile-header-btn {
    display: grid;
  }
}

.header-search-submit {
  border: 0;

  background: transparent;

  color: var(--pink-dark);

  padding: 4px;

  display: grid;

  place-items: center;
}
</style>
