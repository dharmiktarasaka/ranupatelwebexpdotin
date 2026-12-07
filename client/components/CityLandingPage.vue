<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          {{ config.heroTitle }}
        </h1>
        <p class="mt-4 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          {{ config.heroSubtitle }}
        </p>
        <p v-if="config.heroNote" class="mt-4 text-xs sm:text-sm text-white/90 max-w-2xl mx-auto">
          {{ config.heroNote }}
        </p>
        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            {{ config.heroCta }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. INTRO SECTION -->
    <section class="py-16 bg-[#f8fafc] text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          {{ config.introTitle }}
        </h2>

        <div class="mt-6 space-y-4 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          <p v-for="p in config.introParagraphs" :key="p">{{ p }}</p>
        </div>

        <ul
          v-if="config.introBullets?.length"
          class="mt-5 space-y-2 text-xs sm:text-sm text-[#5c6b7f] max-w-xl mx-auto text-left pl-6 list-disc"
        >
          <li v-for="b in config.introBullets" :key="b">{{ b }}</li>
        </ul>

        <p v-if="config.introOutro" class="mt-5 text-xs sm:text-sm text-[#5c6b7f] font-medium">
          {{ config.introOutro }}
        </p>

        <p v-if="config.blogLink" class="mt-4 text-xs sm:text-sm">
          <NuxtLink :to="config.blogLink.to" class="text-[#86d61d] font-semibold hover:underline">
            {{ config.blogLink.label }} →
          </NuxtLink>
        </p>

        <div v-if="config.introCta" class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            {{ config.introCta }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 3. WHY WEBSITES FAIL (OPTIONAL) -->
    <section v-if="config.failTitle" class="py-16 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight mb-6">
          {{ config.failTitle }}
        </h2>
        <p v-if="config.failSubtitle" class="text-xs sm:text-sm text-[#5c6b7f] mb-5 text-center">
          {{ config.failSubtitle }}
        </p>

        <ul class="space-y-3 text-xs sm:text-sm text-[#5c6b7f] max-w-2xl mx-auto">
          <li v-for="item in config.failItems" :key="item" class="flex items-start gap-2.5">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0 mt-0.5" />
            <span>{{ item }}</span>
          </li>
        </ul>

        <p v-if="config.failFact" class="mt-6 text-xs sm:text-sm text-[#5c6b7f] max-w-2xl mx-auto flex items-start gap-2">
          <Lightbulb class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>{{ config.failFact }}</span>
        </p>
      </div>
    </section>

    <!-- 4. CHALLENGES I SOLVE -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            {{ config.challengesTitle }}
          </h2>
        </div>

        <div
          class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch"
          :class="config.challenges.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'"
        >
          <div
            v-for="item in config.challenges"
            :key="item.title"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2.5">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. WHAT'S INCLUDED -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            {{ config.includedTitle }}
          </h2>
        </div>

        <div
          class="grid grid-cols-1 sm:grid-cols-2 gap-6"
          :class="config.included.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'"
        >
          <div
            v-for="(item, idx) in config.included"
            :key="item.title"
            class="text-center flex flex-col items-center px-2"
          >
            <div class="w-11 h-11 rounded-full bg-[#eef7e1] text-[#86d61d] flex items-center justify-center mb-4">
              <component :is="includedIcons[idx % includedIcons.length]" class="w-5 h-5" />
            </div>
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2.5">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. INDUSTRIES / NICHES -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            {{ config.industriesTitle }}
          </h2>
          <p v-if="config.industriesSubtitle" class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
            {{ config.industriesSubtitle }}
          </p>
        </div>

        <div
          class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch"
          :class="config.industries.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'"
        >
          <div
            v-for="ind in config.industries"
            :key="ind.title"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-3">{{ ind.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ ind.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. MY PROCESS -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">My Process</h2>
          <p v-if="config.processSubtitle" class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">
            {{ config.processSubtitle }}
          </p>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="(step, idx) in config.process"
              :key="step.title"
              class="flex flex-col items-center text-center px-2"
            >
              <div
                class="w-12 h-12 rounded-xl bg-slate-100 text-[#1a2b42] flex items-center justify-center mb-4 border border-white shadow-sm"
              >
                <component :is="processIcons[idx % processIcons.length]" class="w-5 h-5" />
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-1.5">{{ step.title }}</h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>

        <div v-if="config.processCta" class="flex justify-center mt-10">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            <span>{{ config.processCta }}</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 8. SUCCESS STORIES -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            {{ config.storiesTitle || 'Success Stories' }}
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="story in config.stories"
            :key="story.location + story.niche"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_16px_rgba(15,23,42,0.04)] p-6 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-4">
                <span class="px-3 py-1 rounded-full bg-[#86d61d] text-white text-[11px] font-bold">
                  {{ story.location }}
                </span>
                <span class="px-3 py-0.5 rounded-full border border-slate-300 text-[11px] text-[#475569]">
                  {{ story.niche }}
                </span>
              </div>
              <p class="text-xs sm:text-[13px] text-[#5c6b7f] leading-relaxed pb-5">
                {{ story.result }}
              </p>
            </div>
            <div class="border-t border-slate-100 pt-2" />
          </div>
        </div>
      </div>
    </section>

    <!-- 9. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-20 bg-[#f8fafc] pt-4">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Frequently Asked <span class="text-[#86d61d]">Questions</span>
          </h2>
        </div>

        <FaqAccordion :items="config.faqs" />
      </div>
    </section>

    <!-- 10. CLOSING CTA + CONTACT -->
    <section id="city-contact" class="pt-16 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          {{ config.closingTitle }}
        </h2>
        <p v-for="p in config.closingParagraphs" :key="p" class="mt-3 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          {{ p }}
        </p>
        <div class="mt-7">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>{{ config.closingCta }}</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <BlogInsightsSection />

    <ContactSection :hide-header="true" />
  </div>
</template>

<script setup lang="ts">
import {
  ArrowRight,
  BarChart3,
  Check,
  Code2,
  Compass,
  FileText,
  Gauge,
  Layout,
  Lightbulb,
  Monitor,
  PhoneCall,
  Rocket,
  Search
} from 'lucide-vue-next'
import type { CityLandingConfig } from '~/data/cityPagesData'

defineProps<{
  config: CityLandingConfig
}>()

const includedIcons = [Monitor, Search, FileText, Gauge, BarChart3]
const processIcons = [PhoneCall, Layout, Code2, Rocket]
</script>
