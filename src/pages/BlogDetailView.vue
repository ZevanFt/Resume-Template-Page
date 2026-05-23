<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { ArrowLeft, Calendar, ArrowUp } from 'lucide-vue-next'
import { marked } from 'marked'
import hljs from 'highlight.js/lib/core'
import 'highlight.js/styles/github-dark.css'

const route = useRoute()
const router = useRouter()
const { isDark } = useTheme()

const post = ref<any>(null)
const showBackToTop = ref(false)

onMounted(async () => {
  const slug = route.params.slug as string
  try {
    const module = await import(`@/public/blog/${slug}.md?raw`)
    const raw = module.default

    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
    if (match) {
      const frontmatter = match[1]
      const content = match[2]

      const titleMatch = frontmatter.match(/title:\s*(.+)/)
      const dateMatch = frontmatter.match(/date:\s*(.+)/)
      const categoryMatch = frontmatter.match(/category:\s*(.+)/)
      const tagsMatch = frontmatter.match(/tags:\s*\[([^\]]*)\]/)
      const summaryMatch = frontmatter.match(/summary:\s*(.+)/)

      const mdContent = await marked(content.trim())

      post.value = {
        title: titleMatch?.[1]?.trim() || 'Untitled',
        date: dateMatch?.[1]?.trim() || '',
        category: categoryMatch?.[1]?.trim() || '',
        tags: tagsMatch?.[1]?.split(',').map((t: string) => t.trim()) || [],
        summary: summaryMatch?.[1]?.trim() || '',
        content: mdContent,
      }
    }
  } catch (e) {
    console.error('Failed to load post:', e)
  }

  window.addEventListener('scroll', () => {
    showBackToTop.value = window.scrollY > 400
  })
})

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div v-if="post" class="min-h-screen pt-24 pb-20 px-6" :class="isDark ? 'bg-brand-dark' : 'bg-brand-light'">
    <div class="max-w-3xl mx-auto">
      <router-link
        to="/blog"
        class="inline-flex items-center gap-2 mb-8 font-body text-sm transition-colors hover:text-brand-orange"
        :class="isDark ? 'text-brand-gray' : 'text-brand-dark/60'"
      >
        <ArrowLeft class="w-4 h-4" />
        返回列表
      </router-link>

      <header class="mb-12">
        <h1 class="font-heading text-3xl md:text-4xl font-bold mb-6" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
          {{ post.title }}
        </h1>
        <div class="flex flex-wrap items-center gap-4">
          <span class="flex items-center gap-1 font-body text-xs" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
            <Calendar class="w-3 h-3" />
            {{ post.date }}
          </span>
          <span class="font-body text-xs px-3 py-1 rounded-full" :class="isDark ? 'bg-brand-orange/10 text-brand-orange' : 'bg-brand-orange/10 text-brand-orange'">
            {{ post.category }}
          </span>
          <span v-for="tag in post.tags" :key="tag" class="font-body text-xs px-2 py-1 rounded-full" :class="isDark ? 'bg-brand-gray/10 text-brand-gray' : 'bg-brand-gray-light text-brand-dark/50'">
            {{ tag }}
          </span>
        </div>
      </header>

      <article
        class="prose max-w-none font-body leading-relaxed"
        :class="isDark ? 'text-brand-gray' : 'text-brand-dark/80'"
        v-html="post.content"
      />
    </div>

    <button
      v-if="showBackToTop"
      @click="scrollToTop"
      class="fixed bottom-8 right-8 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 bg-brand-orange text-white"
    >
      <ArrowUp class="w-5 h-5" />
    </button>
  </div>

  <div v-else class="min-h-screen pt-24 pb-20 px-6 flex items-center justify-center" :class="isDark ? 'bg-brand-dark' : 'bg-brand-light'">
    <p class="font-body text-lg" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
      文章未找到
    </p>
  </div>
</template>
