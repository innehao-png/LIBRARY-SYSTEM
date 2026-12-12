<script setup>
import { computed, ref } from 'vue'

// Fixed attendance dataset (default date 2026-12-11 matches exact screenshot stats;
// widening the date range includes Oct & Nov 2026 sample records as well).
const fixedVisitRecords = [
  // --- 2026-12-11 (15 total: 11 Student [10 unique, 4 groups], 4 Staff [2 unique, 1 group]) ---
  { id: 1, memberId: 'ST-2026-001', name: 'សុខ ចាន់ដារ៉ា', memberTypeId: 1, group: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', date: '2026-12-11', timeIn: '08:15 AM' },
  { id: 2, memberId: 'ST-2026-001', name: 'សុខ ចាន់ដារ៉ា', memberTypeId: 1, group: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', date: '2026-12-11', timeIn: '01:40 PM' },
  { id: 3, memberId: 'ST-2026-002', name: 'លី ស្រីនាង', memberTypeId: 1, group: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', date: '2026-12-11', timeIn: '08:32 AM' },
  { id: 4, memberId: 'ST-2026-003', name: 'ចាន់ វិសាល', memberTypeId: 1, group: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', date: '2026-12-11', timeIn: '09:10 AM' },
  { id: 5, memberId: 'ST-2026-004', name: 'កែវ សុភ័ក្រ', memberTypeId: 1, group: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', date: '2026-12-11', timeIn: '10:05 AM' },
  { id: 6, memberId: 'ST-2026-005', name: 'ផន សុវណ្ណ', memberTypeId: 1, group: 'អគ្គិសនី', date: '2026-12-11', timeIn: '08:45 AM' },
  { id: 7, memberId: 'ST-2026-006', name: 'ហេង ម៉ាលី', memberTypeId: 1, group: 'អគ្គិសនី', date: '2026-12-11', timeIn: '09:50 AM' },
  { id: 8, memberId: 'ST-2026-007', name: 'វ៉ាន់ រតនា', memberTypeId: 1, group: 'អគ្គិសនី', date: '2026-12-11', timeIn: '02:15 PM' },
  { id: 9, memberId: 'ST-2026-008', name: 'ញ៉ែម បញ្ញា', memberTypeId: 1, group: 'វិស្វកម្មសំណង់ស៊ីវិល', date: '2026-12-11', timeIn: '10:25 AM' },
  { id: 10, memberId: 'ST-2026-009', name: 'គឹម ស្រីពេជ្រ', memberTypeId: 1, group: 'វិស្វកម្មសំណង់ស៊ីវិល', date: '2026-12-11', timeIn: '02:30 PM' },
  { id: 11, memberId: 'ST-2026-010', name: 'ម៉ៅ ពិសិដ្ឋ', memberTypeId: 1, group: 'មេកានិច', date: '2026-12-11', timeIn: '03:10 PM' },
  { id: 12, memberId: 'SF-1001', name: 'លាវ រចនា', memberTypeId: 2, group: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា', date: '2026-12-11', timeIn: '08:05 AM' },
  { id: 13, memberId: 'SF-1001', name: 'លាវ រចនា', memberTypeId: 2, group: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា', date: '2026-12-11', timeIn: '01:20 PM' },
  { id: 14, memberId: 'SF-1002', name: 'ស៊ុន វុទ្ធី', memberTypeId: 2, group: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា', date: '2026-12-11', timeIn: '09:00 AM' },
  { id: 15, memberId: 'SF-1002', name: 'ស៊ុន វុទ្ធី', memberTypeId: 2, group: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា', date: '2026-12-11', timeIn: '02:45 PM' },

  // --- Earlier fixed records (visible when expanding the date range) ---
  { id: 16, memberId: 'ST-2026-011', name: 'ទូច សំណាង', memberTypeId: 1, group: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', date: '2026-11-24', timeIn: '09:15 AM' },
  { id: 17, memberId: 'ST-2026-012', name: 'អ៊ុង ដានី', memberTypeId: 1, group: 'អគ្គិសនី', date: '2026-11-20', timeIn: '10:30 AM' },
  { id: 18, memberId: 'ST-2026-002', name: 'លី ស្រីនាង', memberTypeId: 1, group: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', date: '2026-11-18', timeIn: '02:05 PM' },
  { id: 19, memberId: 'SF-1003', name: 'ជា សុខុម', memberTypeId: 2, group: 'ការិយាល័យសិក្សា', date: '2026-11-15', timeIn: '08:40 AM' },
  { id: 20, memberId: 'OT-0001', name: 'ភ្ញៀវខាងក្រៅ', memberTypeId: 0, group: 'Other / Unclassified', date: '2026-11-12', timeIn: '11:00 AM' },
  { id: 21, memberId: 'ST-2026-013', name: 'រស់ សុធា', memberTypeId: 1, group: 'វិស្វកម្មសំណង់ស៊ីវិល', date: '2026-10-28', timeIn: '09:20 AM' },
  { id: 22, memberId: 'ST-2026-014', name: 'សែម បូរ៉ា', memberTypeId: 1, group: 'មេកានិច', date: '2026-10-19', timeIn: '01:55 PM' },
  { id: 23, memberId: 'SF-1001', name: 'លាវ រចនា', memberTypeId: 2, group: 'មជ្ឈមណ្ឌលស្រាវជ្រាវ និងអភិវឌ្ឍន៍បច្ចេកវិទ្យា', date: '2026-10-14', timeIn: '08:30 AM' },
]

const defaultDate = '2026-12-11'
const draftFromDate = ref(defaultDate)
const draftToDate = ref(defaultDate)
const appliedFromDate = ref(defaultDate)
const appliedToDate = ref(defaultDate)

const visitorModal = ref({
  open: false,
  title: '',
  subtitle: '',
  records: [],
})

const applyFilter = () => {
  appliedFromDate.value = draftFromDate.value || defaultDate
  appliedToDate.value = draftToDate.value || defaultDate
}

const resetFilter = () => {
  draftFromDate.value = defaultDate
  draftToDate.value = defaultDate
  appliedFromDate.value = defaultDate
  appliedToDate.value = defaultDate
}

const formatDisplayDate = (isoDate) => {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-').map(Number)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${String(day).padStart(2, '0')} ${months[month - 1]} ${year}`
}

const dateRangeLabel = computed(
  () => `${formatDisplayDate(appliedFromDate.value)} – ${formatDisplayDate(appliedToDate.value)}`
)

const filteredRecords = computed(() =>
  fixedVisitRecords.filter(
    (rec) => rec.date >= appliedFromDate.value && rec.date <= appliedToDate.value
  )
)

const totalVisits = computed(() => filteredRecords.value.length)
const studentRecords = computed(() => filteredRecords.value.filter((r) => r.memberTypeId === 1))
const staffRecords = computed(() => filteredRecords.value.filter((r) => r.memberTypeId === 2))
const otherRecords = computed(() =>
  filteredRecords.value.filter((r) => r.memberTypeId !== 1 && r.memberTypeId !== 2)
)

const studentVisits = computed(() => studentRecords.value.length)
const staffVisits = computed(() => staffRecords.value.length)
const otherVisits = computed(() => otherRecords.value.length)

const uniqueVisitors = computed(() => new Set(filteredRecords.value.map((r) => r.memberId)).size)
const uniqueStudents = computed(() => new Set(studentRecords.value.map((r) => r.memberId)).size)
const uniqueStaff = computed(() => new Set(staffRecords.value.map((r) => r.memberId)).size)

const pct = (count, total) => (total === 0 ? '0.0' : ((count / total) * 100).toFixed(1))

const monthlyStats = computed(() => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const map = new Map()

  for (const rec of filteredRecords.value) {
    const [year, month] = rec.date.split('-')
    const key = `${year}-${month}`
    if (!map.has(key)) {
      map.set(key, {
        key,
        label: `${months[Number(month) - 1]} ${year}`,
        total: 0,
        students: 0,
        staff: 0,
        other: 0,
      })
    }
    const row = map.get(key)
    row.total += 1
    if (rec.memberTypeId === 1) row.students += 1
    else if (rec.memberTypeId === 2) row.staff += 1
    else row.other += 1
  }

  const rows = Array.from(map.values()).sort((a, b) => b.key.localeCompare(a.key))
  const maxTotal = Math.max(1, ...rows.map((r) => r.total))

  return rows.map((row) => ({
    ...row,
    volumePct: (row.total / maxTotal) * 100,
    studentPct: row.total ? (row.students / row.total) * 100 : 0,
    staffPct: row.total ? (row.staff / row.total) * 100 : 0,
    otherPct: row.total ? (row.other / row.total) * 100 : 0,
  }))
})

const buildGroupStats = (records) => {
  const total = records.length
  const map = new Map()

  for (const rec of records) {
    if (!map.has(rec.group)) {
      map.set(rec.group, {
        name: rec.group,
        visits: 0,
        members: new Set(),
        records: [],
      })
    }
    const entry = map.get(rec.group)
    entry.visits += 1
    entry.members.add(rec.memberId)
    entry.records.push(rec)
  }

  return Array.from(map.values())
    .map((entry) => ({
      name: entry.name,
      visits: entry.visits,
      unique: entry.members.size,
      share: total ? (entry.visits / total) * 100 : 0,
      records: entry.records,
    }))
    .sort((a, b) => b.visits - a.visits)
}

const studentGroups = computed(() => buildGroupStats(studentRecords.value))
const staffGroups = computed(() => buildGroupStats(staffRecords.value))

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const openVisitorModal = (title, subtitle, records) => {
  visitorModal.value = {
    open: true,
    title,
    subtitle,
    records,
  }
}

const closeVisitorModal = () => {
  visitorModal.value.open = false
}
</script>

<template>
  <div class="mx-auto max-w-[1400px] space-y-5">
    <!-- Page Header -->
    <section class="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <p class="text-[10.5px] font-bold uppercase tracking-[0.09em] text-slate-500">
          LIBRARY ANALYTICS &bull; ATTENDANCE &amp; DEMOGRAPHICS
        </p>

        <h2 class="mt-1 flex items-center gap-2.5 text-xl sm:text-[23px] font-bold text-slate-900">
          <i class="fa-solid fa-chart-column text-[#1d5bd6]"></i>
          <span>Library Visits &amp; Visitor Statistics</span>
        </h2>

        <p class="mt-1 max-w-3xl text-xs sm:text-[13px] leading-relaxed text-slate-500">
          របាយការណ៍រួមសម្រាប់ចំនួនអ្នកចូលបណ្ណាល័យតាមខែ និងការបែងចែក Student តាម Faculty / Major និង
          Staff តាម Department។
        </p>

        <!-- Quick Anchor Pills -->
        <div class="mt-3.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:text-[#1d5bd6] cursor-pointer"
            @click="scrollToSection('visits-by-month')"
          >
            <i class="fa-solid fa-chart-simple text-amber-600 text-[11px]"></i>
            <span>Library Visits by Month</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:text-[#1d5bd6] cursor-pointer"
            @click="scrollToSection('group-statistics')"
          >
            <i class="fa-solid fa-graduation-cap text-slate-700 text-[11px]"></i>
            <span>Student / Staff by Group</span>
          </button>
        </div>
      </div>

      <!-- Active Date Range Pill -->
      <div
        class="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs"
      >
        <i class="fa-regular fa-calendar text-slate-500"></i>
        <span>{{ dateRangeLabel }}</span>
      </div>
    </section>

    <!-- Date Range Filter Bar -->
    <section
      class="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <form
        class="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end"
        @submit.prevent="applyFilter"
      >
        <div class="md:col-span-5">
          <label for="fromDate" class="mb-1.5 block text-xs font-semibold text-slate-700">
            ចាប់ពីថ្ងៃ
          </label>
          <input
            id="fromDate"
            v-model="draftFromDate"
            type="date"
            class="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-800 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none"
          />
        </div>

        <div class="md:col-span-5">
          <label for="toDate" class="mb-1.5 block text-xs font-semibold text-slate-700">
            ដល់ថ្ងៃ
          </label>
          <input
            id="toDate"
            v-model="draftToDate"
            type="date"
            class="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-800 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none"
          />
        </div>

        <div class="flex items-center gap-2 md:col-span-2 md:justify-end">
          <button
            type="submit"
            class="inline-flex h-10 flex-1 md:flex-none items-center justify-center gap-1.5 rounded-xl bg-[#165ef0] px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#114cc9] cursor-pointer whitespace-nowrap"
          >
            <i class="fa-solid fa-filter text-[11px]"></i>
            <span>Apply Filter</span>
          </button>

          <button
            type="button"
            class="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            @click="resetFilter"
          >
            <i class="fa-solid fa-rotate-left text-[11px]"></i>
            <span>Reset</span>
          </button>
        </div>
      </form>
    </section>

    <!-- Library Visits by Month Card -->
    <section
      id="visits-by-month"
      class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div>
        <h3 class="flex items-center gap-2 text-[15px] font-bold text-slate-900">
          <i class="fa-solid fa-chart-simple text-amber-600 text-[14px]"></i>
          <span>Library Visits by Month</span>
        </h3>
        <p class="mt-0.5 text-xs text-slate-500">
          Attendance totals with Student / Staff / Other composition
        </p>
      </div>

      <!-- 5 KPI Cards -->
      <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div class="rounded-xl border border-slate-200/80 bg-slate-50/40 px-4 py-3.5">
          <p class="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
            <i class="fa-solid fa-door-open text-amber-600 text-[11px]"></i>
            <span>Total Visits</span>
          </p>
          <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {{ totalVisits }}
          </p>
          <p class="mt-1 text-[11px] text-slate-500">Attendance / entry records</p>
        </div>

        <div class="rounded-xl border border-slate-200/80 bg-slate-50/40 px-4 py-3.5">
          <p class="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
            <i class="fa-solid fa-graduation-cap text-slate-700 text-[11px]"></i>
            <span>Student Visits</span>
          </p>
          <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {{ studentVisits }}
          </p>
          <p class="mt-1 text-[11px] text-slate-500">
            {{ pct(studentVisits, totalVisits) }}% of visits
          </p>
        </div>

        <div class="rounded-xl border border-slate-200/80 bg-slate-50/40 px-4 py-3.5">
          <p class="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
            <i class="fa-solid fa-user-tie text-slate-700 text-[11px]"></i>
            <span>Staff Visits</span>
          </p>
          <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {{ staffVisits }}
          </p>
          <p class="mt-1 text-[11px] text-slate-500">
            {{ pct(staffVisits, totalVisits) }}% of visits
          </p>
        </div>

        <div class="rounded-xl border border-slate-200/80 bg-slate-50/40 px-4 py-3.5">
          <p class="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
            <i class="fa-solid fa-users text-slate-700 text-[11px]"></i>
            <span>Unique Visitors</span>
          </p>
          <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {{ uniqueVisitors }}
          </p>
          <p class="mt-1 text-[11px] text-slate-500">Distinct members in selected period</p>
        </div>

        <div class="rounded-xl border border-slate-200/80 bg-slate-50/40 px-4 py-3.5">
          <p class="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
            <i class="fa-regular fa-square text-slate-400 text-[11px]"></i>
            <span>Other / Unclassified</span>
          </p>
          <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {{ otherVisits }}
          </p>
          <p class="mt-1 text-[11px] text-slate-500">Records outside Student / Staff</p>
        </div>
      </div>

      <!-- Monthly Breakdown Table -->
      <div class="mt-5 overflow-x-auto">
        <table class="w-full min-w-[760px] text-left">
          <thead>
            <tr class="border-b border-slate-200 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
              <th class="py-2.5 pr-4">MONTH</th>
              <th class="py-2.5 px-3 text-right">TOTAL</th>
              <th class="py-2.5 px-4 w-[28%]">VOLUME</th>
              <th class="py-2.5 px-4 w-[28%]">COMPOSITION</th>
              <th class="py-2.5 px-3 text-right">និស្សិត</th>
              <th class="py-2.5 px-3 text-right">បុគ្គលិក</th>
              <th class="py-2.5 pl-3 text-right">OTHER</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100 text-xs">
            <tr v-if="monthlyStats.length === 0">
              <td colspan="7" class="py-6 text-center text-slate-400">
                មិនមានទិន្នន័យចូលបណ្ណាល័យក្នុងចន្លោះថ្ងៃដែលបានជ្រើសរើសទេ។
              </td>
            </tr>

            <tr v-for="row in monthlyStats" :key="row.key" class="hover:bg-slate-50/60">
              <td class="py-3.5 pr-4 font-bold text-slate-800 whitespace-nowrap">
                {{ row.label }}
              </td>
              <td class="py-3.5 px-3 text-right font-bold text-slate-900">
                {{ row.total }}
              </td>
              <td class="py-3.5 px-4">
                <div class="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    class="h-full rounded-full bg-[#1e4d7b] transition-all duration-300"
                    :style="{ width: `${row.volumePct}%` }"
                  ></div>
                </div>
              </td>
              <td class="py-3.5 px-4">
                <div class="flex h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    class="h-full bg-[#1e4d7b] transition-all duration-300"
                    :style="{ width: `${row.studentPct}%` }"
                    :title="`និស្សិត: ${row.students}`"
                  ></div>
                  <div
                    class="h-full bg-[#3d7c6a] transition-all duration-300"
                    :style="{ width: `${row.staffPct}%` }"
                    :title="`បុគ្គលិក: ${row.staff}`"
                  ></div>
                  <div
                    class="h-full bg-slate-300 transition-all duration-300"
                    :style="{ width: `${row.otherPct}%` }"
                    :title="`Other: ${row.other}`"
                  ></div>
                </div>
              </td>
              <td class="py-3.5 px-3 text-right font-semibold text-slate-800">
                {{ row.students }}
              </td>
              <td class="py-3.5 px-3 text-right font-semibold text-slate-800">
                {{ row.staff }}
              </td>
              <td class="py-3.5 pl-3 text-right font-semibold text-slate-600">
                {{ row.other }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Legend -->
      <div class="mt-4 flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-600">
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-[#1e4d7b]"></span>
          <span>និស្សិត</span>
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-[#3d7c6a]"></span>
          <span>បុគ្គលិក</span>
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-slate-300"></span>
          <span>ផ្សេងទៀត / មិនមានចំណាត់ថ្នាក់</span>
        </span>
      </div>

      <!-- Data Definition Footnote -->
      <p class="mt-4 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-500">
        <span class="font-bold text-slate-700">Data definition:</span>
        visits are attendance/entry records. Student = MemberTypeID 1; Staff = MemberTypeID 2;
        Other / Unclassified = missing member or other member type. Historical visit date follows
        the existing TimeIn / VisitDate fallback logic.
      </p>
    </section>

    <!-- 4 Group Summary Metric Cards -->
    <section
      id="group-statistics"
      class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
    >
      <div
        class="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
      >
        <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <i class="fa-solid fa-graduation-cap text-slate-700 text-[12px]"></i>
          <span>Student Visits</span>
        </p>
        <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
          {{ studentVisits }}
        </p>
        <p class="mt-1 text-[11px] text-slate-500">Attendance records</p>
      </div>

      <div
        class="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
      >
        <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <i class="fa-solid fa-user-graduate text-slate-700 text-[12px]"></i>
          <span>Unique Students</span>
        </p>
        <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
          {{ uniqueStudents }}
        </p>
        <p class="mt-1 text-[11px] text-slate-500">Distinct visitors summed by group</p>
      </div>

      <div
        class="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
      >
        <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <i class="fa-solid fa-user-tie text-slate-700 text-[12px]"></i>
          <span>Staff Visits</span>
        </p>
        <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
          {{ staffVisits }}
        </p>
        <p class="mt-1 text-[11px] text-slate-500">Attendance records</p>
      </div>

      <div
        class="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
      >
        <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <i class="fa-solid fa-users text-slate-700 text-[12px]"></i>
          <span>Unique Staff</span>
        </p>
        <p class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
          {{ uniqueStaff }}
        </p>
        <p class="mt-1 text-[11px] text-slate-500">Distinct visitors summed by group</p>
      </div>
    </section>

    <!-- Student & Staff Group Breakdown Tables -->
    <section class="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <!-- Student Statistics by Faculty / Major -->
      <div
        class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 class="flex items-center gap-2 text-[14.5px] font-bold text-slate-900">
              <i class="fa-solid fa-graduation-cap text-slate-700 text-[13px]"></i>
              <span>Student Statistics by Faculty / Major</span>
            </h3>
            <p class="mt-0.5 text-[11.5px] text-slate-500">
              MemberTypeID = 1 &middot; StudentMajorID &rarr; refMajor
            </p>
          </div>

          <div class="flex items-center gap-2.5">
            <button
              type="button"
              class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
              @click="
                openVisitorModal(
                  'All Student Visitors',
                  `${studentVisits} attendance records (${uniqueStudents} unique students)`,
                  studentRecords
                )
              "
            >
              View all students
            </button>
            <span class="text-xs font-bold text-slate-700">
              {{ studentGroups.length }} groups
            </span>
          </div>
        </div>

        <div class="mt-4 overflow-x-auto">
          <table class="w-full min-w-[460px] text-left">
            <thead>
              <tr class="border-b border-slate-200 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                <th class="py-2.5 pr-3">មហាវិទ្យាល័យ / ជំនាញ</th>
                <th class="py-2.5 px-3 text-right">ការចូល</th>
                <th class="py-2.5 px-3 text-right">UNIQUE</th>
                <th class="py-2.5 pl-3 w-[34%]">SHARE</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              <tr v-if="studentGroups.length === 0">
                <td colspan="4" class="py-6 text-center text-slate-400">
                  មិនមានទិន្នន័យនិស្សិតទេ។
                </td>
              </tr>

              <tr v-for="group in studentGroups" :key="group.name" class="hover:bg-slate-50/60">
                <td class="py-3 pr-3">
                  <p class="font-bold text-slate-800">{{ group.name }}</p>
                  <button
                    type="button"
                    class="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1d5bd6] hover:text-[#1443a6] cursor-pointer"
                    @click="
                      openVisitorModal(
                        group.name,
                        `${group.visits} visits · ${group.unique} unique students`,
                        group.records
                      )
                    "
                  >
                    <span>View visitor list</span>
                    <i class="fa-solid fa-arrow-right text-[9px]"></i>
                  </button>
                </td>
                <td class="py-3 px-3 text-right font-bold text-slate-900">{{ group.visits }}</td>
                <td class="py-3 px-3 text-right font-semibold text-slate-700">{{ group.unique }}</td>
                <td class="py-3 pl-3">
                  <div class="flex items-center gap-2.5">
                    <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        class="h-full rounded-full bg-[#1e4d7b]"
                        :style="{ width: `${group.share}%` }"
                      ></div>
                    </div>
                    <span class="w-11 text-right text-[11.5px] font-semibold text-slate-600">
                      {{ group.share.toFixed(1) }}%
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Staff Statistics by Department -->
      <div
        class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 class="flex items-center gap-2 text-[14.5px] font-bold text-slate-900">
              <i class="fa-solid fa-user-tie text-slate-700 text-[13px]"></i>
              <span>Staff Statistics by Department</span>
            </h3>
            <p class="mt-0.5 text-[11.5px] text-slate-500">
              MemberTypeID = 2 &middot; StaffDepartmentID &rarr; refDepartment
            </p>
          </div>

          <span class="text-xs font-bold text-slate-700">{{ staffGroups.length }} groups</span>
        </div>

        <div class="mt-4 overflow-x-auto">
          <table class="w-full min-w-[460px] text-left">
            <thead>
              <tr class="border-b border-slate-200 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                <th class="py-2.5 pr-3">ដេប៉ាតឺម៉ង់ / ផ្នែក</th>
                <th class="py-2.5 px-3 text-right">ការចូល</th>
                <th class="py-2.5 px-3 text-right">UNIQUE</th>
                <th class="py-2.5 pl-3 w-[34%]">SHARE</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              <tr v-if="staffGroups.length === 0">
                <td colspan="4" class="py-6 text-center text-slate-400">
                  មិនមានទិន្នន័យបុគ្គលិកទេ។
                </td>
              </tr>

              <tr v-for="group in staffGroups" :key="group.name" class="hover:bg-slate-50/60">
                <td class="py-3 pr-3">
                  <p class="font-bold text-slate-800">{{ group.name }}</p>
                  <button
                    type="button"
                    class="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1d5bd6] hover:text-[#1443a6] cursor-pointer"
                    @click="
                      openVisitorModal(
                        group.name,
                        `${group.visits} visits · ${group.unique} unique staff`,
                        group.records
                      )
                    "
                  >
                    <span>View visitor list</span>
                    <i class="fa-solid fa-arrow-right text-[9px]"></i>
                  </button>
                </td>
                <td class="py-3 px-3 text-right font-bold text-slate-900">{{ group.visits }}</td>
                <td class="py-3 px-3 text-right font-semibold text-slate-700">{{ group.unique }}</td>
                <td class="py-3 pl-3">
                  <div class="flex items-center gap-2.5">
                    <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        class="h-full rounded-full bg-[#3d7c6a]"
                        :style="{ width: `${group.share}%` }"
                      ></div>
                    </div>
                    <span class="w-11 text-right text-[11.5px] font-semibold text-slate-600">
                      {{ group.share.toFixed(1) }}%
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Visitor List Modal -->
    <div
      v-if="visitorModal.open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      @click.self="closeVisitorModal"
    >
      <div
        class="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
      >
        <div class="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h4 class="text-base font-bold text-slate-900">{{ visitorModal.title }}</h4>
            <p class="mt-0.5 text-xs text-slate-500">{{ visitorModal.subtitle }}</p>
          </div>
          <button
            type="button"
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            @click="closeVisitorModal"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="max-h-[60vh] overflow-y-auto px-5 py-4">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-200 text-[10.5px] font-bold uppercase text-slate-500">
                <th class="py-2 pr-3">ID</th>
                <th class="py-2 px-3">ឈ្មោះ</th>
                <th class="py-2 px-3">ក្រុម / ជំនាញ</th>
                <th class="py-2 px-3">កាលបរិច្ឆេទ</th>
                <th class="py-2 pl-3 text-right">ម៉ោងចូល</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="rec in visitorModal.records" :key="rec.id">
                <td class="py-2.5 pr-3 font-semibold text-slate-700">{{ rec.memberId }}</td>
                <td class="py-2.5 px-3 font-semibold text-slate-900">{{ rec.name }}</td>
                <td class="py-2.5 px-3 text-slate-600">{{ rec.group }}</td>
                <td class="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                  {{ formatDisplayDate(rec.date) }}
                </td>
                <td class="py-2.5 pl-3 text-right font-medium text-slate-700 whitespace-nowrap">
                  {{ rec.timeIn }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex justify-end border-t border-slate-200 px-5 py-3">
          <button
            type="button"
            class="rounded-xl border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            @click="closeVisitorModal"
          >
            បិទ
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
