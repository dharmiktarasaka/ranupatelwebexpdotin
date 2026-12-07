<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          SEO Audit Services That Show You What’s Broken — and How to Fix It
        </h1>
        <p class="mt-4 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          Not sure why your website isn’t ranking in search or showing up in Google Maps? Our SEO Audit Services uncover
          the hidden issues holding you back — from broken technical setups to missing local signals and weak content
          structures.
        </p>

        <ul class="mt-6 space-y-2 text-xs sm:text-sm text-white/95 font-medium">
          <li class="flex items-center justify-center gap-2">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0" />
            <span>Covers local, technical, content &amp; trust factors</span>
          </li>
          <li class="flex items-center justify-center gap-2">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0" />
            <span>Free 30-min audit — no contracts, no jargon</span>
          </li>
          <li class="flex items-center justify-center gap-2">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0" />
            <span>Actionable fixes delivered in 48 hours</span>
          </li>
        </ul>

        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book My Free Audit
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. WHY YOUR WEBSITE ISN'T PERFORMING -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Illustration Card -->
          <div class="lg:col-span-5 flex justify-center">
            <div class="w-full max-w-[400px] bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <img
                src="/images/local-seo-illustration.jpg"
                alt="SEO Audit Visibility Scorecard Illustration"
                class="w-full h-auto object-contain block rounded-xl"
              />
            </div>
          </div>

          <!-- Right Content -->
          <div class="lg:col-span-7 space-y-4">
            <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] leading-snug tracking-tight">
              Why Your Website Isn’t Performing
            </h2>
            <p class="text-xs sm:text-sm text-[#5c6b7f]">
              Most businesses don’t know where their SEO is broken. Here are common issues we find:
            </p>

            <ul class="space-y-2.5 text-xs sm:text-sm text-[#5c6b7f] pl-5 list-disc">
              <li v-for="item in seoAuditNotPerforming" :key="item">{{ item }}</li>
            </ul>

            <p class="text-xs sm:text-sm text-[#475569] font-medium pt-2 flex items-start gap-2">
              <ArrowRight class="w-4 h-4 text-[#86d61d] shrink-0 mt-0.5" />
              <span>
                An SEO audit is your visibility scorecard — showing you exactly what to fix first.
                <NuxtLink to="/local-seo-audit-2025" class="text-[#86d61d] font-semibold hover:underline ml-1">
                  Explore our Local SEO Audit Checklist →
                </NuxtLink>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. CHALLENGES I SOLVE -->
    <section class="py-20 bg-[#f8fafc] pt-4">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Challenges I Solve</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in seoAuditChallenges"
            :key="item.title"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-7 text-center flex flex-col items-center"
          >
            <div class="w-11 h-11 rounded-full bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center mb-4">
              <component :is="iconMap[item.icon]" class="w-5 h-5" />
            </div>
            <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. WHAT'S INCLUDED IN YOUR SEO AUDIT (7 PILLARS) -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What’s Included in Your SEO Audit
          </h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">
            Your audit covers <strong class="text-[#1a2b42]">7 essential pillars</strong>:
          </p>
        </div>

        <div class="flex flex-wrap justify-center gap-x-8 gap-y-12">
          <div
            v-for="pillar in seoAuditPillars"
            :key="pillar.title"
            class="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] text-center flex flex-col items-center px-2"
          >
            <div class="w-12 h-12 rounded-full bg-[#eef7e1] text-[#86d61d] flex items-center justify-center mb-4">
              <component :is="iconMap[pillar.icon]" class="w-5 h-5" />
            </div>
            <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2">{{ pillar.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed mb-2">{{ pillar.description }}</p>
            <p class="text-[11px] font-medium text-[#475569] flex items-start justify-center gap-1">
              <Pin class="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
              <span>{{ pillar.note }}</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. NICHES I SERVE -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Niches I Serve</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">This audit is ideal for:</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          <div
            v-for="niche in seoAuditNiches"
            :key="niche.title"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-3">{{ niche.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ niche.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. HOW OUR AUDIT PROCESS WORKS -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">How Our Audit Process Works</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">
            A proven 4-step framework that turns websites into lead-generating machines
          </p>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="step in seoAuditProcess"
              :key="step.title"
              class="flex flex-col items-center text-center px-2"
            >
              <div
                class="w-12 h-12 rounded-xl bg-slate-100 text-[#1a2b42] flex items-center justify-center mb-4 border border-white shadow-sm"
              >
                <component :is="iconMap[step.icon]" class="w-5 h-5" />
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2">{{ step.title }}</h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>

        <div class="flex justify-center mt-10">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            <span>Book My Free Audit</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 7. SUCCESS STORIES -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Success Stories</h2>
          <p class="mt-2.5 text-xs sm:text-sm italic text-[#5c6b7f]">
            These are real-world SEO structures applied to client-like businesses.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="story in seoAuditSuccessStories"
            :key="story.niche"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_16px_rgba(15,23,42,0.04)] p-6 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-5">
                <span class="px-3 py-1 rounded-full bg-[#86d61d] text-white text-[11px] font-bold">
                  {{ story.country }}
                </span>
                <span class="px-3 py-0.5 rounded-full border border-slate-300 text-[11px] text-[#475569]">
                  {{ story.niche }}
                </span>
              </div>

              <ul class="space-y-2 text-xs text-[#5c6b7f] pl-5 list-disc pb-5 border-b border-slate-100">
                <li v-for="b in story.bullets" :key="b">{{ b }}</li>
              </ul>
            </div>

            <p class="pt-4 text-center text-xs sm:text-[13px] font-bold text-[#86d61d]">
              {{ story.result }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Frequently Asked <span class="text-[#86d61d]">Questions</span>
          </h2>
        </div>

        <FaqAccordion :items="seoAuditFaqs" />
      </div>
    </section>

    <!-- 9. READY TO SEE WHAT'S HOLDING YOU BACK? -->
    <section id="audit-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to See <span class="text-[#86d61d]">What’s Holding You Back?</span>
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Request your free 30-minute SEO Audit and uncover your visibility gaps.
        </p>
        <p class="mt-2.5 text-xs text-[#5c6b7f] flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span class="inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5 text-[#86d61d]" /> Local + Technical SEO
          </span>
          <span class="inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5 text-[#86d61d]" /> GBP, schema, speed
          </span>
          <span class="inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5 text-[#86d61d]" /> No pitch. Just clarity.
          </span>
        </p>
      </div>
    </section>

    <BlogInsightsSection />

    <ContactSection :hide-header="true" />
  </div>
</template>

<script setup lang="ts">
import {
  ArrowRight,
  ArrowRightCircle,
  BarChart3,
  Building2,
  Check,
  Code2,
  Compass,
  Contact,
  FileText,
  Gauge,
  Layers,
  Map,
  MapPin,
  Monitor,
  MousePointerClick,
  Pin,
  Search,
  SearchCheck,
  Star
} from 'lucide-vue-next'

import {
  seoAuditChallenges,
  seoAuditFaqs,
  seoAuditNiches,
  seoAuditNotPerforming,
  seoAuditPillars,
  seoAuditProcess,
  seoAuditSuccessStories
} from '~/data/seoAuditData'

useHead({
  title: 'SEO Audit Services | Get a Free 30-Min SEO Visibility Review | RP Web Expert'
})

const iconMap: Record<string, any> = {
  fileText: FileText,
  mapPin: MapPin,
  gauge: Gauge,
  contact: Contact,
  barChart: BarChart3,
  mousePointer: MousePointerClick,
  building: Building2,
  monitor: Monitor,
  map: Map,
  layers: Layers,
  search: Search,
  code: Code2,
  star: Star,
  compass: Compass,
  searchCheck: SearchCheck,
  arrowRightCircle: ArrowRightCircle
}
</script>
