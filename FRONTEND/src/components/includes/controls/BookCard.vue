<script setup>
import { computed } from 'vue'

const VARIANTS = {
  blue: {
    border: 'border-blue-200/80 hover:border-[#0b56b8]/60',
    corner: 'bg-[#dbeafe]/80',
    iconBg: 'bg-[#dbeafe] text-[#0b56b8]',
    accentText: 'text-[#0b56b8]',
    button: 'bg-[#0b56b8] hover:bg-[#084496]',
  },
  amber: {
    border: 'border-amber-300/75 hover:border-[#8a4510]/60',
    corner: 'bg-[#f3e1c8]/85',
    iconBg: 'bg-[#f5e6d3] text-[#8a4510]',
    accentText: 'text-[#8a4510]',
    button: 'bg-[#8a4510] hover:bg-[#6e360c]',
  },
  emerald: {
    border: 'border-emerald-200/85 hover:border-[#0d7a43]/60',
    corner: 'bg-[#d1f2df]/85',
    iconBg: 'bg-[#d8f3e4] text-[#0d7a43]',
    accentText: 'text-[#0d7a43]',
    button: 'bg-[#0d7a43] hover:bg-[#096034]',
  },
  rose: {
    border: 'border-rose-300/80 hover:border-[#b81d24]/70',
    corner: 'bg-[#fad4d8]/85',
    iconBg: 'bg-[#fce0e3] text-[#b81d24]',
    accentText: 'text-[#b81d24]',
    button: 'bg-[#b81d24] hover:bg-[#94151b]',
  },
}

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  buttonText: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: 'fa-solid fa-book',
  },
  to: {
    type: [String, Object],
    default: null,
  },
  variant: {
    type: String,
    default: 'blue',
    validator: (value) => ['blue', 'amber', 'emerald', 'rose'].includes(value),
  },
  statCount: {
    type: [Number, String],
    default: null,
  },
  statLabel: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['action'])

const theme = computed(() => VARIANTS[props.variant] ?? VARIANTS.blue)
</script>

<template>
  <div
    :class="[
      'group relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border bg-white px-6 py-7 sm:px-8 sm:py-8 text-center shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg',
      theme.border,
    ]"
  >
    <!-- Decorative Top-Left Quarter Circle -->
    <div
      :class="[
        'pointer-events-none absolute -top-11 -left-11 h-28 w-28 rounded-full',
        theme.corner,
      ]"
      aria-hidden="true"
    ></div>

    <!-- Card Body -->
    <div class="relative flex flex-col items-center">
      <!-- Icon Circle -->
      <div
        :class="[
          'flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105',
          theme.iconBg,
        ]"
      >
        <i :class="[props.icon, 'text-[26px]']"></i>
      </div>

      <!-- Title & Subtitle -->
      <h3 :class="['mt-4 text-xl font-bold', theme.accentText]">
        {{ props.title }}
      </h3>
      <p v-if="props.subtitle" :class="['mt-0.5 text-xs font-bold', theme.accentText]">
        {{ props.subtitle }}
      </p>

      <!-- Description -->
      <p
        v-if="props.description"
        class="mt-2.5 text-xs sm:text-[12.5px] leading-relaxed text-slate-500"
      >
        {{ props.description }}
      </p>

      <!-- Optional Stat Count -->
      <p
        v-if="props.statCount !== null && props.statCount !== ''"
        :class="['mt-4 text-xs font-bold', theme.accentText]"
      >
        <span class="mr-1 text-[17px] font-extrabold">{{ props.statCount }}</span>
        <span>{{ props.statLabel }}</span>
      </p>
    </div>

    <!-- Full-Width Pill CTA -->
    <RouterLink
      v-if="props.to"
      :to="props.to"
      :class="[
        'relative mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-[13px] font-semibold text-white shadow-xs transition-colors',
        theme.button,
      ]"
    >
      <i class="fa-solid fa-arrow-right text-[11px]"></i>
      <span>{{ props.buttonText }}</span>
    </RouterLink>

    <button
      v-else
      type="button"
      :class="[
        'relative mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-[13px] font-semibold text-white shadow-xs transition-colors cursor-pointer',
        theme.button,
      ]"
      @click="emit('action')"
    >
      <i class="fa-solid fa-arrow-right text-[11px]"></i>
      <span>{{ props.buttonText }}</span>
    </button>
  </div>
</template>
