<script setup>
import { computed } from 'vue'
import {
  useTable,
  tableFeatures,
  FlexRender,
  rowPaginationFeature,
} from '@tanstack/vue-table'

const features = tableFeatures({
  rowPaginationFeature,
})

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 250]

const emit = defineEmits(['searchChange'])

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  data: {
    type: Array,
    default: () => [],
  },
  columns: {
    type: Array,
    default: () => [],
  },
  searchPlaceholder: {
    type: String,
    default: 'Search...',
  },
  emptyText: {
    type: String,
    default: 'មិនមានទិន្នន័យត្រូវបានរកឃើញទេ។',
  },
})

// Two-way binding models for server-side pagination & search
const pageSize = defineModel('pageSize', {
  type: Number,
  default: 25,
  validator: (value) => [10, 25, 50, 100, 250].includes(value),
})
const currentPage = defineModel('currentPage', { type: Number, default: 1 })
const lastPage = defineModel('lastPage', { type: Number, default: 1 })
const total = defineModel('total', { type: Number, default: 0 })
const keyword = defineModel('keyword', { type: String, default: '' })

const sidePage = 2

const tableState = computed(() => ({
  pagination: {
    pageIndex: Math.max(0, currentPage.value - 1),
    pageSize: pageSize.value,
  },
}))

const table = useTable({
  features,
  get data() {
    return props.data ?? []
  },
  get columns() {
    return props.columns ?? []
  },
  manualPagination: true,
  get pageCount() {
    return Math.max(1, lastPage.value)
  },
  state: tableState,
})

const visiblePages = computed(() => {
  const maxPage = Math.max(0, lastPage.value)
  if (maxPage <= 0) return []
  const start = Math.max(1, currentPage.value - sidePage)
  const end = Math.min(maxPage, currentPage.value + sidePage)
  const pages = []
  for (let p = start; p <= end; p++) {
    pages.push(p)
  }
  return pages
})

const showLeadingEllipsis = computed(
  () => visiblePages.value.length > 0 && visiblePages.value[0] > 1
)
const showTrailingEllipsis = computed(
  () =>
    visiblePages.value.length > 0 &&
    visiblePages.value[visiblePages.value.length - 1] < lastPage.value
)

function handleSearch() {
  emit('searchChange', keyword.value)
}

function clearSearch() {
  keyword.value = ''
  emit('searchChange', '')
}

function changePage(page) {
  if (page >= 1 && page <= lastPage.value && page !== currentPage.value) {
    currentPage.value = page
  }
}
</script>

<template>
  <div
    class="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
  >
    <!-- Header & Search Bar -->
    <div
      class="flex flex-col gap-3 border-b border-slate-200/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex items-center gap-2.5 min-w-0">
        <h3 v-if="props.title" class="truncate text-[15px] font-bold text-slate-900">
          {{ props.title }}
        </h3>
        <slot name="header-left" />
      </div>

      <div class="flex flex-wrap items-center gap-2.5 sm:justify-end">
        <slot name="actions" />

        <div class="flex w-full items-center gap-1.5 sm:w-auto">
          <div class="relative flex-1 sm:w-60">
            <i
              class="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-xs text-slate-400"
            ></i>
            <input
              v-model="keyword"
              type="text"
              :placeholder="props.searchPlaceholder"
              class="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-8 pl-9 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#1d5bd6] focus:bg-white focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none"
              @keyup.enter="handleSearch"
            />
            <button
              v-if="keyword"
              type="button"
              title="Clear search"
              class="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              @click="clearSearch"
            >
              <i class="fa-solid fa-xmark text-xs"></i>
            </button>
          </div>

          <button
            type="button"
            class="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#165ef0] px-3.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#114cc9] cursor-pointer"
            @click="handleSearch"
          >
            <i class="fa-solid fa-magnifying-glass text-[11px]"></i>
            <span class="hidden sm:inline">Search</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left text-xs whitespace-nowrap">
        <thead class="sticky top-0 z-10 border-b border-slate-200 bg-slate-50/90 text-slate-600">
          <tr v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
            <th
              v-for="header in headerGroup.headers"
              :key="header.id"
              class="border-r border-slate-200/70 px-4 py-3 text-[11px] font-bold uppercase tracking-wider last:border-r-0"
            >
              <FlexRender v-if="!header.isPlaceholder" :header="header" />
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-slate-100 text-slate-700">
          <tr v-if="table.getRowModel().rows.length === 0">
            <td
              :colspan="Math.max(1, props.columns.length)"
              class="px-4 py-10 text-center text-slate-400"
            >
              <div class="flex flex-col items-center justify-center gap-2">
                <i class="fa-solid fa-inbox text-2xl text-slate-300"></i>
                <span class="text-xs font-medium">{{ props.emptyText }}</span>
              </div>
            </td>
          </tr>

          <tr
            v-for="row in table.getRowModel().rows"
            :key="row.id"
            class="transition-colors hover:bg-[#eef4ff]/45"
          >
            <td
              v-for="cell in row.getAllCells()"
              :key="cell.id"
              class="border-r border-slate-100 px-4 py-3 align-middle last:border-r-0"
            >
              <FlexRender :cell="cell" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination Footer -->
    <div
      class="flex flex-col gap-3 border-t border-slate-200/80 bg-slate-50/40 px-5 py-3.5 md:flex-row md:items-center md:justify-between"
    >
      <!-- Left: Page Info & Page Size Selector -->
      <div class="flex flex-wrap items-center justify-between gap-3 md:justify-start">
        <span class="text-xs font-medium text-slate-600">
          Page <strong class="font-bold text-slate-900">{{ currentPage }}</strong> of
          <strong class="font-bold text-slate-900">{{ lastPage }}</strong>
          &mdash;
          <strong class="font-bold text-slate-900">{{ total }}</strong>
          {{ total !== 1 ? 'results' : 'result' }}
        </span>

        <div class="inline-flex items-center gap-2">
          <label class="text-xs font-medium text-slate-500">Show</label>
          <select
            v-model.number="pageSize"
            class="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none cursor-pointer"
          >
            <option v-for="size in PAGE_SIZE_OPTIONS" :key="size" :value="size">
              {{ size }}
            </option>
          </select>
        </div>
      </div>

      <!-- Right: Page Controls -->
      <nav
        aria-label="Table pagination"
        class="flex items-center justify-center gap-1 md:justify-end"
      >
        <button
          type="button"
          title="First page"
          :disabled="currentPage <= 1"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="changePage(1)"
        >
          <i class="fa-solid fa-angles-left text-[11px]"></i>
        </button>

        <button
          type="button"
          title="Previous page"
          :disabled="currentPage <= 1"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="changePage(currentPage - 1)"
        >
          <i class="fa-solid fa-angle-left text-[11px]"></i>
        </button>

        <span
          v-if="showLeadingEllipsis"
          class="inline-flex h-8 w-7 items-center justify-center text-xs text-slate-400 select-none"
        >
          ...
        </span>

        <button
          v-for="pageNum in visiblePages"
          :key="pageNum"
          type="button"
          :class="[
            'inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs font-semibold transition cursor-pointer',
            pageNum === currentPage
              ? 'border-[#165ef0] bg-[#165ef0] text-white shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
          ]"
          @click="changePage(pageNum)"
        >
          {{ pageNum }}
        </button>

        <span
          v-if="showTrailingEllipsis"
          class="inline-flex h-8 w-7 items-center justify-center text-xs text-slate-400 select-none"
        >
          ...
        </span>

        <button
          type="button"
          title="Next page"
          :disabled="currentPage >= lastPage"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="changePage(currentPage + 1)"
        >
          <i class="fa-solid fa-angle-right text-[11px]"></i>
        </button>

        <button
          type="button"
          title="Last page"
          :disabled="currentPage >= lastPage"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="changePage(lastPage)"
        >
          <i class="fa-solid fa-angles-right text-[11px]"></i>
        </button>
      </nav>
    </div>
  </div>
</template>
