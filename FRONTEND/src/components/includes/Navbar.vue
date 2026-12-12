<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import khmerFlag from '@/assets/images/khmer.png'
import ukFlag from '@/assets/images/united-kingdom.png'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  pendingBooksCount: {
    type: Number,
    default: 0,
  },
  userName: {
    type: String,
    default: '',
  },
  userRole: {
    type: String,
    default: '',
  },
  userAvatar: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['toggle-sidebar', 'change-language', 'toggle-theme', 'open-pending-books', 'open-notifications'])

const route = useRoute()
const userStore = useUserStore()
const pageTitle = computed(() => props.title || route.meta?.title || 'ផ្ទាំងគ្រប់គ្រង Admin')
const displayName = computed(() => props.userName || userStore.name || 'Leav Rachna')
const displayRole = computed(() => props.userRole || userStore.role || 'បណ្ណារក្ស')
const displayAvatar = computed(
  () => props.userAvatar || userStore.profile_thumbnail || userStore.profile_image || ''
)

const fontScale = ref(100)
const isDark = ref(false)
const currentLang = ref('km')

const decreaseFont = () => {
  if (fontScale.value > 80) {
    fontScale.value -= 10
    document.documentElement.style.fontSize = `${fontScale.value}%`
  }
}

const increaseFont = () => {
  if (fontScale.value < 130) {
    fontScale.value += 10
    document.documentElement.style.fontSize = `${fontScale.value}%`
  }
}

const toggleDark = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  emit('toggle-theme', isDark.value)
}

const setLanguage = (lang) => {
  currentLang.value = lang
  emit('change-language', lang)
}
</script>

<template>
  <header
    class="sticky top-0 z-20 flex h-[68px] w-full shrink-0 items-center justify-between gap-3 border-b border-slate-200/90 bg-white px-4 lg:px-5"
  >
    <!-- Left: Menu Button & Page Title -->
    <div class="flex items-center gap-3 min-w-0">
      <button
        type="button"
        class="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
        @click="emit('toggle-sidebar')"
      >
        <i class="fa-solid fa-bars text-[14px] text-slate-600"></i>
        <span>Menu</span>
      </button>

      <h1 class="truncate text-[16px] sm:text-[17px] font-bold text-slate-900">
        {{ pageTitle }}
      </h1>
    </div>

    <!-- Right: Controls, Language, Quick Pills, User Profile -->
    <div class="flex items-center gap-2.5 shrink-0">
      <!-- Font Size Controls (A- 100% A+) -->
      <div class="hidden xl:flex items-center gap-1.5">
        <button
          type="button"
          title="បន្ថយទំហំអក្សរ"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          :disabled="fontScale <= 80"
          @click="decreaseFont"
        >
          A-
        </button>
        <span class="min-w-[42px] text-center text-xs font-semibold text-slate-700 select-none">
          {{ fontScale }}%
        </span>
        <button
          type="button"
          title="បង្កើនទំហំអក្សរ"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          :disabled="fontScale >= 130"
          @click="increaseFont"
        >
          A+
        </button>
      </div>

      <!-- Dark Mode Toggle -->
      <button
        type="button"
        class="hidden md:inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
        @click="toggleDark"
      >
        <i
          :class="[
            isDark ? 'fa-solid fa-sun text-amber-500' : 'fa-solid fa-moon text-amber-400',
            'text-[13px]',
          ]"
        ></i>
        <span>{{ isDark ? 'Light' : 'Dark' }}</span>
      </button>

      <!-- Language Switcher (EN / ខ្មែរ) -->
      <div
        class="hidden sm:inline-flex h-9 items-center rounded-lg border border-slate-200 bg-slate-100/80 p-0.5"
      >
        <button
          type="button"
          :class="[
            'inline-flex h-full items-center gap-1.5 rounded-md px-2.5 text-xs transition-all cursor-pointer',
            currentLang === 'en'
              ? 'bg-white font-semibold text-[#1d5bd6] shadow-xs'
              : 'font-medium text-slate-600 hover:text-slate-800',
          ]"
          @click="setLanguage('en')"
        >
          <img
            :src="ukFlag"
            alt="English"
            class="h-3.5 w-5 shrink-0 rounded-[2px] object-cover"
          />
          <span>EN</span>
        </button>

        <button
          type="button"
          :class="[
            'inline-flex h-full items-center gap-1.5 rounded-md px-2.5 text-xs transition-all cursor-pointer',
            currentLang === 'km'
              ? 'bg-white font-semibold text-[#1d5bd6] shadow-xs'
              : 'font-medium text-slate-600 hover:text-slate-800',
          ]"
          @click="setLanguage('km')"
        >
          <img
            :src="khmerFlag"
            alt="ខ្មែរ"
            class="h-3.5 w-5 shrink-0 rounded-[2px] object-cover"
          />
          <span>ខ្មែរ</span>
        </button>
      </div>

      <span class="hidden lg:block h-5 w-px bg-slate-200" aria-hidden="true"></span>

      <!-- Pending Books to Borrow -->
      <button
        type="button"
        class="hidden lg:inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
        @click="emit('open-pending-books')"
      >
        <i class="fa-solid fa-book text-[13px] text-emerald-600"></i>
        <span>សៀវភៅរង់ចាំដាក់ខ្ចី</span>
        <span
          class="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#155eef] px-1.5 text-[11px] font-bold text-white"
        >
          {{ props.pendingBooksCount }}
        </span>
      </button>

      <!-- Notifications -->
      <button
        type="button"
        class="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
        @click="emit('open-notifications')"
      >
        <i class="fa-solid fa-bell text-[13px] text-amber-400"></i>
        <span class="hidden sm:inline">ការជូនដំណឹង</span>
      </button>

      <!-- Staff Profile -->
      <div class="ml-1 flex items-center gap-2.5 pl-1">
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100"
        >
          <img
            v-if="displayAvatar"
            :src="displayAvatar"
            :alt="displayName"
            class="h-full w-full object-cover"
          />
          <i v-else class="fa-solid fa-user text-[14px] text-slate-500"></i>
        </div>

        <div class="hidden sm:flex flex-col leading-tight">
          <span class="text-[12.5px] font-bold text-slate-900">{{ displayName }}</span>
          <span class="mt-0.5 text-[11px] text-slate-500">{{ displayRole }}</span>
        </div>
      </div>
    </div>
  </header>
</template>
