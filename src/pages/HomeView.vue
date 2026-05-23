<script setup lang="ts">
import { onMounted, watch, ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'
import { ChevronDown, Mail, Calendar, Award, BookOpen, Briefcase, User, Menu, X } from 'lucide-vue-next'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import resumeZh from '@/data/resume.zh.json'
import resumeEn from '@/data/resume.en.json'

const { t, lang } = useI18n()
const { isDark } = useTheme()
const { sections, observe } = useScrollAnimation()
const mobileMenuOpen = ref(false)

const resumeData = ref<any>(lang.value === 'zh' ? resumeZh : resumeEn)

watch(lang, () => {
  resumeData.value = lang.value === 'zh' ? resumeZh : resumeEn
  mobileMenuOpen.value = false
})

onMounted(() => {
  document.querySelectorAll('[data-animate]').forEach((el) => {
    observe(el as HTMLElement)
  })
})

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  mobileMenuOpen.value = false
}
</script>

<template>
  <div v-if="resumeData">
    <!-- Hero Section -->
    <section
      class="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6"
      :class="isDark ? 'bg-brand-dark' : 'bg-brand-light'"
    >
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-20 -right-20 w-60 h-60 sm:w-80 sm:h-80 rounded-full" :class="isDark ? 'bg-brand-orange/5' : 'bg-brand-orange/10'" />
        <div class="absolute -bottom-20 -left-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full" :class="isDark ? 'bg-brand-blue/5' : 'bg-brand-blue/10'" />
      </div>

      <div class="relative z-10 text-center max-w-3xl animate-fade-in">
        <div class="mb-6 sm:mb-8">
          <div
            class="w-20 h-20 sm:w-28 sm:h-28 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center"
            :class="isDark ? 'bg-brand-dark/50 border-2 border-brand-orange/30' : 'bg-brand-light border-2 border-brand-orange/20 shadow-lg shadow-brand-orange/10'"
          >
            <User class="w-10 h-10 sm:w-12 sm:h-12" :class="isDark ? 'text-brand-orange' : 'text-brand-orange'" />
          </div>
          <h1 class="font-heading text-3xl sm:text-5xl md:text-6xl font-bold mb-1.5 sm:mb-2 tracking-tight" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
            {{ resumeData.basic.name }}
          </h1>
          <p class="font-body text-[10px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-5" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/40'">
            {{ lang === 'zh' ? '求职意向' : 'Job Intention' }}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span
              v-for="(job, i) in resumeData.basic.jobIntention"
              :key="i"
              class="font-body text-[10px] sm:text-xs px-3 sm:px-5 py-1 sm:py-1.5 rounded-full transition-all duration-200 hover:scale-105 cursor-default"
              :class="[
                isDark
                  ? i % 2 === 0
                    ? 'bg-brand-orange/10 text-brand-orange border border-brand-orange/30'
                    : i % 3 === 0
                      ? 'bg-brand-green/10 text-brand-green border border-brand-green/30'
                      : 'bg-brand-blue/10 text-brand-blue border border-brand-blue/30'
                  : i % 2 === 0
                    ? 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20'
                    : i % 3 === 0
                      ? 'bg-brand-green/10 text-brand-green border border-brand-green/20'
                      : 'bg-brand-blue/10 text-brand-blue border border-brand-blue/20'
              ]"
            >
              {{ job }}
            </span>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8">
          <a :href="'mailto:' + resumeData.basic.email" class="flex items-center gap-2 transition-colors hover:text-brand-orange" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/60'">
            <Mail class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange" />
            <span class="font-body text-xs sm:text-sm">{{ resumeData.basic.email }}</span>
          </a>
        </div>

        <div class="mt-8 sm:mt-12 animate-bounce-down">
          <button
            @click="scrollToSection('about')"
            class="p-2 sm:p-3 rounded-full transition-all duration-200 hover:bg-brand-orange/10"
            :class="isDark ? 'text-brand-gray hover:text-brand-orange' : 'text-brand-dark/40 hover:text-brand-orange'"
          >
            <ChevronDown class="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section
      id="about"
      data-animate
      class="py-12 sm:py-20 px-4 sm:px-6"
      :class="[
        isDark ? 'bg-brand-dark' : 'bg-brand-light',
        sections.has('about') ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
      ]"
    >
      <div class="max-w-6xl mx-auto">
        <h2 class="font-heading text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-16" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
          {{ t.sections.about }}
          <span class="block w-10 sm:w-12 h-1 bg-brand-orange mx-auto mt-3 sm:mt-4 rounded-full" />
        </h2>

        <div class="grid md:grid-cols-2 gap-8 sm:gap-12">
          <div class="space-y-3 sm:space-y-4">
            <h3 class="font-heading text-base sm:text-lg font-semibold mb-4 sm:mb-6" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.about.info }}</h3>

            <div class="space-y-2 sm:space-y-3">
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0" />
                <span class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                  <strong :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.about.party }}：</strong>—
                </span>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0" />
                <span class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                  <strong :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.about.birth }}：</strong>—
                </span>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0" />
                <span class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                  <strong :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.about.location }}：</strong>—
                </span>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0" />
                <span class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                  <strong :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.about.phone }}：</strong>—
                </span>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0" />
                <span class="font-body text-xs sm:text-sm break-all" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                  <strong :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.about.email }}：</strong>{{ resumeData.basic.email }}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="font-heading text-base sm:text-lg font-semibold mb-3 sm:mb-4" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.about.evaluation }}</h3>
            <div class="space-y-2 sm:space-y-3">
              <p v-for="(item, i) in resumeData.basic.selfEvaluation" :key="i" class="font-body text-xs sm:text-sm leading-relaxed flex items-start gap-2" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                <span class="text-brand-orange font-semibold flex-shrink-0 text-xs sm:text-sm">{{ ['①', '②', '③', '④', '⑤'][i] }}</span>
                <span>{{ item }}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Education Section -->
    <section
      id="education"
      data-animate
      class="py-12 sm:py-20 px-4 sm:px-6"
      :class="[
        isDark ? 'bg-brand-dark' : 'bg-brand-gray-light/30',
        sections.has('education') ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
      ]"
    >
      <div class="max-w-6xl mx-auto">
        <h2 class="font-heading text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-16" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
          {{ t.sections.education }}
          <span class="block w-10 sm:w-12 h-1 bg-brand-orange mx-auto mt-3 sm:mt-4 rounded-full" />
        </h2>

        <div class="max-w-4xl mx-auto">
          <div
            class="p-6 sm:p-10 rounded-2xl transition-all duration-300 hover:shadow-lg"
            :class="isDark ? 'bg-brand-dark border border-brand-gray/20 hover:border-brand-orange/30' : 'bg-white hover:shadow-brand-orange/10'"
          >
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-3">
              <div>
                <h3 class="font-heading text-xl sm:text-2xl font-semibold mb-1.5 sm:mb-2" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
                  {{ resumeData.education[0].school }}
                </h3>
                <p class="font-body text-sm sm:text-base" :class="isDark ? 'text-brand-orange' : 'text-brand-orange'">
                  {{ resumeData.education[0].degree }} · {{ resumeData.education[0].major }}
                </p>
              </div>
              <span class="font-body text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5 rounded-full self-start" :class="isDark ? 'bg-brand-green/20 text-brand-green' : 'bg-brand-green/10 text-brand-green'">
                {{ resumeData.education[0].gpa }}
              </span>
            </div>

            <div class="flex items-center gap-2 mb-4 sm:mb-6" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
              <Calendar class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span class="font-body text-xs sm:text-sm">{{ resumeData.education[0].startDate }} - {{ resumeData.education[0].endDate }}</span>
            </div>

            <div class="mt-4 sm:mt-6">
              <p class="font-body text-xs sm:text-sm font-semibold mb-2 sm:mb-3" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ t.education.courses }}</p>
              <div class="flex flex-wrap gap-1.5 sm:gap-2">
                <span
                  v-for="(course, i) in resumeData.education[0].courses"
                  :key="i"
                  class="font-body text-[10px] sm:text-sm px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full"
                  :class="isDark ? 'bg-brand-gray/10 text-brand-gray' : 'bg-brand-gray-light text-brand-dark/60'"
                >
                  {{ course }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience Section -->
    <section
      id="experience"
      data-animate
      class="py-12 sm:py-20 px-4 sm:px-6"
      :class="[
        isDark ? 'bg-brand-dark' : 'bg-brand-light',
        sections.has('experience') ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
      ]"
    >
      <div class="max-w-6xl mx-auto">
        <h2 class="font-heading text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-16" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
          {{ t.sections.experience }}
          <span class="block w-10 sm:w-12 h-1 bg-brand-orange mx-auto mt-3 sm:mt-4 rounded-full" />
        </h2>

        <!-- Work Experience -->
        <div class="max-w-3xl mx-auto mb-12 sm:mb-16">
          <h3 class="font-heading text-lg sm:text-xl font-semibold mb-6 sm:mb-8 flex items-center gap-2" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
            <Briefcase class="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />
            {{ t.experience.work }}
          </h3>

          <div
            v-for="(exp, i) in resumeData.workExperience"
            :key="i"
            class="relative pl-6 sm:pl-8 pb-6 sm:pb-8 border-l-2"
            :class="isDark ? 'border-brand-orange/30' : 'border-brand-orange/40'"
          >
            <div class="absolute -left-[7px] sm:-left-[9px] top-0 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-brand-orange" />

            <div
              class="p-4 sm:p-6 rounded-xl"
              :class="isDark ? 'bg-brand-dark/50' : 'bg-brand-gray-light/30'"
            >
              <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-1 sm:gap-0">
                <div>
                  <h4 class="font-heading text-base sm:text-lg font-semibold" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ exp.company }}</h4>
                  <p class="font-body text-xs sm:text-sm text-brand-orange">{{ exp.title }}</p>
                </div>
                <span class="font-body text-[10px] sm:text-xs whitespace-nowrap sm:ml-4" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
                  {{ exp.startDate }} - {{ exp.endDate === '至今' ? t.experience.present : exp.endDate }}
                </span>
              </div>
              <ul class="space-y-2 mt-3 sm:mt-4">
                <li v-for="(desc, j) in exp.description" :key="j" class="font-body text-xs sm:text-sm leading-relaxed flex gap-2" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                  <span class="text-brand-orange flex-shrink-0 mt-1">◆</span>
                  <span>{{ desc.replace(/^②|③/g, '') }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Internships -->
        <div class="max-w-3xl mx-auto">
          <h3 class="font-heading text-lg sm:text-xl font-semibold mb-6 sm:mb-8 flex items-center gap-2" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
            <BookOpen class="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />
            {{ t.experience.internship }}
          </h3>

          <div
            v-for="(intern, i) in resumeData.internships"
            :key="i"
            class="relative pl-6 sm:pl-8 pb-6 sm:pb-8 border-l-2"
            :class="isDark ? 'border-brand-blue/30' : 'border-brand-blue/40'"
          >
            <div class="absolute -left-[7px] sm:-left-[9px] top-0 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-brand-blue" />

            <div
              class="p-4 sm:p-6 rounded-xl"
              :class="isDark ? 'bg-brand-dark/50' : 'bg-brand-gray-light/30'"
            >
              <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-1 sm:gap-0">
                <div>
                  <h4 class="font-heading text-base sm:text-lg font-semibold" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">{{ intern.company }}</h4>
                  <p class="font-body text-xs sm:text-sm text-brand-blue">{{ intern.title }}</p>
                </div>
                <span class="font-body text-[10px] sm:text-xs whitespace-nowrap sm:ml-4" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">
                  {{ intern.startDate }}{{ intern.startDate === intern.endDate ? '' : ' - ' + intern.endDate }}
                </span>
              </div>
              <ul v-if="intern.description && intern.description.length > 0" class="space-y-2 mt-3 sm:mt-4">
                <li v-for="(desc, j) in intern.description" :key="j" class="font-body text-xs sm:text-sm leading-relaxed flex gap-2" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                  <span class="text-brand-blue flex-shrink-0 mt-1">◆</span>
                  <span>{{ desc }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills Section -->
    <section
      id="skills"
      data-animate
      class="py-12 sm:py-20 px-4 sm:px-6"
      :class="[
        isDark ? 'bg-brand-dark' : 'bg-brand-gray-light/30',
        sections.has('skills') ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
      ]"
    >
      <div class="max-w-6xl mx-auto">
        <h2 class="font-heading text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-16" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
          {{ t.sections.skills }}
          <span class="block w-10 sm:w-12 h-1 bg-brand-orange mx-auto mt-3 sm:mt-4 rounded-full" />
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          <div
            class="p-4 sm:p-6 rounded-2xl"
            :class="isDark ? 'bg-brand-dark border border-brand-gray/20' : 'bg-white shadow-sm'"
          >
            <h3 class="font-heading text-xs sm:text-sm font-semibold mb-3 sm:mb-4 text-brand-orange">{{ t.skills.certifications }}</h3>
            <div class="space-y-1.5 sm:space-y-2">
              <p v-for="(cert, i) in resumeData.skills.certs" :key="i" class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                <span class="text-brand-orange mr-2">◆</span>{{ cert }}
              </p>
            </div>
          </div>

          <div
            class="p-4 sm:p-6 rounded-2xl"
            :class="isDark ? 'bg-brand-dark border border-brand-gray/20' : 'bg-white shadow-sm'"
          >
            <h3 class="font-heading text-xs sm:text-sm font-semibold mb-3 sm:mb-4 text-brand-orange">{{ t.skills.engineeringTools }}</h3>
            <div class="space-y-1.5 sm:space-y-2">
              <p v-for="(tool, i) in resumeData.skills.tools" :key="i" class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                <span class="text-brand-orange mr-2">◆</span>{{ tool }}
              </p>
            </div>
          </div>

          <div
            class="p-4 sm:p-6 rounded-2xl"
            :class="isDark ? 'bg-brand-dark border border-brand-gray/20' : 'bg-white shadow-sm'"
          >
            <h3 class="font-heading text-xs sm:text-sm font-semibold mb-3 sm:mb-4 text-brand-orange">{{ t.skills.officeSoftware }}</h3>
            <div class="space-y-1.5 sm:space-y-2">
              <p v-for="(office, i) in resumeData.skills.office" :key="i" class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                <span class="text-brand-orange mr-2">◆</span>{{ office }}
              </p>
            </div>
          </div>

          <div
            class="p-4 sm:p-6 rounded-2xl"
            :class="isDark ? 'bg-brand-dark border border-brand-gray/20' : 'bg-white shadow-sm'"
          >
            <h3 class="font-heading text-xs sm:text-sm font-semibold mb-3 sm:mb-4 text-brand-orange">{{ t.skills.programming }}</h3>
            <div class="space-y-1.5 sm:space-y-2">
              <p v-for="(prog, i) in resumeData.skills.programming" :key="i" class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">
                <span class="text-brand-orange mr-2">◆</span>{{ prog }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Achievements Section -->
    <section
      id="achievements"
      data-animate
      class="py-12 sm:py-20 px-4 sm:px-6"
      :class="[
        isDark ? 'bg-brand-dark' : 'bg-brand-light',
        sections.has('achievements') ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
      ]"
    >
      <div class="max-w-6xl mx-auto">
        <h2 class="font-heading text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-16" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
          {{ t.sections.achievements }}
          <span class="block w-10 sm:w-12 h-1 bg-brand-orange mx-auto mt-3 sm:mt-4 rounded-full" />
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 max-w-5xl mx-auto">
          <!-- Patents -->
          <div>
            <h3 class="font-heading text-base sm:text-lg font-semibold mb-4 sm:mb-6 flex items-center gap-2" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
              <Award class="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />
              {{ t.achievements.patents }}
            </h3>
            <div class="space-y-2 sm:space-y-3">
              <div
                v-for="(patent, i) in resumeData.patents"
                :key="i"
                class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 p-3 sm:p-4 rounded-xl"
                :class="isDark ? 'bg-brand-dark/50' : 'bg-brand-gray-light/30'"
              >
                <span class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">{{ patent.title }}</span>
                <span class="font-body text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full self-start sm:self-auto" :class="isDark ? 'bg-brand-green/20 text-brand-green' : 'bg-brand-green/10 text-brand-green'">
                  {{ patent.status === '已授权' || patent.status === 'Granted' ? t.achievements.granted : t.achievements.published }}
                </span>
              </div>
            </div>

            <h3 class="font-heading text-base sm:text-lg font-semibold mb-3 sm:mb-4 mt-6 sm:mt-8 flex items-center gap-2" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
              <BookOpen class="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />
              {{ t.achievements.copyrights }}
            </h3>
            <div
              v-for="(sw, i) in resumeData.softwareCopyrights"
              :key="i"
              class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 p-3 sm:p-4 rounded-xl"
              :class="isDark ? 'bg-brand-dark/50' : 'bg-brand-gray-light/30'"
            >
              <span class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">{{ sw.title }}</span>
              <span class="font-body text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full self-start sm:self-auto" :class="isDark ? 'bg-brand-green/20 text-brand-green' : 'bg-brand-green/10 text-brand-green'">
                {{ t.achievements.granted }}
              </span>
            </div>
          </div>

          <!-- Competitions -->
          <div>
            <h3 class="font-heading text-base sm:text-lg font-semibold mb-4 sm:mb-6 flex items-center gap-2" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
              <Award class="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />
              {{ t.achievements.competitions }}
            </h3>
            <div class="space-y-2 sm:space-y-3">
              <div
                v-for="(comp, i) in resumeData.competitions"
                :key="i"
                class="p-3 sm:p-4 rounded-xl flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-0"
                :class="isDark ? 'bg-brand-dark/50' : 'bg-brand-gray-light/30'"
              >
                <div class="flex-1">
                  <p class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">{{ comp.title }}</p>
                </div>
                <span class="font-body text-[10px] sm:text-xs whitespace-nowrap sm:ml-4 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-semibold self-start sm:self-auto" :class="isDark ? 'bg-brand-orange/10 text-brand-orange' : 'bg-brand-orange/10 text-brand-orange'">
                  {{ comp.level }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Honors Section -->
    <section
      id="honors"
      data-animate
      class="py-12 sm:py-20 px-4 sm:px-6"
      :class="[
        isDark ? 'bg-brand-dark' : 'bg-brand-gray-light/30',
        sections.has('honors') ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
      ]"
    >
      <div class="max-w-6xl mx-auto">
        <h2 class="font-heading text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-16" :class="isDark ? 'text-brand-light' : 'text-brand-dark'">
          {{ t.sections.honors }}
          <span class="block w-10 sm:w-12 h-1 bg-brand-orange mx-auto mt-3 sm:mt-4 rounded-full" />
        </h2>

        <div class="max-w-3xl mx-auto">
          <div class="space-y-2 sm:space-y-3">
            <div
              v-for="(honor, i) in resumeData.honors"
              :key="i"
              class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-200 hover:translate-x-1"
              :class="isDark ? 'bg-brand-dark hover:bg-brand-dark/80' : 'bg-white hover:shadow-md'"
            >
              <div class="flex items-start gap-3 flex-1">
                <span class="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0 mt-1.5" />
                <p class="font-body text-xs sm:text-sm" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/70'">{{ honor.title }}</p>
              </div>
              <span class="font-body text-[10px] sm:text-xs whitespace-nowrap self-start sm:self-auto sm:ml-auto" :class="isDark ? 'text-brand-gray' : 'text-brand-dark/50'">{{ honor.date }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
