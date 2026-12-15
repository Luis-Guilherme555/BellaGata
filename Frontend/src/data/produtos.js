export const skinTones = [
  { value: 'muito-clara', label: 'Muito clara', color: '#f3d6c4' },

  { value: 'clara', label: 'Clara', color: '#e7bb98' },

  { value: 'media', label: 'Média', color: '#c58e65' },

  { value: 'morena', label: 'Morena', color: '#a86c47' },

  { value: 'escura', label: 'Escura', color: '#76482f' },

  { value: 'profunda', label: 'Profunda', color: '#482d24' }
]

export const undertones = [
  { value: 'quente', label: 'Quente', description: 'Fundo mais dourado ou amarelado' },

  { value: 'neutro', label: 'Neutro', description: 'Equilíbrio entre os fundos quente e frio' },

  { value: 'frio', label: 'Frio', description: 'Fundo mais rosado ou avermelhado' }
]

export const demoShadeColors = [
  ['#f2d2af', '#efcebd', '#ecc4bc'],

  ['#dfb17c', '#dbaf91', '#d6a394'],

  ['#c49152', '#bf8e6b', '#b98070'],

  ['#a96f37', '#a4714e', '#a26758'],

  ['#7e502c', '#795038', '#77463e'],

  ['#50341d', '#503729', '#4b2e2a']
]

export const demoFoundationShades = skinTones.flatMap((tone, toneIndex) => {
  return undertones.map((undertone, undertoneIndex) => ({
    id: `bella-${toneIndex + 1}-${undertone.value}`,

    code: `${(toneIndex + 1) * 100}${['Q', 'N', 'F'][undertoneIndex]}`,

    name: `${tone.label} · ${undertone.label}`,

    tone: tone.value,

    undertone: undertone.value,

    color: demoShadeColors[toneIndex][undertoneIndex]
  }))
})
export const categories = ['Todos', 'Maquiagem', 'Skincare', 'Perfumaria', 'Acessórios']
export const products = [
  {
    id: 1,

    name: 'Gloss Labial Shine',

    category: 'Maquiagem',

    description: 'Brilho e hidratação',

    oldPrice: 'R$ 49,90',

    price: 'R$ 34,90',

    image:
      'https://images.unsplash.com/photo-1631214524020-7e18db5f1f3e?auto=format&fit=crop&w=700&q=80'
  },

  {
    id: 2,

    name: 'Base Líquida Matte',

    isDemo: true,

    shades: demoFoundationShades,

    category: 'Maquiagem',

    description: 'Alta cobertura',

    oldPrice: 'R$ 89,90',

    price: 'R$ 59,90',

    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80'
  },

  {
    id: 3,

    name: 'Perfume Feminino Bella',

    category: 'Perfumaria',

    description: 'Fragrância envolvente',

    oldPrice: 'R$ 129,90',

    price: 'R$ 89,90',

    image:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80'
  },

  {
    id: 4,

    name: 'Hidratante Facial',

    category: 'Skincare',

    description: 'Pele mais saudável',

    oldPrice: 'R$ 69,90',

    price: 'R$ 49,90',

    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=80'
  },

  {
    id: 5,

    name: 'Paleta de Sombras',

    category: 'Maquiagem',

    description: '12 tons incríveis',

    oldPrice: 'R$ 79,90',

    price: 'R$ 54,90',

    image:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80'
  }
]
