<script setup>
import { computed, ref, watch } from 'vue'
import {
  useTable,
  tableFeatures,
  FlexRender,
  columnFilteringFeature,
  globalFilteringFeature,
  createFilteredRowModel,
  filterFn_includesString,
  rowSortingFeature,
  createSortedRowModel,
  sortFn_alphanumeric,
  sortFn_text,
  sortFn_datetime,
  rowPaginationFeature,
  createPaginatedRowModel,
} from '@tanstack/vue-table'

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
  },
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    text: sortFn_text,
    datetime: sortFn_datetime,
  },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
})

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 250]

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
  maxPageSize: {
    type: Boolean,
    default: false,
  },
  pageSize: {
    type: Number,
    default: 25,
    validator: (value) => [10, 25, 50, 100, 250].includes(value),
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

const sidePage = 2
const sorting = ref([])
const filter = ref('')
const savedPageIndex = ref(null)

const pagination = ref({
  pageIndex: 0,
  pageSize:
    props.maxPageSize && props.data.length > 0 ? props.data.length : props.pageSize,
})

const normalizedFilter = computed(() => replaceUnicode(filter.value.trim()))

const tableState = computed(() => ({
  sorting: sorting.value,
  globalFilter: normalizedFilter.value,
  pagination: pagination.value,
}))

const table = useTable({
  features,
  get data() {
    return props.data ?? []
  },
  get columns() {
    return props.columns ?? []
  },
  state: tableState,
  onSortingChange: (updater) => {
    sorting.value = typeof updater === 'function' ? updater(sorting.value) : updater
  },
  onPaginationChange: (updater) => {
    pagination.value = typeof updater === 'function' ? updater(pagination.value) : updater
  },
})

const filteredRowCount = computed(() => table.getFilteredRowModel().rows.length)
const pageCount = computed(() => table.getPageCount())
const currentPageIndex = computed(() => pagination.value.pageIndex)

const selectedPageSize = computed({
  get: () => pagination.value.pageSize,
  set: (value) => {
    const nextSize = Math.max(1, Number(value) || props.pageSize)
    pagination.value = {
      pageIndex: 0,
      pageSize: nextSize,
    }
  },
})

const visiblePages = computed(() => {
  const total = pageCount.value
  if (total <= 0) return []
  const current = currentPageIndex.value + 1
  const start = Math.max(1, current - sidePage)
  const end = Math.min(total, current + sidePage)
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
    visiblePages.value[visiblePages.value.length - 1] < pageCount.value
)

watch(filter, (nextVal, prevVal) => {
  if (nextVal !== '' && prevVal === '') {
    savedPageIndex.value = pagination.value.pageIndex
    pagination.value = { ...pagination.value, pageIndex: 0 }
  } else if (nextVal === '' && savedPageIndex.value !== null) {
    const target = Math.min(savedPageIndex.value, Math.max(0, pageCount.value - 1))
    pagination.value = { ...pagination.value, pageIndex: target }
    savedPageIndex.value = null
  } else {
    pagination.value = { ...pagination.value, pageIndex: 0 }
  }
})

watch(
  () => [props.data, props.maxPageSize],
  () => {
    pagination.value = {
      pageIndex: 0,
      pageSize:
        props.maxPageSize && props.data.length > 0
          ? props.data.length
          : pagination.value.pageSize,
    }
  }
)

watch(
  () => props.pageSize,
  (nextSize) => {
    if (!props.maxPageSize) {
      pagination.value = { pageIndex: 0, pageSize: nextSize }
    }
  }
)

function replaceUnicode(text) {
  const salabpi = ['ង', 'ញ', 'ប', 'ម', 'យ', 'រ', 'វ']
  const treysab = ['ស', 'ហ', 'អ']
  const chars = salabpi.concat(treysab)
  const vowels = ['ិ', 'ី', 'ឹ', 'ឺ', 'ើ']

  text = text
    .replaceAll('្' + 'ដ', '្ត')
    .replaceAll('ា' + 'ំ', 'ាំ')
    .replaceAll('េ' + 'ី', 'ើ')
    .replaceAll('េ' + 'ា', 'ោ')
    .replaceAll('េ' + 'ះ', 'េះ')
    .replaceAll('ោ' + 'ះ', 'ោះ')
    .replaceAll('េ' + 'ុ' + 'ី', 'ុ' + 'ើ')

  for (const char of chars) {
    for (const vowel of vowels) {
      let replacementSign = ''
      if (salabpi.includes(char)) {
        replacementSign = '៉'
      } else if (treysab.includes(char)) {
        replacementSign = '៊'
      } else {
        continue
      }
      const word = char + 'ុ' + vowel
      const replacement = char + replacementSign + vowel
      text = text.replaceAll(word, replacement)
    }
  }
  return text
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

        <div class="relative w-full sm:w-64">
          <i
            class="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-xs text-slate-400"
          ></i>
          <input
            v-model="filter"
            type="text"
            :placeholder="props.searchPlaceholder"
            class="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-8 pl-9 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#1d5bd6] focus:bg-white focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none"
          />
          <button
            v-if="filter"
            type="button"
            title="Clear search"
            class="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            @click="filter = ''"
          >
            <i class="fa-solid fa-xmark text-xs"></i>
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
              :class="[
                'border-r border-slate-200/70 px-4 py-3 text-[11px] font-bold uppercase tracking-wider last:border-r-0',
                header.column.getCanSort()
                  ? 'cursor-pointer select-none transition-colors hover:bg-slate-100/80 hover:text-slate-900'
                  : '',
              ]"
              @click="header.column.getToggleSortingHandler()?.($event)"
            >
              <div class="inline-flex items-center gap-1.5">
                <FlexRender v-if="!header.isPlaceholder" :header="header" />
                <span v-if="header.column.getCanSort()" class="text-[10px] text-slate-400">
                  <i
                    v-if="header.column.getIsSorted() === 'asc'"
                    class="fa-solid fa-sort-up text-[#1d5bd6]"
                  ></i>
                  <i
                    v-else-if="header.column.getIsSorted() === 'desc'"
                    class="fa-solid fa-sort-down text-[#1d5bd6]"
                  ></i>
                  <i v-else class="fa-solid fa-sort opacity-50"></i>
                </span>
              </div>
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
      v-if="!props.maxPageSize"
      class="flex flex-col gap-3 border-t border-slate-200/80 bg-slate-50/40 px-5 py-3.5 md:flex-row md:items-center md:justify-between"
    >
      <!-- Left: Page Info & Page Size Selector -->
      <div class="flex flex-wrap items-center justify-between gap-3 md:justify-start">
        <span class="text-xs font-medium text-slate-600">
          Page
          <strong class="font-bold text-slate-900">
            {{ pageCount > 0 ? currentPageIndex + 1 : 0 }}
          </strong>
          of
          <strong class="font-bold text-slate-900">{{ pageCount }}</strong>
          &mdash;
          <strong class="font-bold text-slate-900">{{ filteredRowCount }}</strong>
          {{ filteredRowCount !== 1 ? 'results' : 'result' }}
        </span>

        <div class="inline-flex items-center gap-2">
          <label class="text-xs font-medium text-slate-500">Show</label>
          <select
            v-model="selectedPageSize"
            class="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none cursor-pointer"
          >
            <option v-for="size in PAGE_SIZE_OPTIONS" :key="size" :value="size">
              {{ size }}
            </option>
            <option v-if="filteredRowCount > 0" :value="filteredRowCount">Max</option>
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
          :disabled="!table.getCanPreviousPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.setPageIndex(0)"
        >
          <i class="fa-solid fa-angles-left text-[11px]"></i>
        </button>

        <button
          type="button"
          title="Previous page"
          :disabled="!table.getCanPreviousPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.previousPage()"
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
            pageNum - 1 === currentPageIndex
              ? 'border-[#165ef0] bg-[#165ef0] text-white shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
          ]"
          @click="table.setPageIndex(pageNum - 1)"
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
          :disabled="!table.getCanNextPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.nextPage()"
        >
          <i class="fa-solid fa-angle-right text-[11px]"></i>
        </button>

        <button
          type="button"
          title="Last page"
          :disabled="!table.getCanNextPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.setPageIndex(Math.max(0, pageCount - 1))"
        >
          <i class="fa-solid fa-angles-right text-[11px]"></i>
        </button>
      </nav>
    </div>
  </div>
</template>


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

        <div class="relative w-full sm:w-64">
          <i
            class="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-xs text-slate-400"
          ></i>
          <input
            v-model="filter"
            type="text"
            :placeholder="props.searchPlaceholder"
            class="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-8 pl-9 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#1d5bd6] focus:bg-white focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none"
          />
          <button
            v-if="filter"
            type="button"
            title="Clear search"
            class="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            @click="filter = ''"
          >
            <i class="fa-solid fa-xmark text-xs"></i>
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
              :class="[
                'border-r border-slate-200/70 px-4 py-3 text-[11px] font-bold uppercase tracking-wider last:border-r-0',
                header.column.getCanSort()
                  ? 'cursor-pointer select-none transition-colors hover:bg-slate-100/80 hover:text-slate-900'
                  : '',
              ]"
              @click="header.column.getToggleSortingHandler()?.($event)"
            >
              <div class="inline-flex items-center gap-1.5">
                <FlexRender v-if="!header.isPlaceholder" :header="header" />
                <span v-if="header.column.getCanSort()" class="text-[10px] text-slate-400">
                  <i
                    v-if="header.column.getIsSorted() === 'asc'"
                    class="fa-solid fa-sort-up text-[#1d5bd6]"
                  ></i>
                  <i
                    v-else-if="header.column.getIsSorted() === 'desc'"
                    class="fa-solid fa-sort-down text-[#1d5bd6]"
                  ></i>
                  <i v-else class="fa-solid fa-sort opacity-50"></i>
                </span>
              </div>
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
      v-if="!props.maxPageSize"
      class="flex flex-col gap-3 border-t border-slate-200/80 bg-slate-50/40 px-5 py-3.5 md:flex-row md:items-center md:justify-between"
    >
      <!-- Left: Page Info & Page Size Selector -->
      <div class="flex flex-wrap items-center justify-between gap-3 md:justify-start">
        <span class="text-xs font-medium text-slate-600">
          Page
          <strong class="font-bold text-slate-900">
            {{ pageCount > 0 ? currentPageIndex + 1 : 0 }}
          </strong>
          of
          <strong class="font-bold text-slate-900">{{ pageCount }}</strong>
          &mdash;
          <strong class="font-bold text-slate-900">{{ filteredRowCount }}</strong>
          {{ filteredRowCount !== 1 ? 'results' : 'result' }}
        </span>

        <div class="inline-flex items-center gap-2">
          <label class="text-xs font-medium text-slate-500">Show</label>
          <select
            v-model="selectedPageSize"
            class="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition focus:border-[#1d5bd6] focus:ring-2 focus:ring-[#1d5bd6]/20 focus:outline-none cursor-pointer"
          >
            <option v-for="size in PAGE_SIZE_OPTIONS" :key="size" :value="size">
              {{ size }}
            </option>
            <option v-if="filteredRowCount > 0" :value="filteredRowCount">Max</option>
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
          :disabled="!table.getCanPreviousPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.setPageIndex(0)"
        >
          <i class="fa-solid fa-angles-left text-[11px]"></i>
        </button>

        <button
          type="button"
          title="Previous page"
          :disabled="!table.getCanPreviousPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.previousPage()"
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
            pageNum - 1 === currentPageIndex
              ? 'border-[#165ef0] bg-[#165ef0] text-white shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
          ]"
          @click="table.setPageIndex(pageNum - 1)"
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
          :disabled="!table.getCanNextPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.nextPage()"
        >
          <i class="fa-solid fa-angle-right text-[11px]"></i>
        </button>

        <button
          type="button"
          title="Last page"
          :disabled="!table.getCanNextPage()"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          @click="table.setPageIndex(Math.max(0, pageCount - 1))"
        >
          <i class="fa-solid fa-angles-right text-[11px]"></i>
        </button>
      </nav>
    </div>
  </div>
</template>