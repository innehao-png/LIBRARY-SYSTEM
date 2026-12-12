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

const isActive = (path) => {
  if (!path) return false
  if (path === '/admin/dashboard' && (route.path === '/admin/dashboard' || route.path === '/admin')) {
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
      <RouterLink to="/admin/dashboard" class="flex items-center justify-center">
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
        <!-- Dashboard -->
        <li>
          <RouterLink
            to="/admin/dashboard"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-colors',
              isActive('/admin/dashboard')
                ? 'bg-[#1575d3] font-semibold text-white shadow-sm'
                : 'font-medium text-blue-100/90 hover:bg-white/10 hover:text-white',
            ]"
          >
            <i
              :class="[
                'fa-solid fa-house w-5 text-center text-[15px]',
                isActive('/admin/dashboard') ? 'text-white' : 'text-blue-200/90',
              ]"
            ></i>
            <span class="truncate">ផ្ទាំងគ្រប់គ្រង</span>
          </RouterLink>
        </li>

        <!-- Members Dropdown -->
        <li>
          <button
            type="button"
            class="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-blue-100/90 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            @click="toggleMenu('members')"
          >
            <span class="flex items-center gap-3 min-w-0">
              <i class="fa-solid fa-users w-5 text-center text-[15px] text-blue-200/90"></i>
              <span class="truncate">គ្រប់គ្រងសមាជិក</span>
            </span>
            <i
              :class="[
                'fa-solid fa-caret-down text-[11px] text-blue-200/75 transition-transform duration-200',
                openMenus.members ? 'rotate-180' : '',
              ]"
            ></i>
          </button>

          <ul
            v-if="openMenus.members"
            class="mt-1 ml-5 space-y-1 border-l border-white/15 pl-3"
          >
            <li>
              <RouterLink
                to="/admin/members"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  route.path === '/admin/members'
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-address-book w-4 shrink-0 text-center text-[13px]',
                    route.path === '/admin/members' ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">បញ្ជីសមាជិក</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/admin/members/create"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  isActive('/admin/members/create')
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-user-plus w-4 shrink-0 text-center text-[13px]',
                    isActive('/admin/members/create') ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">បន្ថែមសមាជិក</span>
              </RouterLink>
            </li>
          </ul>
        </li>

        <!-- Circulation -->
        <li>
          <RouterLink
            to="/admin/circulation"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-colors',
              isActive('/admin/circulation')
                ? 'bg-[#1575d3] font-semibold text-white shadow-sm'
                : 'font-medium text-blue-100/90 hover:bg-white/10 hover:text-white',
            ]"
          >
            <i
              :class="[
                'fa-solid fa-rotate w-5 text-center text-[15px]',
                isActive('/admin/circulation') ? 'text-white' : 'text-blue-200/90',
              ]"
            ></i>
            <span class="truncate">ខ្ចី / សងសៀវភៅ</span>
          </RouterLink>
        </li>

        <!-- Books Dropdown -->
        <li>
          <button
            type="button"
            class="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-blue-100/90 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            @click="toggleMenu('books')"
          >
            <span class="flex items-center gap-3 min-w-0">
              <i class="fa-solid fa-book w-5 text-center text-[15px] text-blue-200/90"></i>
              <span class="truncate">គ្រប់គ្រងសៀវភៅ</span>
            </span>
            <i
              :class="[
                'fa-solid fa-caret-down text-[11px] text-blue-200/75 transition-transform duration-200',
                openMenus.books ? 'rotate-180' : '',
              ]"
            ></i>
          </button>

          <ul
            v-if="openMenus.books"
            class="mt-1 ml-5 space-y-1 border-l border-white/15 pl-3"
          >
            <li>
              <RouterLink
                to="/admin/books"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  route.path === '/admin/books'
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-book-open w-4 shrink-0 text-center text-[13px]',
                    route.path === '/admin/books' ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">បញ្ជីសៀវភៅ</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/admin/books/create"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  isActive('/admin/books/create')
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-circle-plus w-4 shrink-0 text-center text-[13px]',
                    isActive('/admin/books/create') ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">បន្ថែមសៀវភៅ</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/admin/books/categories"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  isActive('/admin/books/categories')
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-tags w-4 shrink-0 text-center text-[13px]',
                    isActive('/admin/books/categories') ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">ប្រភេទសៀវភៅ</span>
              </RouterLink>
            </li>
          </ul>
        </li>

        <!-- Reports Dropdown -->
        <li>
          <button
            type="button"
            class="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-blue-100/90 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            @click="toggleMenu('reports')"
          >
            <span class="flex items-center gap-3 min-w-0">
              <i class="fa-solid fa-chart-line w-5 text-center text-[15px] text-blue-200/90"></i>
              <span class="truncate">របាយការណ៍</span>
            </span>
            <i
              :class="[
                'fa-solid fa-caret-down text-[11px] text-blue-200/75 transition-transform duration-200',
                openMenus.reports ? 'rotate-180' : '',
              ]"
            ></i>
          </button>

          <ul
            v-if="openMenus.reports"
            class="mt-1 ml-5 space-y-1 border-l border-white/15 pl-3"
          >
            <li>
              <RouterLink
                to="/admin/reports/circulation"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  isActive('/admin/reports/circulation')
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-chart-line w-4 shrink-0 text-center text-[13px]',
                    isActive('/admin/reports/circulation') ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">របាយការណ៍ខ្ចី / សង</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/admin/reports/overdue"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  isActive('/admin/reports/overdue')
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-chart-line w-4 shrink-0 text-center text-[13px]',
                    isActive('/admin/reports/overdue') ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">សៀវភៅផុតកំណត់</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/admin/reports/attendance"
                :class="[
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors',
                  isActive('/admin/reports/attendance')
                    ? 'bg-[#1575d3] font-semibold text-white'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white',
                ]"
              >
                <i
                  :class="[
                    'fa-solid fa-door-open w-4 shrink-0 text-center text-[13px]',
                    isActive('/admin/reports/attendance') ? 'text-white' : 'text-blue-200/80',
                  ]"
                ></i>
                <span class="truncate">ស្ថិតិចេញ/ចូល បណ្ណាល័យ</span>
              </RouterLink>
            </li>
          </ul>
        </li>
      </ul>

      <!-- Divider -->
      <div class="my-4 border-t border-white/12"></div>

      <!-- Secondary Menu -->
      <ul class="space-y-1.5">
        <li>
          <RouterLink
            to="/admin/profile"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-colors',
              isActive('/admin/profile')
                ? 'bg-[#1575d3] font-semibold text-white shadow-sm'
                : 'font-medium text-blue-100/90 hover:bg-white/10 hover:text-white',
            ]"
          >
            <i
              :class="[
                'fa-regular fa-user w-5 text-center text-[15px]',
                isActive('/admin/profile') ? 'text-white' : 'text-blue-200/90',
              ]"
            ></i>
            <span class="truncate">ប្រវត្តិរូបរបស់ខ្ញុំ</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink
            to="/public"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-colors',
              isActive('/public')
                ? 'bg-[#1575d3] font-semibold text-white shadow-sm'
                : 'font-medium text-blue-100/90 hover:bg-white/10 hover:text-white',
            ]"
          >
            <i
              :class="[
                'fa-solid fa-globe w-5 text-center text-[15px]',
                isActive('/public') ? 'text-white' : 'text-blue-200/90',
              ]"
            ></i>
            <span class="truncate">មើលគេហទំព័រសាធារណៈ</span>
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
