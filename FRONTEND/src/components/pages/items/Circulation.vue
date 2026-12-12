<script setup>
import { computed, ref } from 'vue'
import BookCard from '@/components/includes/controls/BookCard.vue'

const borrowingCount = ref(75)
const overdueCount = ref(0)

const cards = computed(() => [
  {
    key: 'checkout',
    title: 'ខ្ចីសៀវភៅ',
    subtitle: 'Book Checkout',
    description: 'ស្វែងរកសមាជិក រួចស្កេនសៀវភៅនីមួយៗ។',
    buttonText: 'ចាប់ផ្ដើមខ្ចី',
    icon: 'fa-solid fa-book-open',
    to: '/admin/circulation/checkout',
    variant: 'blue',
    statCount: null,
    statLabel: '',
  },
  {
    key: 'return',
    title: 'សងសៀវភៅ',
    subtitle: 'Check-in / Return',
    description: 'ស្កេន Barcode, RFID ឬលេខកូដសៀវភៅដែលត្រូវសង។',
    buttonText: 'ចាប់ផ្ដើមសង',
    icon: 'fa-solid fa-book-bookmark',
    to: '/admin/circulation/return',
    variant: 'amber',
    statCount: null,
    statLabel: '',
  },
  {
    key: 'borrowing',
    title: 'កំពុងខ្ចី',
    subtitle: 'Borrowing',
    description: 'មើលសៀវភៅកំពុងខ្ចី និងស្វែងរកអ្នកខ្ចី។',
    buttonText: 'មើលបញ្ជីកំពុងខ្ចី',
    icon: 'fa-solid fa-book-open-reader',
    to: '/admin/circulation/borrowing',
    variant: 'emerald',
    statCount: borrowingCount.value,
    statLabel: 'សៀវភៅកំពុងខ្ចី',
  },
  {
    key: 'overdue',
    title: 'ហួសកំណត់',
    subtitle: 'Overdue Book',
    description: 'មើលសៀវភៅហួសថ្ងៃសង និងអ្នកខ្ចី។',
    buttonText: 'មើលបញ្ជីហួសកំណត់',
    icon: 'fa-solid fa-calendar-xmark',
    to: '/admin/circulation/overdue',
    variant: 'rose',
    statCount: overdueCount.value,
    statLabel: 'សៀវភៅហួសកំណត់',
  },
])
</script>

<template>
  <div class="mx-auto max-w-[1280px]">
    <!-- Page Header -->
    <div>
      <h2 class="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
        ខ្ចី / សងសៀវភៅ
      </h2>
      <p class="mt-1 text-xs sm:text-[13px] text-slate-500">
        សូមជ្រើសរើសមុខងារដែលអ្នកចង់ប្រើ។
      </p>
    </div>

    <!-- 2x2 Circulation Cards -->
    <div class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
      <BookCard
        v-for="card in cards"
        :key="card.key"
        :title="card.title"
        :subtitle="card.subtitle"
        :description="card.description"
        :button-text="card.buttonText"
        :icon="card.icon"
        :to="card.to"
        :variant="card.variant"
        :stat-count="card.statCount"
        :stat-label="card.statLabel"
      />
    </div>
  </div>
</template>
