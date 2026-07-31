import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import pt from './locales/pt.json'
import en from './locales/en.json'
import es from './locales/es.json'

const getInitialLanguage = (): string => {
  // 1. Se o usuário já escolheu manualmente um idioma antes, respeita o localStorage
  const savedLang = localStorage.getItem('lang')
  if (savedLang && ['pt', 'en', 'es'].includes(savedLang)) {
    return savedLang
  }

  // 2. Detecta o idioma do navegador do usuário (ex: 'pt-BR' -> 'pt', 'es-ES' -> 'es')
  const browserLangs = navigator.languages || [navigator.language || '']
  for (const lang of browserLangs) {
    const code = lang.toLowerCase().split('-')[0]
    if (['pt', 'en', 'es'].includes(code)) {
      return code
    }
  }

  // 3. Fallback padrão caso não encontre correspondência
  return 'pt'
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      pt: { translation: pt },
      en: { translation: en },
      es: { translation: es },
    },
    lng: getInitialLanguage(),
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
