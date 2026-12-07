<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          Web Design Services That Build Trust and Drive Conversions
        </h1>
        <p class="mt-4 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          Your website is more than a digital brochure — it’s the first impression your customers get. If it’s slow,
          confusing, or outdated, visitors leave within seconds. Our custom web design services create fast,
          mobile-ready, SEO-friendly sites designed to attract leads and convert them into customers.
        </p>

        <ul class="mt-6 space-y-1.5 text-xs sm:text-sm text-white/95 font-medium max-w-md mx-auto text-left pl-6 list-disc">
          <li>Built on WordPress, Shopify, or Webflow</li>
          <li>Optimized for speed, SEO, and user experience</li>
          <li>Tailored to small businesses and service providers</li>
        </ul>

        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book My Free Web Design Consultation
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. WHY YOUR CURRENT WEBSITE ISN'T WORKING -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight mb-6">
          Why Your Current Website Isn’t Working
        </h2>

        <p class="text-xs sm:text-sm text-[#5c6b7f] mb-4 max-w-xl mx-auto">
          Most small businesses struggle with websites that:
        </p>

        <ul class="space-y-2.5 text-xs sm:text-sm text-[#5c6b7f] pl-5 list-disc max-w-xl mx-auto">
          <li v-for="item in webDesignNotWorking" :key="item">{{ item }}</li>
        </ul>

        <p class="text-xs sm:text-sm text-[#475569] font-medium pt-5 max-w-xl mx-auto flex items-start gap-2">
          <Pin class="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <span>
            A modern, responsive website solves these issues and helps you win trust online.
            <NuxtLink
              to="/pretty-websites-killing-local-businesses-strategist-cure"
              class="text-[#86d61d] font-semibold hover:underline ml-1"
            >
              Read: Why “Pretty Websites” Fail Local Businesses →
            </NuxtLink>
          </span>
        </p>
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
            v-for="item in webDesignChallenges"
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

    <!-- 4. WHAT'S INCLUDED IN WEB DESIGN SERVICES -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What’s Included in Web Design Services
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <div
            v-for="item in webDesignIncluded"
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

    <!-- 5. NICHES I SERVE -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Niches I Serve</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">This audit is ideal for:</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          <div
            v-for="niche in webDesignNiches"
            :key="niche.title"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-3">{{ niche.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ niche.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. MY PROCESS -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">My Process</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">
            A proven 4-step framework that turns websites into lead-generating machines
          </p>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="step in webDesignProcess"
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
            <span>Book My Free Web Design Consultation</span>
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
            These are real-world web design structures applied to client-like businesses.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="story in webDesignSuccessStories"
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

        <FaqAccordion :items="webDesignFaqs" />
      </div>
    </section>

    <!-- 9. READY TO GET MORE CALLS FROM LOCAL SEARCH? -->
    <section id="web-design-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to Get <span class="text-[#86d61d]">More Calls From Local Search?</span>
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Book your free consultation and discover how a well-designed website can bring in more clients and trust.
        </p>
        <div class="mt-7">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Book My Free Web Design Consultation</span>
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
  Code2,
  Compass,
  Gauge,
  Layout,
  LifeBuoy,
  Monitor,
  MousePointerClick,
  Palette,
  Pin,
  Rocket,
  Search,
  Smartphone,
  Target
} from 'lucide-vue-next'

import {
  webDesignChallenges,
  webDesignFaqs,
  webDesignIncluded,
  webDesignNiches,
  webDesignNotWorking,
  webDesignProcess,
  webDesignSuccessStories
} from '~/data/webDesignData'

useHead({
  title: 'Web Design Services | Custom WordPress for Small Businesses | RP Web Expert'
})

const iconMap: Record<string, any> = {
  layout: Layout,
  gauge: Gauge,
  palette: Palette,
  smartphone: Smartphone,
  mousePointer: MousePointerClick,
  search: Search,
  monitor: Monitor,
  target: Target,
  lifeBuoy: LifeBuoy,
  compass: Compass,
  code: Code2,
  rocket: Rocket
}
</script>
