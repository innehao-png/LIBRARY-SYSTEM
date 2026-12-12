<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import libraryLogo from '@/assets/images/library-Logo-white-background.webp'
import khmerFlag from '@/assets/images/khmer.png'
import ukFlag from '@/assets/images/united-kingdom.png'
import TodayStatisticsCard from '@/components/pages/public/TodayStatisticsCard.vue'
import QrServiceCard from '@/components/pages/public/QrServiceCard.vue'

const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩']
const KHMER_MONTHS = [
  'មករា',
  'កុម្ភៈ',
  'មីនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
]

const toKhmerDigits = (value) =>
  String(value).replace(/\d/g, (digit) => KHMER_DIGITS[Number(digit)])

// Live clock state
const now = ref(new Date())
let clockTimer = null
let popupTimer = null

const formattedKhmerTime = computed(() => {
  const hh = String(now.value.getHours()).padStart(2, '0')
  const mm = String(now.value.getMinutes()).padStart(2, '0')
  const ss = String(now.value.getSeconds()).padStart(2, '0')
  return `${toKhmerDigits(hh)} : ${toKhmerDigits(mm)} : ${toKhmerDigits(ss)}`
})

const formattedKhmerDate = computed(() => {
  const day = toKhmerDigits(now.value.getDate())
  const month = KHMER_MONTHS[now.value.getMonth()]
  const year = toKhmerDigits(now.value.getFullYear())
  return `ថ្ងៃទី${day} ខែ${month} ឆ្នាំ${year}`
})

const greetingText = computed(() => {
  const hour = now.value.getHours()
  if (hour < 12) return 'អរុណសួស្ដី'
  if (hour < 17) return 'សាយណ្ហសួស្ដី'
  return 'សាយណ្ហសួស្ដី'
})

// UI controls
const isDark = ref(false)
const currentLang = ref('km')
const isStatsOpen = ref(true)
const isQrOpen = ref(true)
const scanCode = ref('')
const scanError = ref('')
const scanPopup = ref(null)

// Sample member directory for interactive scanning
const sampleMembers = [
  {
    code: 'NPIC-25786',
    name: 'ហ៊ុន ដានី',
    initials: 'ហដ',
    type: 'student',
    gender: 'female',
    department: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
  },
  {
    code: '0238',
    name: 'ចាន់ ច័ន្ទចំណាប់',
    initials: 'ចច',
    type: 'staff',
    gender: 'male',
    department: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា',
  },
  {
    code: 'NPIC-23122',
    name: 'លឹម សុខលាប',
    initials: 'លស',
    type: 'student',
    gender: 'female',
    department: 'អគ្គិសនី',
  },
  {
    code: 'NPIC-26705',
    name: 'គឹម សុខវិសាល',
    initials: 'គស',
    type: 'student',
    gender: 'male',
    department: 'មេកានិករថយន្ត',
  },
  {
    code: 'NPIC-26718',
    name: 'លី ស្រីនាង',
    initials: 'លន',
    type: 'student',
    gender: 'female',
    department: 'ស្ថាបត្យកម្ម',
  },
]

// Sample statistics for TodayStatisticsCard
const studentStats = ref([
  { name: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', total: 4, female: 3 },
  { name: 'អគ្គិសនី', total: 3, female: 0 },
  { name: 'មេកានិករថយន្ត', total: 2, female: 0 },
  { name: 'ស្ថាបត្យកម្ម', total: 1, female: 0 },
])

const staffStats = ref([
  { name: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា', total: 2, female: 1 },
])

// Sample recent check-in / check-out cards (4 shown)
const recentScans = ref([
  {
    id: 1,
    code: '#NPIC-25786',
    name: 'ហ៊ុន ដានី',
    initials: 'ហដ',
    department: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
    action: 'in',
    timeKh: '១២:៤៨:១៨',
    dateLabel: '11 Dec 2026',
    note: 'បានស្កេនកាលពី ២ នាទីមុន',
  },
  {
    id: 2,
    code: '#0238',
    name: 'ចាន់ ច័ន្ទចំណាប់',
    initials: 'ចច',
    department: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា',
    action: 'out',
    timeKh: '១២:៤៨:៣០',
    dateLabel: '11 Dec 2026',
    note: 'ស្នាក់នៅបណ្ណាល័យ ១៥ នាទី',
  },
  {
    id: 3,
    code: '#0238',
    name: 'ចាន់ ច័ន្ទចំណាប់',
    initials: 'ចច',
    department: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា',
    action: 'in',
    timeKh: '១២:៣៣:៤៩',
    dateLabel: '11 Dec 2026',
    note: 'បានស្កេនកាលពី ១៧ នាទីមុន',
  },
  {
    id: 4,
    code: '#NPIC-23122',
    name: 'លឹម សុខលាប',
    initials: 'លស',
    department: 'អគ្គិសនី',
    action: 'in',
    timeKh: '១០:៥៨:១៨',
    dateLabel: '11 Dec 2026',
    note: 'បានស្កេនកាលពី ១ ម៉ោងមុន',
  },
])

const currentPresentCount = ref(9)

const handleScanSubmit = () => {
  scanError.value = ''
  const cleaned = scanCode.value.trim().replace(/^#/, '')
  if (!cleaned) return

  const matched =
    sampleMembers.find((m) => m.code.toLowerCase() === cleaned.toLowerCase()) ?? {
      code: cleaned.toUpperCase(),
      name: `សមាជិក ${cleaned.toUpperCase()}`,
      initials: cleaned.slice(0, 2).toUpperCase(),
      type: 'student',
      gender: 'male',
      department: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ',
    }

  const normalizedCode = `#${matched.code}`
  const lastForMember = recentScans.value.find((item) => item.code === normalizedCode)
  const nextAction = lastForMember && lastForMember.action === 'in' ? 'out' : 'in'

  const hh = String(now.value.getHours()).padStart(2, '0')
  const mm = String(now.value.getMinutes()).padStart(2, '0')
  const ss = String(now.value.getSeconds()).padStart(2, '0')
  const timeKh = `${toKhmerDigits(hh)}:${toKhmerDigits(mm)}:${toKhmerDigits(ss)}`

  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const dateLabel = `${String(now.value.getDate()).padStart(2, '0')} ${monthsShort[now.value.getMonth()]} ${now.value.getFullYear()}`

  const newScan = {
    id: Date.now(),
    code: normalizedCode,
    name: matched.name,
    initials: matched.initials,
    department: matched.department,
    action: nextAction,
    timeKh,
    dateLabel,
    note: nextAction === 'in' ? 'ទើបតែស្កេនចូល' : 'ទើបតែស្កេនចេញ',
  }

  recentScans.value = [newScan, ...recentScans.value.slice(0, 3)]

  if (nextAction === 'in') {
    currentPresentCount.value += 1
    const targetList = matched.type === 'staff' ? staffStats.value : studentStats.value
    const group = targetList.find((g) => g.name === matched.department)
    if (group) {
      group.total += 1
      if (matched.gender === 'female') group.female += 1
    } else {
      targetList.push({
        name: matched.department,
        total: 1,
        female: matched.gender === 'female' ? 1 : 0,
      })
    }
  } else {
    currentPresentCount.value = Math.max(0, currentPresentCount.value - 1)
  }

  // Show Check-In / Check-Out welcome popup
  scanPopup.value = {
    action: nextAction,
    name: matched.name,
    initials: matched.initials,
    department: matched.department,
    code: normalizedCode,
  }

  if (popupTimer) clearTimeout(popupTimer)
  popupTimer = setTimeout(() => {
    scanPopup.value = null
  }, 3500)

  scanCode.value = ''
}

const dismissPopup = () => {
  scanPopup.value = null
  if (popupTimer) clearTimeout(popupTimer)
}

onMounted(() => {
  clockTimer = setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onBeforeUnmount(() => {
  if (clockTimer) clearInterval(clockTimer)
  if (popupTimer) clearTimeout(popupTimer)
})
</script>

<template>
  <div
    :class="[
      'relative min-h-screen w-full overflow-x-hidden transition-colors duration-200',
      isDark ? 'bg-slate-900 text-slate-100' : 'bg-[#eef2f7] text-slate-900',
    ]"
  >
    <!-- Public Top Header -->
    <header class="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 pt-5 pb-3 sm:px-6">
      <!-- Logo -->
      <div class="flex items-center gap-2.5">
        <img
          :src="libraryLogo"
          alt="វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា បណ្ណាល័យ"
          class="h-10 w-auto object-contain"
        />
      </div>

      <!-- Status Pills -->
      <div class="flex flex-wrap items-center gap-2.5">
        <span
          class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 shadow-2xs"
        >
          <i class="fa-solid fa-users text-[11px]"></i>
          <span>វត្តមានបច្ចុប្បន្ន៖ {{ toKhmerDigits(currentPresentCount) }} នាក់</span>
        </span>

        <span
          class="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-semibold text-slate-600 shadow-2xs"
        >
          <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
          <span>បានភ្ជាប់ប្រព័ន្ធបណ្ណាល័យ</span>
        </span>
      </div>

      <!-- Theme & Language Controls -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          :title="isDark ? 'Light mode' : 'Dark mode'"
          class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-2xs transition hover:bg-slate-50 cursor-pointer"
          @click="isDark = !isDark"
        >
          <i :class="isDark ? 'fa-solid fa-sun text-amber-400' : 'fa-regular fa-sun text-slate-500'" class="text-xs"></i>
        </button>

        <div class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-2xs">
          <button
            type="button"
            :class="[
              'inline-flex h-6 w-7 items-center justify-center rounded-full transition cursor-pointer',
              currentLang === 'km' ? 'ring-2 ring-[#165ef0]' : 'opacity-65 hover:opacity-100',
            ]"
            @click="currentLang = 'km'"
          >
            <img :src="khmerFlag" alt="ខ្មែរ" class="h-3.5 w-5 rounded-[2px] object-cover" />
          </button>
          <button
            type="button"
            :class="[
              'inline-flex h-6 w-7 items-center justify-center rounded-full transition cursor-pointer',
              currentLang === 'en' ? 'ring-2 ring-[#165ef0]' : 'opacity-65 hover:opacity-100',
            ]"
            @click="currentLang = 'en'"
          >
            <img :src="ukFlag" alt="English" class="h-3.5 w-5 rounded-[2px] object-cover" />
          </button>
        </div>
      </div>
    </header>

    <!-- Main Kiosk Center Card -->
    <main
      :class="[
        'mx-auto max-w-[920px] px-4 pt-2 pb-12 transition-all duration-200 sm:px-6',
        isStatsOpen || isQrOpen ? 'xl:mr-[320px] 2xl:mx-auto' : '',
      ]"
    >
      <section
        class="relative rounded-3xl border border-slate-200/80 bg-white px-5 py-7 text-slate-900 shadow-[0_14px_45px_rgba(15,23,42,0.06)] sm:px-9 sm:py-8"
      >
        <!-- Title, Greeting, Date & Live Clock -->
        <div class="flex flex-col items-center text-center">
          <h1 class="text-xl sm:text-[26px] font-bold tracking-tight text-slate-900">
            ប្រព័ន្ធគ្រប់គ្រងចូល / ចេញបណ្ណាល័យ
          </h1>

          <!-- Greeting Badge -->
          <div
            class="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800"
          >
            <i class="fa-solid fa-sun text-[11px] text-amber-500"></i>
            <span>{{ greetingText }}</span>
          </div>

          <!-- Khmer Lunar & Solar Date -->
          <p class="mt-3 text-[11.5px] text-slate-500">
            ថ្ងៃសុក្រ ២កើត ខែមិគសិរ ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០
          </p>
          <p class="mt-0.5 text-xs font-bold text-slate-700">
            {{ formattedKhmerDate }}
          </p>

          <!-- Live Digital Clock -->
          <div
            class="mt-3 text-3xl sm:text-[40px] font-extrabold tracking-widest text-slate-900 tabular-nums"
          >
            {{ formattedKhmerTime }}
          </div>

          <!-- Scan Prompt Pill -->
          <div
            class="mt-4 inline-flex items-center gap-2 rounded-full bg-[#165ef0] px-5 py-1.5 text-xs font-bold text-white shadow-sm"
          >
            <i class="fa-solid fa-barcode text-[11px]"></i>
            <span>បញ្ចូលអត្តលេខ/កូដនិស្សិត</span>
          </div>
        </div>

        <!-- Scanner Input Form -->
        <form class="mx-auto mt-4 max-w-md" @submit.prevent="handleScanSubmit">
          <div
            class="flex items-center rounded-xl border-2 border-blue-200/80 bg-slate-50/70 px-3.5 transition-all focus-within:border-[#165ef0] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#165ef0]/15"
          >
            <i class="fa-regular fa-id-card text-slate-400"></i>
            <input
              v-model="scanCode"
              type="text"
              autofocus
              placeholder="បញ្ចូលអត្តលេខ/កូដ..."
              class="h-11 w-full bg-transparent px-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              v-if="scanCode"
              type="button"
              class="text-slate-400 hover:text-slate-600 cursor-pointer"
              @click="scanCode = ''"
            >
              <i class="fa-solid fa-xmark text-sm"></i>
            </button>
          </div>
          <p class="mt-1.5 text-[11px] text-slate-400">
            ឧទាហរណ៍៖ <span class="font-semibold text-slate-500">0238</span>,
            <span class="font-semibold text-slate-500">NPIC-25786</span>,
            <span class="font-semibold text-slate-500">NPIC-26705</span> (ចុច Enter ដើម្បីស្កេន)
          </p>
        </form>

        <!-- Recent Scans Grid -->
        <div class="mt-7">
          <h2 class="text-center text-sm font-bold text-slate-800">
            ការស្កេនចូល/ចេញថ្មីៗ
          </h2>

          <div class="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <article
              v-for="item in recentScans"
              :key="item.id"
              :class="[
                'flex flex-col justify-between rounded-2xl border bg-white p-3.5 text-center shadow-2xs transition hover:shadow-md',
                item.action === 'in' ? 'border-emerald-200/70' : 'border-amber-200/70',
              ]"
            >
              <!-- Top Status & Dots -->
              <div class="flex items-center justify-between">
                <span
                  :class="[
                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold',
                    item.action === 'in'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700',
                  ]"
                >
                  <span
                    :class="[
                      'h-1.5 w-1.5 rounded-full',
                      item.action === 'in' ? 'bg-emerald-500' : 'bg-amber-500',
                    ]"
                  ></span>
                  <i
                    :class="
                      item.action === 'in'
                        ? 'fa-solid fa-right-to-bracket text-[9px]'
                        : 'fa-solid fa-right-from-bracket text-[9px]'
                    "
                  ></i>
                  <span>{{ item.action === 'in' ? 'ចូល' : 'ចេញ' }}</span>
                </span>

                <i class="fa-solid fa-ellipsis text-[11px] text-slate-300"></i>
              </div>

              <!-- Avatar & Member Details -->
              <div class="mt-3 flex flex-col items-center">
                <div
                  :class="[
                    'flex h-14 w-14 items-center justify-center rounded-full border-2 text-sm font-bold shadow-2xs',
                    item.action === 'in'
                      ? 'border-blue-200 bg-[#eef4ff] text-[#165ef0]'
                      : 'border-amber-200 bg-amber-50 text-amber-700',
                  ]"
                >
                  {{ item.initials }}
                </div>

                <h3 class="mt-2.5 truncate max-w-full text-[13px] font-bold text-slate-900">
                  {{ item.name }}
                </h3>
                <p class="mt-0.5 text-[10.5px] font-semibold text-slate-500">
                  ID {{ item.code }}
                </p>
                <p
                  class="mt-0.5 line-clamp-1 text-[10.5px] text-slate-400"
                  :title="item.department"
                >
                  {{ item.department }}
                </p>
              </div>

              <!-- Bottom Time Box -->
              <div
                :class="[
                  'mt-3 rounded-xl border px-2.5 py-2',
                  item.action === 'in'
                    ? 'border-emerald-200/80 bg-emerald-50/70'
                    : 'border-amber-200/80 bg-amber-50/70',
                ]"
              >
                <p class="text-[15px] font-extrabold tracking-wide text-slate-900">
                  {{ item.timeKh }}
                </p>
                <p class="text-[10px] font-medium text-slate-500">{{ item.dateLabel }}</p>
                <p
                  :class="[
                    'mt-1 inline-flex items-center gap-1 text-[10px] font-semibold',
                    item.action === 'in' ? 'text-emerald-700' : 'text-amber-700',
                  ]"
                >
                  <i class="fa-regular fa-clock text-[9px]"></i>
                  <span>{{ item.note }}</span>
                </p>
              </div>
            </article>
          </div>
        </div>

        <!-- Footer Info -->
        <div class="mt-6 border-t border-slate-100 pt-4 text-center text-[10.5px] text-slate-400">
          <p>អ្នកអាចប្រើឧបករណ៍ស្កេនកាត ឬវាយបញ្ចូលអត្តលេខ រួចចុច Enter ដើម្បីកត់ត្រាចូល/ចេញ។</p>
          <p class="mt-1">&copy; 2026 បណ្ណាល័យ វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា</p>
        </div>

        <!-- Check-In / Check-Out Toast Overlay (matches Screenshot 3) -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="scale-95 opacity-0"
          enter-to-class="scale-100 opacity-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="scale-100 opacity-100"
          leave-to-class="scale-95 opacity-0"
        >
          <div
            v-if="scanPopup"
            class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 p-4 backdrop-blur-[1px]"
            @click="dismissPopup"
          >
            <div
              :class="[
                'w-full max-w-md rounded-2xl border-2 bg-white px-8 py-7 text-center shadow-2xl',
                scanPopup.action === 'in' ? 'border-emerald-400' : 'border-amber-400',
              ]"
              @click.stop
            >
              <div
                :class="[
                  'mx-auto flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold text-white shadow-md',
                  scanPopup.action === 'in' ? 'bg-[#165ef0]' : 'bg-amber-500',
                ]"
              >
                {{ scanPopup.initials }}
              </div>

              <h3
                :class="[
                  'mt-4 text-xl font-extrabold',
                  scanPopup.action === 'in' ? 'text-slate-900' : 'text-amber-700',
                ]"
              >
                {{
                  scanPopup.action === 'in'
                    ? 'សូមស្វាគមន៍ / Checked In'
                    : 'សូមអរគុណ / Checked Out'
                }}
              </h3>

              <p class="mt-2 text-base font-bold text-slate-800">{{ scanPopup.name }}</p>
              <p class="mt-1 text-xs font-medium text-slate-500">{{ scanPopup.department }}</p>
            </div>
          </div>
        </Transition>
      </section>
    </main>

    <!-- Right-Side Collapsible Floating Panels (Separate Components) -->
    <aside
      class="pointer-events-none fixed top-5 right-0 z-30 hidden flex-col items-end gap-4 xl:flex"
    >
      <div class="pointer-events-auto">
        <TodayStatisticsCard
          v-model:open="isStatsOpen"
          :student-stats="studentStats"
          :staff-stats="staffStats"
        />
      </div>

      <div class="pointer-events-auto">
        <QrServiceCard v-model:open="isQrOpen" />
      </div>
    </aside>

    <!-- Mobile / Tablet Stacked Panels -->
    <div class="mx-auto flex max-w-[920px] flex-col items-end gap-4 px-4 pb-10 xl:hidden">
      <TodayStatisticsCard
        v-model:open="isStatsOpen"
        :student-stats="studentStats"
        :staff-stats="staffStats"
      />
      <QrServiceCard v-model:open="isQrOpen" />
    </div>
  </div>
</template>
