import { computed, ref } from 'vue'

export const PROFILE_KEY = 'bella-gata-profile'

export const profile = ref({ name: '', email: '', phone: '' })

export const profileDraft = ref({ ...profile.value })

export const profileMessage = ref('')

export const profileMessageType = ref('success')

export const profileFirstName = computed(
  () => profile.value.name.trim().split(/\s+/)[0] || 'visitante'
)

export const profileInitials = computed(() => {
  const names = profile.value.name.trim().split(/\s+/).filter(Boolean)

  return names.length
    ? `${names[0][0]}${names.length > 1 ? names[names.length - 1][0] : ''}`.toUpperCase()
    : ''
})

export function cancelProfileChanges() {
  profileDraft.value = { ...profile.value }

  profileMessageType.value = 'success'

  profileMessage.value = 'Alterações descartadas.'
}

export function saveProfile() {
  const data = {
    name: profileDraft.value.name.trim(),

    email: profileDraft.value.email.trim(),

    phone: profileDraft.value.phone.trim()
  }

  if (data.name.length < 2) {
    profileMessageType.value = 'error'

    profileMessage.value = 'Digite seu nome com pelo menos dois caracteres.'

    return
  }

  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(data))

    profile.value = data

    profileDraft.value = { ...data }

    profileMessageType.value = 'success'

    profileMessage.value = 'Pronto! Seus dados foram salvos neste navegador.'
  } catch {
    profileMessageType.value = 'error'

    profileMessage.value =
      'Não foi possível salvar. Verifique se o navegador permite armazenamento e tente novamente.'
  }
}

export function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null')

    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      profile.value = {
        name: typeof saved.name === 'string' ? saved.name.slice(0, 100) : '',

        email: typeof saved.email === 'string' ? saved.email.slice(0, 254) : '',

        phone: typeof saved.phone === 'string' ? saved.phone.slice(0, 25) : ''
      }

      profileDraft.value = { ...profile.value }
    }
  } catch {
    // O formulário continua disponível quando não há dados válidos salvos.
  }
}

loadProfile()
