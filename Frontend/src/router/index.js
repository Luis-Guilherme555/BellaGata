import { createRouter, createWebHashHistory } from 'vue-router'

const information = () => import('@/views/InformacoesView.vue')
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    { path: '/produtos', name: 'products', component: () => import('@/views/ProdutosView.vue') },
    { path: '/produtos/:id', name: 'product', component: () => import('@/views/ProdutoView.vue') },
    { path: '/favoritos', name: 'favorites', component: () => import('@/views/FavoritosView.vue') },
    { path: '/perfil', name: 'profile', component: () => import('@/views/PerfilView.vue') },
    {
      path: '/consultor',
      name: 'consultant',
      component: () => import('@/views/ConsultorView.vue')
    },
    { path: '/pagamento', name: 'checkout', component: () => import('@/views/PagamentoView.vue') },
    ...[
      ['sobre', 'about'],
      ['contato', 'contact'],
      ['trabalhe-conosco', 'careers'],
      ['duvidas', 'faq'],
      ['trocas', 'returns'],
      ['privacidade', 'privacy'],
      ['servicos', 'services']
    ].map(([path, name]) => ({ path: '/' + path, name, component: information })),
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

export default router
