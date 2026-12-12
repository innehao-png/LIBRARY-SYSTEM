<script setup>
import { computed, ref } from 'vue'

const isOpen = defineModel('open', { type: Boolean, default: true })

const activeService = ref('register')

const services = {
  register: {
    key: 'register',
    label: 'ចុះឈ្មោះសមាជិក',
    icon: 'fa-solid fa-user-plus',
    heading: 'ចុះឈ្មោះសមាជិក',
    description: 'ស្កេនកូដ QR ដើម្បីចុះឈ្មោះសមាជិកបណ្ណាល័យ វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា។',
    seed: 17,
  },
  catalog: {
    key: 'catalog',
    label: 'គេហទំព័របណ្ណាល័យ',
    icon: 'fa-solid fa-globe',
    heading: 'គេហទំព័របណ្ណាល័យ',
    description: 'ស្កេនកូដ QR ដើម្បីស្វែងរកសៀវភៅ និងមើលព័ត៌មានបណ្ណាល័យតាមទូរស័ព្ទ។',
    seed: 43,
  },
}

const currentService = computed(() => services[activeService.value])

// Deterministic sample QR matrix (21x21) so QR renders crisply offline without external URLs
const qrCells = computed(() => {
  const size = 21
  const seed = currentService.value.seed
  const cells = []

  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7)

  const isFinderFilled = (r, c) => {
    const lr = r >= size - 7 ? r - (size - 7) : r
    const lc = c >= size - 7 ? c - (size - 7) : c
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true
    return false
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let filled = false
      if (isFinder(r, c)) {
        filled = isFinderFilled(r, c)
      } else if (
        (r === 7 && c < 8) ||
        (c === 7 && r < 8) ||
        (r === 7 && c >= size - 8) ||
        (c === size - 8 && r < 8) ||
        (r === size - 8 && c < 8) ||
        (c === 7 && r >= size - 8)
      ) {
        filled = false
      } else {
        const hash = ((r * 31 + c * 17 + seed * 13 + r * c * 7) % 11 + 11) % 11
        filled = hash < 5
      }
      if (filled) {
        cells.push({ r, c })
      }
    }
  }
  return cells
})
</script>

<template>
  <div class="flex items-center justify-end">
    <!-- Collapsible QR Service Card -->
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
          <div>
            <h3 class="text-xs font-bold text-slate-900">សេវា QR</h3>
            <p class="text-[10px] text-slate-400">ជ្រើសរើសសេវា រួចស្កេន</p>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            @click="isOpen = false"
          >
            <span>បិទ</span>
          </button>
        </div>

        <!-- Service Switcher Buttons -->
        <div class="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            :class="[
              'flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer',
              activeService === 'register'
                ? 'border-[#165ef0] bg-[#eef4ff] text-[#165ef0]'
                : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100',
            ]"
            @click="activeService = 'register'"
          >
            <span
              :class="[
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px]',
                activeService === 'register'
                  ? 'bg-[#165ef0] text-white'
                  : 'bg-slate-200 text-slate-600',
              ]"
            >
              <i :class="services.register.icon"></i>
            </span>
            <span class="text-[10.5px] font-bold leading-tight">
              {{ services.register.label }}
            </span>
          </button>

          <button
            type="button"
            :class="[
              'flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer',
              activeService === 'catalog'
                ? 'border-[#165ef0] bg-[#eef4ff] text-[#165ef0]'
                : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100',
            ]"
            @click="activeService = 'catalog'"
          >
            <span
              :class="[
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px]',
                activeService === 'catalog'
                  ? 'bg-[#165ef0] text-white'
                  : 'bg-slate-200 text-slate-600',
              ]"
            >
              <i :class="services.catalog.icon"></i>
            </span>
            <span class="text-[10.5px] font-bold leading-tight">
              {{ services.catalog.label }}
            </span>
          </button>
        </div>

        <!-- QR Code Box -->
        <div class="mt-3.5 flex flex-col items-center">
          <div
            class="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs"
          >
            <svg
              viewBox="0 0 21 21"
              class="h-36 w-36 text-slate-900"
              shape-rendering="crispEdges"
              role="img"
              :aria-label="currentService.heading"
            >
              <rect width="21" height="21" fill="white" />
              <rect
                v-for="cell in qrCells"
                :key="`${cell.r}-${cell.c}`"
                :x="cell.c"
                :y="cell.r"
                width="1"
                height="1"
                fill="currentColor"
              />
            </svg>
          </div>

          <p class="mt-3 text-xs font-bold text-slate-800">
            {{ currentService.heading }}
          </p>
          <p class="mt-1 text-center text-[10.5px] leading-relaxed text-slate-500">
            {{ currentService.description }}
          </p>
        </div>
      </div>
    </Transition>

    <!-- Right-Edge Vertical Toggle Tab -->
    <button
      type="button"
      :title="isOpen ? 'បិទសេវា QR' : 'បើកសេវា QR'"
      class="flex w-9 flex-col items-center justify-center gap-1.5 rounded-l-xl bg-[#165ef0] py-3 text-white shadow-md transition hover:bg-[#114cc9] cursor-pointer"
      @click="isOpen = !isOpen"
    >
      <i class="fa-solid fa-qrcode text-xs"></i>
      <span class="text-[10px] font-bold leading-tight">QR</span>
      <i
        :class="[
          'fa-solid text-[9px] opacity-85',
          isOpen ? 'fa-chevron-right' : 'fa-chevron-left',
        ]"
      ></i>
    </button>
  </div>
</template>
