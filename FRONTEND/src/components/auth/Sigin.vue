<script setup>
import { ref } from 'vue'
import libraryLogo from '@/assets/images/library-Logo-white-background.webp'

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''

  if (!username.value.trim() || !password.value) {
    errorMessage.value = 'សូមបញ្ចូលឈ្មោះអ្នកប្រើប្រាស់ និងពាក្យសម្ងាត់។'
    return
  }

  isSubmitting.value = true
  try {
    // TODO: Connect to backend authentication endpoint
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
        class="mt-5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
      >
        {{ errorMessage }}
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
            class="flex items-center rounded-xl border border-slate-200/90 bg-[#edf2fa] px-3.5 transition-all focus-within:border-[#3b82f6] focus-within:ring-2 focus-within:ring-[#3b82f6]/25"
          >
            <svg
              class="h-4 w-4 shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              id="username"
              v-model="username"
              type="text"
              name="username"
              autocomplete="username"
              placeholder="បញ្ចូលឈ្មោះអ្នកប្រើប្រាស់"
              required
              class="h-11 w-full bg-transparent pl-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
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
            class="flex items-center rounded-xl border border-slate-200/90 bg-[#edf2fa] px-3.5 transition-all focus-within:border-[#3b82f6] focus-within:ring-2 focus-within:ring-[#3b82f6]/25"
          >
            <svg
              class="h-4 w-4 shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              name="password"
              autocomplete="current-password"
              placeholder="••••••••"
              required
              class="h-11 w-full bg-transparent pl-2.5 pr-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="button"
              class="shrink-0 text-[12px] font-semibold text-[#1d5bd6] hover:text-[#1545a8] transition-colors cursor-pointer select-none focus:outline-none"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'លាក់' : 'បង្ហាញ' }}
            </button>
          </div>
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
          <svg
            class="h-3.5 w-3.5 shrink-0 text-slate-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span>ការចូលប្រើប្រាស់មានសុវត្ថិភាពសម្រាប់មន្ត្រី</span>
        </p>

        <p class="mt-2 text-[11px] leading-relaxed text-slate-400">
          ប្រសិនបើគណនីជាប់សោ ឬមិនអាចចូលបាន សូមទាក់ទងផ្នែកបច្ចេកទេសបណ្ណាល័យ។
        </p>
      </div>
    </section>
  </main>
</template>
