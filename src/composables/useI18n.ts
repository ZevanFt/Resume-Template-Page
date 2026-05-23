import { ref, computed, onMounted } from 'vue'
import zh from '@/data/i18n/zh.json'
import en from '@/data/i18n/en.json'

type Lang = 'zh' | 'en'
const lang = ref<Lang>('zh')

const translations = { zh, en }

export function useI18n() {
  onMounted(() => {
    const saved = localStorage.getItem('lang') as Lang
    if (saved && translations[saved]) {
      lang.value = saved
    }
  })

  const t = computed(() => translations[lang.value])

  const toggleLang = () => {
    lang.value = lang.value === 'zh' ? 'en' : 'zh'
    localStorage.setItem('lang', lang.value)
  }

  return { lang, t, toggleLang }
}
