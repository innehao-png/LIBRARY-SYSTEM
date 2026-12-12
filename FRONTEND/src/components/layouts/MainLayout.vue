<script setup>
import { ref } from 'vue'
import Navbar from '@/components/includes/Navbar.vue'
import Sidebar from '@/components/includes/Sidebar.vue'

const isSidebarOpen = ref(true)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}
</script>

<template>
  <div class="flex min-h-screen w-full bg-[#f4f6f9]">
    <Sidebar :is-open="isSidebarOpen" @close="isSidebarOpen = false" />

    <div class="flex min-w-0 flex-1 flex-col">
      <Navbar @toggle-sidebar="toggleSidebar" />

      <main class="flex-1 p-5 lg:p-6">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>
