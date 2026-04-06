import { createI18n } from 'vue-i18n'
import en from './lang/en.json'
import fr from './lang/fr.json'

function getBrowserLocale(options = {}) {
  const defaultOptions = { countryCodeOnly: false }
  const opt = { ...defaultOptions, ...options }

  const navigatorLocale =
    navigator.languages !== undefined
      ? navigator.languages[0]
      : navigator.language

  if (!navigatorLocale) {
    return undefined
  }

  return opt.countryCodeOnly
    ? navigatorLocale.trim().split(/-|_/)[0]
    : navigatorLocale.trim()
}

const i18n = createI18n({
  legacy: false, // <--- ESTO ES OBLIGATORIO PARA usar useI18n()
  locale: localStorage.getItem('locale') || navigator.language.split('-')[0] || 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    fr
  }
})




export default i18n

