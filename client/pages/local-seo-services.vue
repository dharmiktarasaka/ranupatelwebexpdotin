<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          Local SEO Services That Put Your Business in the Google Map Pack
        </h1>
        <p class="mt-4 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          From Google Business Profile optimization to review systems and local content clusters — we build visibility
          engines that turn local searches into real customers.
        </p>

        <ul class="mt-6 space-y-2 text-xs sm:text-sm text-white/95 font-medium">
          <li class="flex items-center justify-center gap-2">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0" />
            <span>Get found in “near me” results</span>
          </li>
          <li class="flex items-center justify-center gap-2">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0" />
            <span>Build trust through reviews, citations &amp; proof</span>
          </li>
          <li class="flex items-center justify-center gap-2">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0" />
            <span>Measurable growth — calls, clicks, and conversions tracked in one place</span>
          </li>
        </ul>

        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book a Free 30-Min Audit
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. WHY YOUR LOCAL BUSINESS WEBSITE ISN'T WORKING -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Illustration Card -->
          <div class="lg:col-span-5 flex justify-center">
            <div class="w-full max-w-[400px] bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <img
                src="/images/local-seo-illustration.jpg"
                alt="Local SEO Business Strategy Illustration"
                class="w-full h-auto object-contain block rounded-xl"
              />
            </div>
          </div>

          <!-- Right Content -->
          <div class="lg:col-span-7 space-y-5">
            <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] leading-snug tracking-tight">
              Why Your Local Business Website Isn’t Working
            </h2>

            <ul class="space-y-3 text-xs sm:text-sm text-[#5c6b7f] pl-5 list-disc">
              <li>Incomplete or outdated Google Business Profile (GBP)</li>
              <li>Inconsistent NAP (name, address, phone) across directories</li>
              <li>Slow, unoptimized website hurting mobile UX</li>
              <li>No localized landing pages or city/service-area structure</li>
              <li>Little to no reviews or engagement</li>
              <li>Missing schema &amp; poor technical SEO</li>
            </ul>

            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed pt-2">
              Let’s fix these gaps with a smart, honest approach that works for real people — and search engines.
              <NuxtLink to="/local-seo-audit-2025" class="text-[#86d61d] font-semibold hover:underline ml-1">
                See our Local SEO Audit Guide
              </NuxtLink>
              or
              <NuxtLink to="/blog" class="text-[#86d61d] font-semibold hover:underline">
                browse all Local SEO articles →
              </NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. CHALLENGES I SOLVE -->
    <section class="py-20 bg-[#f8fafc] pt-6">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Challenges I Solve</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in localSeoChallenges"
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

    <!-- 4. WHAT'S INCLUDED IN LOCAL SEO SERVICES -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What's Included in Local SEO Services
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <div
            v-for="item in localSeoIncluded"
            :key="item.title"
            class="text-center flex flex-col items-center px-2"
          >
            <div class="w-12 h-12 rounded-full bg-[#eef7e1] text-[#86d61d] flex items-center justify-center mb-4">
              <component :is="iconMap[item.icon]" class="w-5 h-5" />
            </div>
            <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2.5">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. INDUSTRIES I SERVE IN AUSTIN (AND BEYOND) -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Industries I Serve in Austin (and beyond)
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          <div
            v-for="ind in localSeoIndustries"
            :key="ind.title"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-3">{{ ind.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ ind.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. MY 4-STEP PROCESS -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">My 4-Step Process</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">
            A proven 4-step framework that turns websites into lead-generating machines
          </p>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="step in localSeoProcess"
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
            <span>Start With a Free Local Audit</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 7. LOCAL SEO SUCCESS STORIES -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Local SEO Success Stories</h2>
          <p class="mt-2.5 text-xs sm:text-sm italic text-[#5c6b7f]">
            These are real-world SEO structures applied to client-like businesses.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="story in localSeoSuccessStories"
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

    <!-- 8. RECENT PROJECTS -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Recent Projects</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="proj in localSeoRecentProjects"
            :key="proj.title"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.04)] p-6 flex flex-col justify-between"
          >
            <div>
              <h3 class="text-sm font-semibold text-[#1a2b42] mb-2.5">{{ proj.title }}</h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed mb-5">{{ proj.description }}</p>
            </div>
            <div>
              <span class="inline-block px-3 py-0.5 rounded-full border border-slate-300 text-[11px] text-[#475569]">
                {{ proj.tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 10. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Frequently Asked <span class="text-[#86d61d]">Questions</span>
          </h2>
        </div>

        <FaqAccordion :items="localSeoFaqs" />
      </div>
    </section>

    <!-- 11. READY TO GET MORE CALLS FROM LOCAL SEARCH? -->
    <section id="local-seo-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to Get <span class="text-[#86d61d]">More Calls From Local Search?</span>
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Let’s align your Google Business Profile, reviews, and content — then track what works.
        </p>
        <p class="mt-2.5 text-xs text-[#5c6b7f] flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span class="inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5 text-[#86d61d]" /> Free 30-min Audit
          </span>
          <span class="inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5 text-[#86d61d]" /> Actionable Local SEO Scorecard
          </span>
          <span class="inline-flex items-center gap-1">
            <Check class="w-3.5 h-3.5 text-[#86d61d]" /> No contracts, no fluff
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
  Building2,
  Check,
  Code2,
  Compass,
  Contact,
  FileText,
  Layers,
  Link2,
  Map,
  MapPin,
  MessageSquare,
  Search,
  SearchCheck,
  SlidersHorizontal,
  Smartphone,
  Star,
  TrendingUp
} from 'lucide-vue-next'

import {
  localSeoChallenges,
  localSeoFaqs,
  localSeoIncluded,
  localSeoIndustries,
  localSeoProcess,
  localSeoRecentProjects,
  localSeoSuccessStories
} from '~/data/localSeoData'

useHead({
  title: 'Local SEO Services | Rank in Google Map Pack Today | RP Web Expert'
})

const iconMap: Record<string, any> = {
  search: Search,
  mapPin: MapPin,
  smartphone: Smartphone,
  contact: Contact,
  star: Star,
  fileText: FileText,
  building: Building2,
  map: Map,
  layers: Layers,
  code: Code2,
  messageSquare: MessageSquare,
  link: Link2,
  searchCheck: SearchCheck,
  compass: Compass,
  sliders: SlidersHorizontal,
  trendingUp: TrendingUp
}
</script>
