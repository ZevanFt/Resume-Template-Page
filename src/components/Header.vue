<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'
import { Sun, Moon, Menu, X } from 'lucide-vue-next'
import { useRoute } from 'vue-router'

const { t, toggleLang, lang } = useI18n()
const { isDark, toggleTheme } = useTheme()
const route = useRoute()
const mobileMenuOpen = ref(false)
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md"
    :class="isDark ? 'bg-brand-dark/80 border-b border-brand-gray/20' : 'bg-brand-light/80 border-b border-brand-gray-light'"
  >
    <nav class="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
      <router-link to="/" class="font-heading text-xl sm:text-2xl font-bold text-brand-orange tracking-tight">
        Zevan
      </router-link>

      <div class="hidden sm:flex items-center gap-6">
        <router-link
          to="/"
          class="font-body text-sm transition-colors duration-200 hover:text-brand-orange"
          :class="[
            route.path === '/' ? 'text-brand-orange font-semibold' : (isDark ? 'text-brand-gray' : 'text-brand-dark/60')
          ]"
        >
          {{ t.nav.home }}
        </router-link>

        <router-link
          to="/blog"
          class="font-body text-sm transition-colors duration-200 hover:text-brand-orange"
          :class="[
            route.path.startsWith('/blog') ? 'text-brand-orange font-semibold' : (isDark ? 'text-brand-gray' : 'text-brand-dark/60')
          ]"
        >
          {{ t.nav.blog }}
        </router-link>

        <button
          @click="toggleTheme"
          class="p-2 rounded-full transition-all duration-200 hover:bg-brand-orange/10"
          :aria-label="isDark ? t.common.theme.light : t.common.theme.dark"
        >
          <Sun v-if="isDark" class="w-5 h-5 text-brand-orange" />
          <Moon v-else class="w-5 h-5 text-brand-dark" />
        </button>

        <button
          @click="toggleLang"
          class="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-sans-cn"
        >
          {{ lang === 'zh' ? 'EN' : '中文' }}
        </button>
      </div>

      <button
        @click="mobileMenuOpen = !mobileMenuOpen"
        class="sm:hidden p-2 rounded-full transition-all duration-200"
        :class="isDark ? 'text-brand-gray hover:bg-brand-gray/10' : 'text-brand-dark/60 hover:bg-brand-dark/5'"
      >
        <Menu v-if="!mobileMenuOpen" class="w-5 h-5" />
        <X v-else class="w-5 h-5" />
      </button>
    </nav>

    <div
      v-if="mobileMenuOpen"
      class="sm:hidden absolute top-full left-0 right-0 transition-all duration-300"
      :class="isDark ? 'bg-brand-dark border-b border-brand-gray/20' : 'bg-brand-light border-b border-brand-gray-light'"
    >
      <div class="flex flex-col p-4 gap-3">
        <router-link
          to="/"
          class="font-body text-sm py-2 transition-colors hover:text-brand-orange"
          :class="[
            route.path === '/' ? 'text-brand-orange font-semibold' : (isDark ? 'text-brand-gray' : 'text-brand-dark/60')
          ]"
          @click="mobileMenuOpen = false"
        >
          {{ t.nav.home }}
        </router-link>

        <router-link
          to="/blog"
          class="font-body text-sm py-2 transition-colors hover:text-brand-orange"
          :class="[
            route.path.startsWith('/blog') ? 'text-brand-orange font-semibold' : (isDark ? 'text-brand-gray' : 'text-brand-dark/60')
          ]"
          @click="mobileMenuOpen = false"
        >
          {{ t.nav.blog }}
        </router-link>

        <div class="flex items-center gap-3 pt-2 border-t" :class="isDark ? 'border-brand-gray/20' : 'border-brand-gray-light'">
          <button
            @click="toggleTheme"
            class="flex items-center gap-2 font-body text-sm"
            :class="isDark ? 'text-brand-gray' : 'text-brand-dark/60'"
          >
            <Sun v-if="isDark" class="w-4 h-4 text-brand-orange" />
            <Moon v-else class="w-4 h-4" />
            {{ isDark ? t.common.theme.light : t.common.theme.dark }}
          </button>

          <button
            @click="toggleLang"
            class="px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-sans-cn"
          >
            {{ lang === 'zh' ? 'EN' : '中文' }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
