import { createApp } from 'vue'
import { createPinia } from 'pinia'

import '@/style.css'
import App from '@/App.vue'
import { i18n } from '@/i18n'
import { useStore } from '@/stores/main'

const app = createApp(App)

app.use(createPinia())
app.use(i18n)

useStore()

app.mount('#app')
