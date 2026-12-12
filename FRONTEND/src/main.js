import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import './main.css'
import App from './App.vue'
import router from './router'
import { useUserStore } from '@/stores/user'
import { apiVerify } from '@/functions/api/auth'

const app = createApp(App)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)

const userStore = useUserStore()

router.beforeEach(async (to) => {
  const { guarded } = to.meta
  if (guarded === undefined) {
    return
  }

  const token = userStore.getSanctumToken()
  if (token) {
    try {
      const response = await apiVerify(token)
      const { data } = response
      userStore.setState(data.user)
    } catch (error) {
      if (error.response && error.response.status === 401) {
        userStore.reset()
      }
    }
  } else {
    userStore.reset()
  }

  if (guarded && !userStore.isAuthenticated) {
    return { name: 'auth.signin' }
  }
  if (!guarded && userStore.isAuthenticated) {
    return { name: 'dashboard' }
  }
})

app.use(router)
app.mount('#app')
