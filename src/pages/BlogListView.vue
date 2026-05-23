<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'
import { ArrowLeft, Calendar, Tag } from 'lucide-vue-next'

const { t, lang } = useI18n()
const { isDark } = useTheme()

const posts = ref<any[]>([])

const importMarkdowns = async () => {
  const modules = import.meta.glob('@/public/blog/*.md', { as: 'raw', eager: true })
  const imported: any[] = []

  for (const path in modules) {
    const raw = modules[path]
    const name = path.split('/').pop()?.replace('.md', '') || ''

    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
    if (match) {
      const frontmatter = match[1]
      const content = match[2]
      const titleMatch = frontmatter.match(/title:\s*(.+)/)
      const dateMatch = frontmatter.match(/date:\s*(.+)/)
      const categoryMatch = frontmatter.match(/category:\s*(.+)/)
      const tagsMatch = frontmatter.match(/tags:\s*\[([^\]]*)\]/)
      const summaryMatch = frontmatter.match(/summary:\s*(.+)/)

      imported.push({
        slug: name,
        title: titleMatch?.[1]?.trim() || 'Untitled',
        date: dateMatch?.[1]?.trim() || '',
        category: categoryMatch?.[1]?.trim() || '',
        tags: tagsMatch?.[1]?.split(',').map((t: string) => t.trim()) || [],
        summary: summaryMatch?.[1]?.trim() || '',
        content: content.trim(),
      })
    }
  }

  posts.value = imported.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

importMarkdowns()
</script>

<template>
  <div class="min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-6" :class="isDark ? 'bg-brand-dark' : 'bg-brand-light'">
    <div class="max-w-4xl mx-auto">
      <router-link
        to="/"
        class="inline-flex items-center gap-2 mb-8 sm:mb-12 font-body text-xs sm:text-sm transition-colors hover:text-brand-orange"
        :class="isDark ? 'text-brand-gray' : 'text-brand-dark/60'"
      >
        <ArrowLeft class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        {{ t.blog.backToList }}
      </router-link>

      <h1 class="font-heading text-2xl sm:text-4xl font-bold mb-8 sm:mb-12" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
        {{ t.blog.title }}
        <span class="block w-10 sm:w-12 h-1 bg-brand-orange mt-3 sm:mt-4 rounded-full" />
      </h1>

      <div v-if="posts.length === 0" class="text-center py-16 sm:py-20">
        <p class="font-body text-base sm:text-lg" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
          {{ t.blog.noPosts }}
        </p>
      </div>

      <div v-else class="space-y-4 sm:space-y-6">
        <article
          v-for="post in posts"
          :key="post.slug"
          class="p-5 sm:p-8 rounded-2xl transition-all duration-300 hover:shadow-lg cursor-pointer group"
          :class="isDark ? 'bg-brand-dark/50 hover:border-brand-orange/30 border border-brand-gray/20' : 'bg-white hover:shadow-brand-orange/10'"
          @click="$router.push(`/blog/${post.slug}`)"
        >
          <div class="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
            <span class="flex items-center gap-1 font-body text-[10px] sm:text-xs" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
              <Calendar class="w-3 h-3" />
              {{ post.date }}
            </span>
            <span class="font-body text-[10px] sm:text-xs px-2 py-0.5 rounded-full" :class="isDark ? 'bg-brand-orange/10 text-brand-orange' : 'bg-brand-orange/10 text-brand-orange'">
              {{ post.category }}
            </span>
          </div>

          <h2 class="font-heading text-base sm:text-xl font-semibold mb-2 sm:mb-3 transition-colors group-hover:text-brand-orange" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
            {{ post.title }}
          </h2>

          <p class="font-body text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-2" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/60'">
            {{ post.summary }}
          </p>

          <div class="flex flex-wrap gap-1.5 sm:gap-2">
            <span
              v-for="tag in post.tags"
              :key="tag"
              class="flex items-center gap-1 font-body text-[10px] sm:text-xs"
              :class="isDark ? 'text-brand-gray' : 'text-brand-dark/40'"
            >
              <Tag class="w-3 h-3" />
              {{ tag }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>
