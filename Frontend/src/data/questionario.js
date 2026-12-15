export const consultantQuestions = [
  {
    key: 'category',

    title: 'O que você quer descobrir?',

    description: 'Escolha a categoria que combina com o que você procura.',

    options: [
      { value: 'Todos', label: 'Quero explorar', detail: 'Ver opções de todas as categorias' },

      { value: 'Maquiagem', label: 'Maquiagem', detail: 'Gloss, base e paleta de sombras' },

      { value: 'Skincare', label: 'Skincare', detail: 'Produtos de cuidado facial' },

      { value: 'Perfumaria', label: 'Perfumaria', detail: 'Fragrâncias para sua seleção' },

      { value: 'Acessórios', label: 'Acessórios', detail: 'Consultar as opções do catálogo' }
    ]
  },

  {
    key: 'budget',

    title: 'Quanto pretende gastar por produto?',

    description: 'Vamos respeitar seu limite em cada sugestão.',

    options: [
      { value: '50', label: 'Até R$ 50', detail: 'Uma escolha que cabe no bolso' },

      { value: '75', label: 'Até R$ 75', detail: 'Mais opções para sua rotina' },

      { value: '100', label: 'Até R$ 100', detail: 'Explore a seleção completa nesta faixa' },

      { value: 'unlimited', label: 'Sem limite definido', detail: 'Quero conhecer todas as opções' }
    ]
  },

  {
    key: 'priority',

    title: 'O que importa mais na sua escolha?',

    description: 'Sua resposta define a ordem das sugestões.',

    options: [
      { value: 'price', label: 'Menor preço', detail: 'Os produtos mais baratos primeiro' },

      {
        value: 'discount',
        label: 'Maior desconto',
        detail: 'A maior redução percentual de preço primeiro'
      }
    ]
  }
]
