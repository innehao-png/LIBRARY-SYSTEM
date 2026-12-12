<script setup>
import { computed, ref } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const staffName = computed(() => userStore.name || 'Leav Rachna')

const overviewStats = ref([
  {
    key: 'titles',
    label: 'ចំនួនចំណងជើងសរុប',
    value: '8,817',
    icon: 'fa-solid fa-book',
    iconBg: 'bg-[#ebf2ff]',
    iconColor: 'text-[#2563eb]',
  },
  {
    key: 'copies',
    label: 'ច្បាប់សរុប',
    value: '16,686',
    icon: 'fa-solid fa-copy',
    iconBg: 'bg-[#f3ecff]',
    iconColor: 'text-[#7c3aed]',
  },
  {
    key: 'available',
    label: 'ច្បាប់ដែលអាចខ្ចីបាន',
    value: '16,555',
    icon: 'fa-regular fa-circle-check',
    iconBg: 'bg-[#e9f9ef]',
    iconColor: 'text-[#16a34a]',
  },
  {
    key: 'borrowed',
    label: 'កំពុងខ្ចី',
    value: '75',
    icon: 'fa-regular fa-clock',
    iconBg: 'bg-[#fef4e4]',
    iconColor: 'text-[#d97706]',
  },
])

const quickTasks = ref([
  {
    key: 'circulation',
    label: 'ការខ្ចី និងសងសៀវភៅ',
    icon: 'fa-solid fa-book-bookmark',
    to: '/admin/circulation',
  },
  {
    key: 'members',
    label: 'គ្រប់គ្រងសមាជិក',
    icon: 'fa-solid fa-users',
    to: '/admin/members',
  },
  {
    key: 'books',
    label: 'បញ្ជីសៀវភៅ',
    icon: 'fa-solid fa-book',
    to: '/admin/books',
  },
  {
    key: 'active-loans',
    label: 'សៀវភៅកំពុងខ្ចី',
    icon: 'fa-regular fa-clock',
    to: '/admin/circulation/active',
  },
  {
    key: 'reports',
    label: 'របាយការណ៍បណ្ណាល័យ',
    icon: 'fa-solid fa-chart-line',
    to: '/admin/reports/attendance',
  },
  {
    key: 'settings',
    label: 'ការកំណត់បណ្ណាល័យ',
    icon: 'fa-solid fa-gear',
    to: '/admin/settings',
  },
])

const mostBorrowedBooks = ref([
  {
    title: 'Introduction to Algorithms',
    category: 'Computer Science',
    borrowedCount: 42,
  },
  {
    title: 'Engineering Mechanics: Statics',
    category: 'Civil Engineering',
    borrowedCount: 35,
  },
  {
    title: 'Principles of Electrical Engineering',
    category: 'Electrical Engineering',
    borrowedCount: 28,
  },
])
</script>

<template>
  <div class="mx-auto max-w-[1400px] space-y-6">
    <!-- Hero Welcome Banner -->
    <section
      class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0e3f91] via-[#0e4ca8] to-[#0a4396] px-6 py-6 sm:px-8 sm:py-7 text-white shadow-sm"
    >
      <!-- Decorative Concentric Rings -->
      <div
        class="pointer-events-none absolute -top-20 right-16 h-64 w-64 rounded-full border-[26px] border-white/[0.06]"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -bottom-24 -right-10 h-56 w-56 rounded-full border-[22px] border-white/[0.04]"
        aria-hidden="true"
      ></div>

      <div class="relative flex items-center justify-between gap-4">
        <div>
          <p class="text-[11px] font-bold uppercase tracking-[0.09em] text-blue-200/90">
            NPIC LIBRARY &bull; STAFF DASHBOARD
          </p>
          <h2 class="mt-2 text-2xl sm:text-[28px] font-bold tracking-tight text-white">
            Welcome back, {{ staffName }}
          </h2>
          <p class="mt-2 text-xs sm:text-[13px] text-blue-100/90">
            Your library at a glance. Choose a task below to get started.
          </p>
        </div>

        <div
          class="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/15 backdrop-blur-xs"
        >
          <i class="fa-solid fa-book text-[22px] text-white"></i>
        </div>
      </div>
    </section>

    <!-- Library Overview Stats -->
    <section>
      <div>
        <h3 class="text-[15px] font-bold text-slate-900">Library overview</h3>
        <p class="mt-0.5 text-xs text-slate-500">Current collection and circulation totals</p>
      </div>

      <div class="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div
          v-for="stat in overviewStats"
          :key="stat.key"
          class="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-md"
        >
          <div
            :class="[
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
              stat.iconBg,
              stat.iconColor,
            ]"
          >
            <i :class="[stat.icon, 'text-[18px]']"></i>
          </div>

          <div class="min-w-0">
            <p class="truncate text-[11.5px] font-medium text-slate-500">
              {{ stat.label }}
            </p>
            <p class="mt-0.5 text-[24px] font-extrabold leading-tight tracking-tight text-slate-900">
              {{ stat.value }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Frequent Tasks -->
    <section>
      <div>
        <h3 class="text-[15px] font-bold text-slate-900">ការងារប្រើប្រាស់ញឹកញាប់</h3>
        <p class="mt-0.5 text-xs text-slate-500">ជ្រើសរើសការងារដែលអ្នកចង់ធ្វើ</p>
      </div>

      <div class="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        <RouterLink
          v-for="task in quickTasks"
          :key="task.key"
          :to="task.to"
          class="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-blue-300 hover:shadow-md"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef3ff] text-[#1d5bd6] transition-colors group-hover:bg-[#1d5bd6] group-hover:text-white"
            >
              <i :class="[task.icon, 'text-[15px]']"></i>
            </div>
            <span class="text-[13px] font-semibold leading-snug text-slate-800">
              {{ task.label }}
            </span>
          </div>

          <i
            class="fa-solid fa-arrow-right shrink-0 text-[11px] text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1d5bd6]"
          ></i>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
