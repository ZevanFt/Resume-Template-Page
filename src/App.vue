<template>
  <div class="min-h-screen transition-colors duration-300" :class="isDark ? 'bg-brand-dark' : 'bg-brand-light'">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
const { isDark } = useTheme()
</script>
