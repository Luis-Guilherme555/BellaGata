<script setup>
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import CartDrawer from '@/components/CartDrawer.vue'
import WhatsAppButton from '@/components/WhatsAppButton.vue'
</script>

<template>
  <div class="site">
    <SiteHeader />

    <router-view />

    <SiteFooter />

    <CartDrawer />

    <WhatsAppButton />
  </div>
</template>
