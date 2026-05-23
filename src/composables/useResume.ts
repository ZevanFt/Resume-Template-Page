import { ref, onMounted } from 'vue'
import type { ResumeData } from '@/types'
import resumeZh from '@/data/resume.zh.json'
import resumeEn from '@/data/resume.en.json'

export function useResumeData(lang: 'zh' | 'en') {
  const data = ref<ResumeData>(lang === 'zh' ? resumeZh as unknown as ResumeData : resumeEn as unknown as ResumeData)

  onMounted(() => {
    data.value = lang === 'zh' ? resumeZh as unknown as ResumeData : resumeEn as unknown as ResumeData
  })

  return data
}
