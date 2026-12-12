<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import libraryLogo from '@/assets/images/library-Logo-white-background.webp'
import { apiSignIn } from '@/functions/api/auth'
import { useUserStore } from '@/stores/user'
import { LoadingModal, MessageModal, CloseModal } from '@/functions/swal'

const router = useRouter()
const userStore = useUserStore()

const name = ref('')
const password = ref('')
const showPassword = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')
const fieldErrors = ref({
  name: '',
  password: '',
})

const handleSubmit = async () => {
  errorMessage.value = ''
  fieldErrors.value = { name: '', password: '' }

  if (!name.value.trim()) {
    fieldErrors.value.name = 'សូមបញ្ចូលឈ្មោះអ្នកប្រើប្រាស់។'
  }
  if (!password.value) {
    fieldErrors.value.password = 'សូមបញ្ចូលពាក្យសម្ងាត់។'
  }
  if (fieldErrors.value.name || fieldErrors.value.password) {
    return
  }

  isSubmitting.value = true
  LoadingModal('កំពុងចូលប្រើប្រាស់...')

  try {
    const { data } = await apiSignIn({
      name: name.value.trim(),
      password: password.value,
    })

    userStore.setState(data.user)
    userStore.setSanctumToken(data.token)

    CloseModal()
    await MessageModal(
      {
        icon: 'success',
        title: 'ចូលប្រើប្រាស់បានជោគជ័យ',
        text: data.message || 'សូមស្វាគមន៍មកកាន់ប្រព័ន្ធបណ្ណាល័យ។',
        timer: 1200,
      },
      () => router.replace({ name: 'dashboard' })
    )
  } catch (error) {
    CloseModal()

    if (error.response?.status === 422 && error.response.data?.errors) {
      const errors = error.response.data.errors
      fieldErrors.value.name = errors.name?.[0] ?? ''
      fieldErrors.value.password = errors.password?.[0] ?? ''
      errorMessage.value =
        error.response.data.message || 'ឈ្មោះអ្នកប្រើប្រាស់ ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ។'
    } else if (error.response?.data?.message) {
      errorMessage.value = error.response.data.message
    } else {
      errorMessage.value = 'មិនអាចភ្ជាប់ទៅកាន់ម៉ាស៊ីនមេបានទេ។ សូមព្យាយាមម្ដងទៀត។'
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="min-h-screen w-full bg-[#f4f6f9] flex items-center justify-center px-4 py-8">
    <section
      class="w-full max-w-[420px] rounded-[20px] bg-white px-8 py-9 sm:px-9 sm:py-10 shadow-[0_10px_35px_rgba(15,23,42,0.08)] border border-slate-200/70"
    >
      <!-- Logo & Header -->
      <div class="flex flex-col items-center text-center">
        <img
          :src="libraryLogo"
          alt="វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា បណ្ណាល័យ"
          class="h-14 w-auto object-contain select-none"
        />

        <!-- Portal Badge -->
        <div
          class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#eef4ff] border border-[#dce8ff] px-3.5 py-1 text-[11.5px] font-semibold text-[#1d5bd6]"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-[#1d5bd6]" aria-hidden="true"></span>
          <span>ផ្ទាំងគ្រប់គ្រងបណ្ណាល័យ</span>
        </div>

        <!-- Welcome Title -->
        <h1 class="mt-3.5 text-[23px] font-bold tracking-tight text-slate-900">
          សូមស្វាគមន៍
        </h1>

        <!-- Subtitle -->
        <p class="mt-1.5 text-[12.5px] text-slate-500 leading-relaxed">
          សូមបញ្ចូលគណនីដើម្បីចូលប្រើប្រាស់ប្រព័ន្ធបណ្ណាល័យ
        </p>
      </div>

      <!-- Error Alert -->
      <div
        v-if="errorMessage"
        role="alert"
        class="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
      >
        <i class="fa-solid fa-circle-exclamation mt-0.5 shrink-0"></i>
        <span>{{ errorMessage }}</span>
      </div>

      <!-- Login Form -->
      <form class="mt-6 space-y-4" @submit.prevent="handleSubmit" novalidate>
        <!-- Username Field -->
        <div>
          <label
            for="username"
            class="mb-1.5 block text-[13px] font-semibold text-slate-800"
          >
            ឈ្មោះអ្នកប្រើប្រាស់
          </label>
          <div
            :class="[
              'flex items-center rounded-xl border bg-[#edf2fa] px-3.5 transition-all focus-within:ring-2',
              fieldErrors.name
                ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/20'
                : 'border-slate-200/90 focus-within:border-[#3b82f6] focus-within:ring-[#3b82f6]/25',
            ]"
          >
            <i class="fa-regular fa-user text-sm text-slate-400 shrink-0"></i>
            <input
              id="username"
              v-model="name"
              type="text"
              name="name"
              autocomplete="username"
              placeholder="បញ្ចូលឈ្មោះអ្នកប្រើប្រាស់"
              required
              class="h-11 w-full bg-transparent pl-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              @input="fieldErrors.name = ''"
            />
          </div>
          <p v-if="fieldErrors.name" class="mt-1 text-[11.5px] text-red-600">
            {{ fieldErrors.name }}
          </p>
        </div>

        <!-- Password Field -->
        <div>
          <label
            for="password"
            class="mb-1.5 block text-[13px] font-semibold text-slate-800"
          >
            ពាក្យសម្ងាត់
          </label>
          <div
            :class="[
              'flex items-center rounded-xl border bg-[#edf2fa] px-3.5 transition-all focus-within:ring-2',
              fieldErrors.password
                ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/20'
                : 'border-slate-200/90 focus-within:border-[#3b82f6] focus-within:ring-[#3b82f6]/25',
            ]"
          >
            <i class="fa-solid fa-lock text-sm text-slate-400 shrink-0"></i>
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              name="password"
              autocomplete="current-password"
              placeholder="••••••••"
              required
              class="h-11 w-full bg-transparent pl-2.5 pr-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              @input="fieldErrors.password = ''"
            />
            <button
              type="button"
              class="shrink-0 text-[12px] font-semibold text-[#1d5bd6] hover:text-[#1545a8] transition-colors cursor-pointer select-none focus:outline-none"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'លាក់' : 'បង្ហាញ' }}
            </button>
          </div>
          <p v-if="fieldErrors.password" class="mt-1 text-[11.5px] text-red-600">
            {{ fieldErrors.password }}
          </p>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isSubmitting"
          class="mt-2 h-11 w-full rounded-xl bg-[#0057d9] text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,87,217,0.25)] transition-all hover:bg-[#0049b8] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {{ isSubmitting ? 'កំពុងចូលប្រើប្រាស់...' : 'ចូលប្រើប្រាស់' }}
        </button>
      </form>

      <!-- Footer Info -->
      <div class="mt-5 text-center">
        <p class="inline-flex items-center justify-center gap-1.5 text-[11.5px] text-slate-500">
          <i class="fa-solid fa-shield-halved text-xs text-slate-400 shrink-0"></i>
          <span>ការចូលប្រើប្រាស់មានសុវត្ថិភាពសម្រាប់មន្ត្រី</span>
        </p>

        <p class="mt-2 text-[11px] leading-relaxed text-slate-400">
          ប្រសិនបើគណនីជាប់សោ ឬមិនអាចចូលបាន សូមទាក់ទងផ្នែកបច្ចេកទេសបណ្ណាល័យ។
        </p>
      </div>
    </section>
  </main>
</template>
