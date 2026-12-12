<script setup>
import { computed, ref } from 'vue'

// Summary stats (fixed demo numbers matching the screenshot)
const summaryCards = [
  {
    key: 'all',
    label: 'សមាជិកសរុប',
    value: '6,875',
    femaleText: 'ស្រី 996 • 14.5%',
    icon: 'fa-solid fa-users',
    iconBg: 'bg-rose-50 text-rose-500',
    statusFilter: 'all',
  },
  {
    key: 'active',
    label: 'សមាជិកសកម្ម',
    value: '6,870',
    femaleText: 'ស្រី 996 • 14.5%',
    icon: 'fa-solid fa-square-check',
    iconBg: 'bg-emerald-50 text-emerald-600',
    statusFilter: 'active',
  },
  {
    key: 'pending',
    label: 'រង់ចាំអនុម័ត',
    value: '0',
    femaleText: 'ស្រី 0 • —',
    icon: 'fa-solid fa-hourglass-half',
    iconBg: 'bg-amber-50 text-amber-600',
    statusFilter: 'pending',
  },
  {
    key: 'new_this_month',
    label: 'ថ្មីខែនេះ',
    value: '1',
    femaleText: 'ស្រី 0 • 0.0%',
    icon: 'fa-solid fa-plus',
    iconBg: 'bg-indigo-50 text-indigo-600',
    statusFilter: 'new_this_month',
  },
  {
    key: 'inactive',
    label: 'សមាជិកអសកម្ម',
    value: '5',
    femaleText: 'ស្រី 0 • 0.0%',
    icon: 'fa-solid fa-star',
    iconBg: 'bg-yellow-50 text-amber-500',
    statusFilter: 'inactive',
  },
]

// Fixed member rows
const members = ref([
  {
    id: 1,
    code: '#NPIC-26705',
    name: 'គឹម សុខវិសាល',
    initial: 'គ',
    gender: 'ប្រុស',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'មេកានិកទូទៅ',
    phone: '0964171732',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: true,
    joinedAt: '11 Dec 2026',
    borrowedBooks: 2,
  },
  {
    id: 2,
    code: '#NPIC-98989',
    name: 'ចាន់តារា',
    initial: 'ច',
    gender: 'ប្រុស',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
    phone: '0122233444',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: false,
    joinedAt: '24 Nov 2026',
    borrowedBooks: 1,
  },
  {
    id: 3,
    code: '#NPIC-26708',
    name: 'លី ស្រីនាង',
    initial: 'ល',
    gender: 'ស្រី',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
    phone: '089554321',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: false,
    joinedAt: '18 Nov 2026',
    borrowedBooks: 3,
  },
  {
    id: 4,
    code: '#NPIC-26712',
    name: 'ផន សុវណ្ណ',
    initial: 'ផ',
    gender: 'ប្រុស',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'អគ្គិសនី',
    phone: '0978823410',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: false,
    joinedAt: '12 Nov 2026',
    borrowedBooks: 0,
  },
  {
    id: 5,
    code: '#NPIC-26719',
    name: 'ហេង ម៉ាលី',
    initial: 'ហ',
    gender: 'ស្រី',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'អគ្គិសនី',
    phone: '015773219',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: false,
    joinedAt: '05 Nov 2026',
    borrowedBooks: 1,
  },
  {
    id: 6,
    code: '#NPIC-26725',
    name: 'ញ៉ែម បញ្ញា',
    initial: 'ញ',
    gender: 'ប្រុស',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'វិស្វកម្មសំណង់ស៊ីវិល',
    phone: '070665123',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: false,
    joinedAt: '29 Oct 2026',
    borrowedBooks: 0,
  },
  {
    id: 7,
    code: '#NPIC-STF-012',
    name: 'ស៊ុន វុទ្ធី',
    initial: 'ស',
    gender: 'ប្រុស',
    role: 'បុគ្គលិក/សាស្ត្រាចារ្យ',
    roleType: 'staff',
    faculty: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា',
    phone: '012998877',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: false,
    joinedAt: '14 Oct 2026',
    borrowedBooks: 4,
  },
  {
    id: 8,
    code: '#NPIC-26731',
    name: 'គឹម ស្រីពេជ្រ',
    initial: 'គ',
    gender: 'ស្រី',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'វិស្វកម្មសំណង់ស៊ីវិល',
    phone: '093445512',
    registrationStatus: 'approved',
    status: 'active',
    isNewThisMonth: false,
    joinedAt: '09 Oct 2026',
    borrowedBooks: 1,
  },
  {
    id: 9,
    code: '#NPIC-25104',
    name: 'ម៉ៅ ពិសិដ្ឋ',
    initial: 'ម',
    gender: 'ប្រុស',
    role: 'សិស្ស/និស្សិត',
    roleType: 'student',
    faculty: 'មេកានិកទូទៅ',
    phone: '0963311882',
    registrationStatus: 'approved',
    status: 'inactive',
    isNewThisMonth: false,
    joinedAt: '15 Sep 2025',
    borrowedBooks: 0,
  },
  {
    id: 10,
    code: '#NPIC-STF-019',
    name: 'ជា សុខុម',
    initial: 'ជ',
    gender: 'ប្រុស',
    role: 'បុគ្គលិក/សាស្ត្រាចារ្យ',
    roleType: 'staff',
    faculty: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
    phone: '011776655',
    registrationStatus: 'approved',
    status: 'inactive',
    isNewThisMonth: false,
    joinedAt: '02 Sep 2025',
    borrowedBooks: 0,
  },
])

const facultyOptions = [
  'មេកានិកទូទៅ',
  'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
  'អគ្គិសនី',
  'វិស្វកម្មសំណង់ស៊ីវិល',
  'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា',
]

// Active KPI card & filter form state
const activeCard = ref('all')

const draftFilters = ref({
  search: '',
  status: 'all',
  memberType: 'all',
  faculty: 'all',
})

const appliedFilters = ref({
  search: '',
  status: 'all',
  memberType: 'all',
  faculty: 'all',
})

const selectedIds = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const openActionMenuId = ref(null)
const selectedMemberModal = ref(null)

const applyFilters = () => {
  appliedFilters.value = { ...draftFilters.value }
  activeCard.value = draftFilters.value.status
  currentPage.value = 1
}

const resetFilters = () => {
  draftFilters.value = { search: '', status: 'all', memberType: 'all', faculty: 'all' }
  appliedFilters.value = { search: '', status: 'all', memberType: 'all', faculty: 'all' }
  activeCard.value = 'all'
  currentPage.value = 1
}

const selectSummaryCard = (card) => {
  activeCard.value = card.key
  draftFilters.value.status = card.statusFilter
  appliedFilters.value.status = card.statusFilter
  currentPage.value = 1
}

const filteredMembers = computed(() => {
  const q = appliedFilters.value.search.trim().toLowerCase()

  return members.value.filter((m) => {
    if (appliedFilters.value.status === 'active' && m.status !== 'active') return false
    if (appliedFilters.value.status === 'inactive' && m.status !== 'inactive') return false
    if (appliedFilters.value.status === 'pending' && m.registrationStatus !== 'pending') return false
    if (appliedFilters.value.status === 'new_this_month' && !m.isNewThisMonth) return false

    if (appliedFilters.value.memberType !== 'all' && m.roleType !== appliedFilters.value.memberType) {
      return false
    }

    if (appliedFilters.value.faculty !== 'all' && m.faculty !== appliedFilters.value.faculty) {
      return false
    }

    if (q) {
      const hay = `${m.name} ${m.code} ${m.phone} ${m.faculty}`.toLowerCase()
      if (!hay.includes(q)) return false
    }

    return true
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredMembers.value.length / pageSize.value)))

const paginatedMembers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredMembers.value.slice(start, start + pageSize.value)
})

const isAllSelected = computed(
  () =>
    paginatedMembers.value.length > 0 &&
    paginatedMembers.value.every((m) => selectedIds.value.includes(m.id))
)

const toggleSelectAll = (checked) => {
  if (checked) {
    selectedIds.value = paginatedMembers.value.map((m) => m.id)
  } else {
    selectedIds.value = []
  }
}

const toggleSelectOne = (id) => {
  if (selectedIds.value.includes(id)) {
    selectedIds.value = selectedIds.value.filter((item) => item !== id)
  } else {
    selectedIds.value.push(id)
  }
}

const toggleRowMenu = (id) => {
  openActionMenuId.value = openActionMenuId.value === id ? null : id
}

const openMemberModal = (member, mode = '360') => {
  openActionMenuId.value = null
  selectedMemberModal.value = { member, mode }
}

const closeMemberModal = () => {
  selectedMemberModal.value = null
}

const headerBadgeCount = computed(() => {
  const hasFilter =
    appliedFilters.value.search.trim() !== '' ||
    appliedFilters.value.status !== 'all' ||
    appliedFilters.value.memberType !== 'all' ||
    appliedFilters.value.faculty !== 'all'

  return hasFilter ? `${filteredMembers.value.length} នាក់` : '6,875 នាក់'
})
</script>

<template>
  <div class="mx-auto max-w-[1400px] space-y-5">
    <!-- Top Indigo/Blue Gradient Header Banner -->
    <section
      class="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[#222f8a] via-[#2b3ba8] to-[#3f4cc2] px-6 py-5 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex items-center gap-3.5">
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/15"
        >
          <i class="fa-solid fa-users text-lg text-white"></i>
        </div>
        <div>
          <h2 class="text-xl font-bold tracking-tight">សមាជិក</h2>
          <p class="mt-0.5 text-xs text-blue-100/85">
            គ្រប់គ្រង និងមើលសមាជិកបណ្ណាល័យទាំងអស់
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          class="inline-flex h-9 items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-slate-800 shadow-xs transition hover:bg-slate-50 cursor-pointer"
        >
          <i class="fa-solid fa-graduation-cap text-[#2b3ba8]"></i>
          <span>នាំចូលគ្រូកាន់ក្រុម</span>
        </button>

        <RouterLink
          to="/admin/members/create"
          class="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-bold text-slate-800 shadow-xs transition hover:bg-slate-50"
        >
          <i class="fa-solid fa-plus text-[11px] text-[#2b3ba8]"></i>
          <span>បន្ថែមសមាជិក</span>
        </RouterLink>
      </div>
    </section>

    <!-- 5 Interactive Summary KPI Cards -->
    <section class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
      <button
        v-for="card in summaryCards"
        :key="card.key"
        type="button"
        :class="[
          'flex flex-col items-start rounded-2xl border bg-white p-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:shadow-md cursor-pointer',
          activeCard === card.key
            ? 'border-[#4f46e5] ring-2 ring-[#4f46e5]/15'
            : 'border-slate-200/80 hover:border-slate-300',
        ]"
        @click="selectSummaryCard(card)"
      >
        <div
          :class="[
            'flex h-9 w-9 items-center justify-center rounded-xl text-sm',
            card.iconBg,
          ]"
        >
          <i :class="card.icon"></i>
        </div>

        <p class="mt-3 text-xs font-medium text-slate-500">{{ card.label }}</p>
        <p class="mt-1 text-[23px] font-extrabold leading-tight tracking-tight text-slate-900">
          {{ card.value }}
        </p>

        <span
          class="mt-3 inline-flex items-center gap-1 rounded-full bg-[#f3e8ff] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#7e22ce]"
        >
          <i class="fa-solid fa-venus text-[9px]"></i>
          <span>{{ card.femaleText }}</span>
        </span>
      </button>
    </section>

    <!-- Filter Card -->
    <section
      class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <form @submit.prevent="applyFilters">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <!-- Search -->
          <div>
            <label for="member-search" class="mb-1.5 block text-xs font-bold text-slate-700">
              ស្វែងរក
            </label>
            <input
              id="member-search"
              v-model="draftFilters.search"
              type="text"
              placeholder="ឈ្មោះ លេខកូដ ទូរស័ព្ទ..."
              class="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none"
            />
          </div>

          <!-- Status -->
          <div>
            <label for="member-status" class="mb-1.5 block text-xs font-bold text-slate-700">
              ស្ថានភាព
            </label>
            <select
              id="member-status"
              v-model="draftFilters.status"
              class="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none cursor-pointer"
            >
              <option value="all">គ្រប់ស្ថានភាព</option>
              <option value="active">សកម្ម</option>
              <option value="pending">រង់ចាំអនុម័ត</option>
              <option value="new_this_month">ថ្មីខែនេះ</option>
              <option value="inactive">អសកម្ម</option>
            </select>
          </div>

          <!-- Member Type -->
          <div>
            <label for="member-type" class="mb-1.5 block text-xs font-bold text-slate-700">
              ប្រភេទសមាជិក
            </label>
            <select
              id="member-type"
              v-model="draftFilters.memberType"
              class="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none cursor-pointer"
            >
              <option value="all">ទាំងអស់</option>
              <option value="student">សិស្ស/និស្សិត</option>
              <option value="staff">បុគ្គលិក/សាស្ត្រាចារ្យ</option>
            </select>
          </div>

          <!-- Faculty / Department -->
          <div>
            <label for="member-faculty" class="mb-1.5 block text-xs font-bold text-slate-700">
              មហាវិទ្យាល័យ / នាយកដ្ឋាន
            </label>
            <select
              id="member-faculty"
              v-model="draftFilters.faculty"
              class="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none cursor-pointer"
            >
              <option value="all">ទាំងអស់</option>
              <option v-for="fac in facultyOptions" :key="fac" :value="fac">
                {{ fac }}
              </option>
            </select>
          </div>
        </div>

        <!-- Filter Buttons -->
        <div class="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="submit"
            class="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#0057d9] px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0046b3] cursor-pointer"
          >
            <i class="fa-solid fa-magnifying-glass text-[11px]"></i>
            <span>ត្រង</span>
          </button>

          <button
            type="button"
            class="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
            @click="resetFilters"
          >
            <span>កំណត់ឡើងវិញ</span>
          </button>
        </div>
      </form>
    </section>

    <!-- Member List Table Card -->
    <section
      class="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <!-- Table Header -->
      <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div class="flex items-center gap-3">
          <h3 class="text-[15px] font-bold text-slate-900">បញ្ជីសមាជិក</h3>
          <span
            v-if="selectedIds.length > 0"
            class="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700"
          >
            បានជ្រើសរើស {{ selectedIds.length }} នាក់
          </span>
        </div>

        <span
          class="rounded-full bg-[#e8f0fe] px-3 py-1 text-xs font-bold text-[#1d5bd6]"
        >
          {{ headerBadgeCount }}
        </span>
      </div>

      <!-- Responsive Table -->
      <div class="overflow-x-auto">
        <table class="w-full min-w-[960px] border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-bold text-slate-600">
              <th class="w-10 py-3 pl-5 pr-2">
                <input
                  type="checkbox"
                  :checked="isAllSelected"
                  class="h-4 w-4 rounded border-slate-300 text-[#0057d9] focus:ring-[#0057d9] cursor-pointer"
                  @change="toggleSelectAll($event.target.checked)"
                />
              </th>
              <th class="w-10 py-3 px-2">#</th>
              <th class="py-3 px-3">សមាជិក</th>
              <th class="py-3 px-3">តួនាទី</th>
              <th class="py-3 px-3">មហាវិទ្យាល័យ/នាយកដ្ឋាន</th>
              <th class="py-3 px-3">ទូរស័ព្ទ</th>
              <th class="py-3 px-3">ការចុះឈ្មោះ</th>
              <th class="py-3 px-3">ស្ថានភាព</th>
              <th class="py-3 pl-3 pr-5 text-right">សកម្មភាព</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100 text-slate-700">
            <tr v-if="paginatedMembers.length === 0">
              <td colspan="9" class="px-5 py-10 text-center text-slate-400">
                <div class="flex flex-col items-center gap-2">
                  <i class="fa-solid fa-users-slash text-2xl text-slate-300"></i>
                  <span class="text-xs font-medium">មិនមានសមាជិកត្រូវតាមលក្ខខណ្ឌស្វែងរកទេ។</span>
                </div>
              </td>
            </tr>

            <tr
              v-for="(member, index) in paginatedMembers"
              :key="member.id"
              class="transition-colors hover:bg-[#eef4ff]/40"
            >
              <!-- Checkbox -->
              <td class="py-3.5 pl-5 pr-2">
                <input
                  type="checkbox"
                  :checked="selectedIds.includes(member.id)"
                  class="h-4 w-4 rounded border-slate-300 text-[#0057d9] focus:ring-[#0057d9] cursor-pointer"
                  @change="toggleSelectOne(member.id)"
                />
              </td>

              <!-- Row Number -->
              <td class="py-3.5 px-2 font-semibold text-slate-500">
                {{ (currentPage - 1) * pageSize + index + 1 }}
              </td>

              <!-- Member Avatar + Name + Code -->
              <td class="py-3.5 px-3">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b56b8] text-xs font-bold text-white shadow-2xs"
                  >
                    {{ member.initial }}
                  </div>
                  <div class="min-w-0">
                    <p class="truncate text-[13px] font-bold text-slate-900">{{ member.name }}</p>
                    <p class="text-[11px] font-medium text-slate-400">{{ member.code }}</p>
                  </div>
                </div>
              </td>

              <!-- Role Badge -->
              <td class="py-3.5 px-3 whitespace-nowrap">
                <span
                  :class="[
                    'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                    member.roleType === 'student'
                      ? 'bg-[#e8f0fe] text-[#1d5bd6]'
                      : 'bg-purple-50 text-purple-700',
                  ]"
                >
                  <span
                    :class="[
                      'h-1.5 w-1.5 rounded-full',
                      member.roleType === 'student' ? 'bg-[#1d5bd6]' : 'bg-purple-600',
                    ]"
                  ></span>
                  <span>{{ member.role }}</span>
                </span>
              </td>

              <!-- Faculty / Department -->
              <td class="py-3.5 px-3 font-medium text-slate-700">
                {{ member.faculty }}
              </td>

              <!-- Phone -->
              <td class="py-3.5 px-3 font-medium text-slate-700 whitespace-nowrap">
                {{ member.phone }}
              </td>

              <!-- Registration Status -->
              <td class="py-3.5 px-3 whitespace-nowrap">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold',
                    member.registrationStatus === 'approved'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700',
                  ]"
                >
                  {{ member.registrationStatus === 'approved' ? 'បានអនុម័ត' : 'រង់ចាំអនុម័ត' }}
                </span>
              </td>

              <!-- Active Status -->
              <td class="py-3.5 px-3 whitespace-nowrap">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold',
                    member.status === 'active'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-slate-600',
                  ]"
                >
                  {{ member.status === 'active' ? 'សកម្ម' : 'អសកម្ម' }}
                </span>
              </td>

              <!-- Action Buttons -->
              <td class="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                <div class="relative inline-flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    class="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-[#1d5bd6] cursor-pointer"
                    @click="openMemberModal(member, '360')"
                  >
                    360&deg;
                  </button>

                  <button
                    type="button"
                    class="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-[#1d5bd6] cursor-pointer"
                    @click="openMemberModal(member, 'edit')"
                  >
                    កែប្រែ
                  </button>

                  <button
                    type="button"
                    class="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-[#1d5bd6] cursor-pointer"
                    @click="openMemberModal(member, 'docs')"
                  >
                    ពិនិត្យឯកសារ
                  </button>

                  <button
                    type="button"
                    title="More actions"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-800 cursor-pointer"
                    @click="toggleRowMenu(member.id)"
                  >
                    <i class="fa-solid fa-ellipsis-vertical text-xs"></i>
                  </button>

                  <!-- Row Dropdown Menu -->
                  <div
                    v-if="openActionMenuId === member.id"
                    class="absolute top-9 right-0 z-20 w-44 rounded-xl border border-slate-200 bg-white py-1.5 text-left shadow-lg"
                  >
                    <button
                      type="button"
                      class="flex w-full items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      @click="openMemberModal(member, '360')"
                    >
                      <i class="fa-regular fa-id-card w-4 text-slate-400"></i>
                      <span>មើលប្រវត្តិលម្អិត</span>
                    </button>
                    <button
                      type="button"
                      class="flex w-full items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      @click="openMemberModal(member, 'docs')"
                    >
                      <i class="fa-solid fa-print w-4 text-slate-400"></i>
                      <span>បោះពុម្ពកាតសមាជិក</span>
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div
        class="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
      >
        <span class="text-xs font-medium text-slate-500">
          បង្ហាញ
          <strong class="font-bold text-slate-800">{{ paginatedMembers.length }}</strong>
          នៃ
          <strong class="font-bold text-slate-800">{{ filteredMembers.length }}</strong>
          ទិន្នន័យសាកល្បង (ទំព័រ {{ currentPage }} / {{ totalPages }})
        </span>

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            :disabled="currentPage <= 1"
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            @click="currentPage--"
          >
            <i class="fa-solid fa-angle-left"></i>
          </button>

          <button
            v-for="page in totalPages"
            :key="page"
            type="button"
            :class="[
              'inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs font-semibold transition cursor-pointer',
              page === currentPage
                ? 'border-[#0057d9] bg-[#0057d9] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
            ]"
            @click="currentPage = page"
          >
            {{ page }}
          </button>

          <button
            type="button"
            :disabled="currentPage >= totalPages"
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            @click="currentPage++"
          >
            <i class="fa-solid fa-angle-right"></i>
          </button>
        </div>
      </div>
    </section>

    <!-- Quick Member Detail Modal (360° / Edit / Docs preview) -->
    <div
      v-if="selectedMemberModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      @click.self="closeMemberModal"
    >
      <div class="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div class="flex items-center gap-3">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-full bg-[#0b56b8] text-sm font-bold text-white"
            >
              {{ selectedMemberModal.member.initial }}
            </div>
            <div>
              <h4 class="text-sm font-bold text-slate-900">
                {{ selectedMemberModal.member.name }}
              </h4>
              <p class="text-xs text-slate-500">{{ selectedMemberModal.member.code }}</p>
            </div>
          </div>

          <button
            type="button"
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            @click="closeMemberModal"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="grid grid-cols-2 gap-4 px-5 py-4 text-xs">
          <div>
            <p class="text-slate-400">តួនាទី</p>
            <p class="mt-0.5 font-semibold text-slate-800">{{ selectedMemberModal.member.role }}</p>
          </div>
          <div>
            <p class="text-slate-400">ភេទ</p>
            <p class="mt-0.5 font-semibold text-slate-800">{{ selectedMemberModal.member.gender }}</p>
          </div>
          <div class="col-span-2">
            <p class="text-slate-400">មហាវិទ្យាល័យ / នាយកដ្ឋាន</p>
            <p class="mt-0.5 font-semibold text-slate-800">{{ selectedMemberModal.member.faculty }}</p>
          </div>
          <div>
            <p class="text-slate-400">ទូរស័ព្ទ</p>
            <p class="mt-0.5 font-semibold text-slate-800">{{ selectedMemberModal.member.phone }}</p>
          </div>
          <div>
            <p class="text-slate-400">សៀវភៅកំពុងខ្ចី</p>
            <p class="mt-0.5 font-semibold text-slate-800">
              {{ selectedMemberModal.member.borrowedBooks }} ក្បាល
            </p>
          </div>
          <div>
            <p class="text-slate-400">ថ្ងៃចុះឈ្មោះ</p>
            <p class="mt-0.5 font-semibold text-slate-800">{{ selectedMemberModal.member.joinedAt }}</p>
          </div>
          <div>
            <p class="text-slate-400">ស្ថានភាព</p>
            <p class="mt-0.5 font-semibold text-emerald-700">
              {{ selectedMemberModal.member.status === 'active' ? 'សកម្ម' : 'អសកម្ម' }}
            </p>
          </div>
        </div>

        <div class="flex justify-end border-t border-slate-200 px-5 py-3">
          <button
            type="button"
            class="rounded-xl border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            @click="closeMemberModal"
          >
            បិទ
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
