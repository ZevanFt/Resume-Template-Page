<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
const { isDark } = useTheme()
</script>

<template>
  <footer class="py-12 pt-20" :class="isDark ? 'bg-brand-dark border-t border-brand-gray/20' : 'bg-brand-light border-t border-brand-gray-light'">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 text-center">
      <p class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
        &copy; {{ new Date().getFullYear() }} Zevan Chen. Crafted with care.
      </p>
    </div>
  </footer>
</template>
