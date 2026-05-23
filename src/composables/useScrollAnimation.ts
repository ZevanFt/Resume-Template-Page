import { ref } from 'vue'

const sections = ref<Set<string>>(new Set())

export function useScrollAnimation() {
  const observe = (el: HTMLElement) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            sections.value.add(entry.target.id)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
  }

  return { sections, observe }
}
