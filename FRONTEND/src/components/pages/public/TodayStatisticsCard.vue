<script setup>
import { computed, ref } from 'vue'

const isOpen = defineModel('open', { type: Boolean, default: true })

const props = defineProps({
  studentStats: {
    type: Array,
    default: () => [],
  },
  staffStats: {
    type: Array,
    default: () => [],
  },
})

const activeTab = ref('student')

const activeRows = computed(() =>
  activeTab.value === 'student' ? props.studentStats : props.staffStats
)

const totalStudents = computed(() =>
  props.studentStats.reduce((sum, item) => sum + item.total, 0)
)
const totalStaff = computed(() =>
  props.staffStats.reduce((sum, item) => sum + item.total, 0)
)
const grandTotal = computed(() => totalStudents.value + totalStaff.value)
const totalFemales = computed(
  () =>
    props.studentStats.reduce((sum, item) => sum + item.female, 0) +
    props.staffStats.reduce((sum, item) => sum + item.female, 0)
)

const rankBadgeClass = (index) => {
  if (index === 0) return 'bg-[#d97706] text-white'
  if (index === 1) return 'bg-[#64748b] text-white'
  if (index === 2) return 'bg-[#b45309] text-white'
  return 'bg-slate-200 text-slate-600'
}
</script>

<template>
  <div class="flex items-start justify-end">
    <!-- Collapsible Statistics Card -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-x-4 opacity-0"
      enter-to-class="translate-x-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-x-0 opacity-100"
      leave-to-class="translate-x-4 opacity-0"
    >
      <div
        v-if="isOpen"
        class="mr-2 w-[272px] rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
      >
        <!-- Header -->
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-900">ស្ថិតិថ្ងៃនេះ</h3>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            @click="isOpen = false"
          >
            <span>បិទ</span>
          </button>
        </div>

        <!-- Student / Staff Tabs -->
        <div class="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100/90 p-1">
          <button
            type="button"
            :class="[
              'rounded-lg py-1.5 text-xs transition-all cursor-pointer',
              activeTab === 'student'
                ? 'bg-[#165ef0] font-bold text-white shadow-xs'
                : 'font-semibold text-slate-600 hover:text-slate-900',
            ]"
            @click="activeTab = 'student'"
          >
            និស្សិត
          </button>
          <button
            type="button"
            :class="[
              'rounded-lg py-1.5 text-xs transition-all cursor-pointer',
              activeTab === 'staff'
                ? 'bg-[#165ef0] font-bold text-white shadow-xs'
                : 'font-semibold text-slate-600 hover:text-slate-900',
            ]"
            @click="activeTab = 'staff'"
          >
            បុគ្គលិក
          </button>
        </div>

        <!-- Table Header -->
        <div
          class="mt-3.5 grid grid-cols-12 items-center border-b border-slate-100 pb-2 text-[11px] font-bold text-slate-500"
        >
          <span class="col-span-8">មហាវិទ្យាល័យ/ផ្នែក</span>
          <span class="col-span-2 text-center">ចំនួន</span>
          <span class="col-span-2 text-center">ស្រី</span>
        </div>

        <!-- Ranked Rows -->
        <ul class="mt-2 divide-y divide-slate-100/80 text-xs">
          <li
            v-for="(row, idx) in activeRows"
            :key="row.name"
            class="grid grid-cols-12 items-center gap-1 py-2.5"
          >
            <div class="col-span-8 flex items-center gap-2 min-w-0">
              <span
                :class="[
                  'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                  rankBadgeClass(idx),
                ]"
              >
                {{ idx + 1 }}
              </span>
              <span class="truncate font-medium text-slate-800" :title="row.name">
                {{ row.name }}
              </span>
            </div>
            <span class="col-span-2 text-center font-bold text-slate-900">{{ row.total }}</span>
            <span class="col-span-2 text-center font-semibold text-slate-600">{{ row.female }}</span>
          </li>

          <li v-if="activeRows.length === 0" class="py-4 text-center text-xs text-slate-400">
            មិនមានទិន្នន័យទេ
          </li>
        </ul>

        <!-- Footer Totals -->
        <div
          class="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[10.5px] font-semibold text-slate-500"
        >
          <span>សរុប៖ {{ grandTotal }} (និស្សិត៖ {{ totalStudents }} | បុគ្គលិក៖ {{ totalStaff }})</span>
          <span class="shrink-0 text-slate-700">ស្រី៖ {{ totalFemales }}</span>
        </div>
      </div>
    </Transition>

    <!-- Right-Edge Vertical Toggle Tab -->
    <button
      type="button"
      :title="isOpen ? 'បិទស្ថិតិថ្ងៃនេះ' : 'បើកស្ថិតិថ្ងៃនេះ'"
      class="flex w-9 flex-col items-center justify-center gap-1.5 rounded-l-xl bg-[#165ef0] py-3 text-white shadow-md transition hover:bg-[#114cc9] cursor-pointer"
      @click="isOpen = !isOpen"
    >
      <i class="fa-solid fa-chart-column text-xs"></i>
      <span class="text-[10px] font-bold leading-tight">ស្ថិតិ</span>
      <i
        :class="[
          'fa-solid text-[9px] opacity-85',
          isOpen ? 'fa-chevron-right' : 'fa-chevron-left',
        ]"
      ></i>
    </button>
  </div>
</template>
