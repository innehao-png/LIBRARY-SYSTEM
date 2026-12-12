<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import libraryLogo from '@/assets/images/library-Logo-white-background.webp'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['close'])

const route = useRoute()

const openMenus = ref({
  members: false,
  books: false,
  reports: false,
})

const toggleMenu = (key) => {
  openMenus.value[key] = !openMenus.value[key]
}

const primaryItems = [
  {
    key: 'dashboard',
    label: 'ផ្ទាំងគ្រប់គ្រង',
    icon: 'fa-solid fa-house',
    to: '/dashboard',
  },
  {
    key: 'members',
    label: 'គ្រប់គ្រងសមាជិក',
    icon: 'fa-solid fa-users',
    children: [
      { label: 'បញ្ជីសមាជិក', icon: 'fa-solid fa-address-book', to: '/members' },
      { label: 'បន្ថែមសមាជិក', icon: 'fa-solid fa-user-plus', to: '/members/create' },
    ],
  },
  {
    key: 'circulation',
    label: 'ខ្ចី / សងសៀវភៅ',
    icon: 'fa-solid fa-rotate',
    to: '/circulation',
  },
  {
    key: 'books',
    label: 'គ្រប់គ្រងសៀវភៅ',
    icon: 'fa-solid fa-book',
    children: [
      { label: 'បញ្ជីសៀវភៅ', icon: 'fa-solid fa-book-open', to: '/books' },
      { label: 'បន្ថែមសៀវភៅ', icon: 'fa-solid fa-circle-plus', to: '/books/create' },
      { label: 'ប្រភេទសៀវភៅ', icon: 'fa-solid fa-tags', to: '/books/categories' },
    ],
  },
  {
    key: 'reports',
    label: 'របាយការណ៍',
    icon: 'fa-solid fa-chart-line',
    children: [
      { label: 'របាយការណ៍ខ្ចី / សង', icon: 'fa-solid fa-chart-line', to: '/reports/circulation' },
      { label: 'សៀវភៅផុតកំណត់', icon: 'fa-solid fa-chart-line', to: '/reports/overdue' },
      { label: 'ស្ថិតិចេញ/ចូល បណ្ណាល័យ', icon: 'fa-solid fa-door-open', to: '/reports/attendance' },
    ],
  },
]

const secondaryItems = [
  {
    key: 'profile',
    label: 'ប្រវត្តិរូបរបស់ខ្ញុំ',
    icon: 'fa-regular fa-user',
    to: '/profile',
  },
  {
    key: 'public-site',
    label: 'មើលគេហទំព័រសាធារណៈ',
    icon: 'fa-solid fa-globe',
    to: '/public',
  },
]

const isActive = (path) => {
  if (!path) return false
  if (path === '/dashboard' && (route.path === '/dashboard' || route.path === '/admin')) {
    return true
  }
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<template>
  <!-- Mobile Backdrop -->
  <div
    v-if="props.isOpen"
    class="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
    @click="emit('close')"
  ></div>

  <aside
    :class="[
      'fixed inset-y-0 left-0 z-40 flex flex-col bg-[#16366d] text-white transition-all duration-200 ease-in-out select-none lg:static lg:z-auto',
      props.isOpen
        ? 'w-[244px] translate-x-0'
        : 'w-[244px] -translate-x-full lg:w-0 lg:overflow-hidden lg:translate-x-0',
    ]"
  >
    <!-- Brand / Logo -->
    <div
      class="flex h-[68px] shrink-0 items-center justify-center border-b border-white/10 px-4"
    >
      <RouterLink to="/dashboard" class="flex items-center justify-center">
        <img
          :src="libraryLogo"
          alt="វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា បណ្ណាល័យ"
          class="h-11 w-auto object-contain drop-shadow-[0_0_2px_rgba(255,255,255,0.45)]"
        />
      </RouterLink>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto px-3 py-4">
      <!-- Primary Menu -->
      <ul class="space-y-1.5">
        <li v-for="item in primaryItems" :key="item.key">
          <!-- Dropdown Menu Item -->
          <template v-if="item.children">
            <button
              type="button"
              class="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-blue-100/90 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              @click="toggleMenu(item.key)"
            >
              <span class="flex items-center gap-3 min-w-0">
                <i :class="[item.icon, 'w-5 text-center text-[15px] text-blue-200/90']"></i>
                <span class="truncate">{{ item.label }}</span>
              </span>
              <i
                :class="[
                  'fa-solid fa-caret-down text-[11px] text-blue-200/75 transition-transform duration-200',
                  openMenus[item.key] ? 'rotate-180' : '',
                ]"
              ></i>
            </button>

            <ul
              v-if="openMenus[item.key]"
              class="mt-1 ml-5 space-y-1 border-l border-white/15 pl-3"
            >
              <li v-for="child in item.children" :key="child.to">
                <RouterLink
                  :to="child.to"
                  :class="[
                    'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                    isActive(child.to)
                      ? 'bg-[#1575d3] font-semibold text-white'
                      : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                  ]"
                >
                  <i
                    v-if="child.icon"
                    :class="[
                      child.icon,
                      'w-4 shrink-0 text-center text-[13px]',
                      isActive(child.to) ? 'text-white' : 'text-blue-200/80',
                    ]"
                  ></i>
                  <span class="truncate">{{ child.label }}</span>
                </RouterLink>
              </li>
            </ul>
          </template>

          <!-- Direct Link Item -->
          <RouterLink
            v-else
            :to="item.to"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-colors',
              isActive(item.to)
                ? 'bg-[#1575d3] font-semibold text-white shadow-sm'
                : 'font-medium text-blue-100/90 hover:bg-white/10 hover:text-white',
            ]"
          >
            <i
              :class="[
                item.icon,
                'w-5 text-center text-[15px]',
                isActive(item.to) ? 'text-white' : 'text-blue-200/90',
              ]"
            ></i>
            <span class="truncate">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>

      <!-- Divider -->
      <div class="my-4 border-t border-white/12"></div>

      <!-- Secondary Menu -->
      <ul class="space-y-1.5">
        <li v-for="item in secondaryItems" :key="item.key">
          <RouterLink
            :to="item.to"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-colors',
              isActive(item.to)
                ? 'bg-[#1575d3] font-semibold text-white shadow-sm'
                : 'font-medium text-blue-100/90 hover:bg-white/10 hover:text-white',
            ]"
          >
            <i
              :class="[
                item.icon,
                'w-5 text-center text-[15px]',
                isActive(item.to) ? 'text-white' : 'text-blue-200/90',
              ]"
            ></i>
            <span class="truncate">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>

      <!-- Divider -->
      <div class="my-4 border-t border-white/12"></div>

      <!-- Logout -->
      <ul>
        <li>
          <RouterLink
            to="/signout"
            class="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-blue-100/90 transition-colors hover:bg-white/10 hover:text-white"
          >
            <i class="fa-solid fa-right-from-bracket w-5 text-center text-[15px] text-blue-200/90"></i>
            <span class="truncate">ចាកចេញ</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>
