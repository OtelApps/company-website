import './assets/main.css'

if (typeof document !== 'undefined') {
  document.documentElement.classList.remove('dark')
  // Starší verze ukládala jazyk a vzhled automaticky i bez výběru návštěvníka.
  try {
    localStorage.removeItem('locale')
    localStorage.removeItem('theme')
  } catch (error) {
    if (error.name !== 'SecurityError') throw error
  }
  try {
    if (/(?:^|;\s*)cookie_consent=/.test(document.cookie)) {
      document.cookie = 'cookie_consent=; Path=/; Max-Age=0; SameSite=Lax'
    }
  } catch (error) {
    if (error.name !== 'SecurityError') throw error
  }
}

import { createApp } from 'vue'
import App from './App.vue'
import router from '../router'
import i18n from './i18n/index.js'

const app = createApp(App)

app.use(router)
app.use(i18n)
app.mount('#app')
