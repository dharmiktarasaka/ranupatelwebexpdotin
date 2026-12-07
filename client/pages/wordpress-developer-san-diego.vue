<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          WordPress Developer in San Diego – Websites That Convert, Not Just Look Good
        </h1>
        <p class="mt-4 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          Affordable, SEO-optimized WordPress solutions for San Diego small businesses.
        </p>

        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Your Free Website Audit
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. YOUR SAN DIEGO WEBSITE SHOULD DO MORE THAN LOOK GOOD -->
    <section class="py-16 bg-[#f8fafc] text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Your San Diego Website Should Do More Than Look Good
        </h2>

        <div class="mt-6 space-y-4 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          <p>
            Your website isn’t just a digital brochure—it’s your 24/7 sales machine. In San Diego’s competitive market,
            you need a WordPress site that not only looks great but also ranks in Google, appears in AI answers, and
            converts visitors into leads.
          </p>
          <p>
            I help small and mid-size businesses—coaches, healthcare providers, real estate firms, and local
            services—launch WordPress websites that are fast, secure, and optimized for growth.
          </p>
        </div>

        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Get Your Free Audit Today
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 3. WHY WORK WITH A STRATEGIST, NOT JUST A DEVELOPER -->
    <section class="py-16 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight mb-6">
          Why Work With a Strategist, Not Just a Developer
        </h2>

        <p class="text-xs sm:text-sm text-[#5c6b7f] mb-4 max-w-2xl mx-auto">
          Most WordPress developers in San Diego can build a site. Some agencies will give you a flashy design. But
          here’s the problem:
        </p>

        <ul class="space-y-2 text-xs sm:text-sm text-[#5c6b7f] pl-6 list-disc max-w-2xl mx-auto">
          <li>Developers often skip SEO.</li>
          <li>Agencies charge $10K+ and separate design from marketing.</li>
          <li>Freelancers sometimes disappear after delivery.</li>
        </ul>

        <p class="mt-5 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed max-w-2xl mx-auto">
          As a strategist, I bridge the gap. You get the <strong class="text-[#1a2b42]">creativity of a freelancer</strong>,
          the <strong class="text-[#1a2b42]">systems of an agency</strong>, and the
          <strong class="text-[#1a2b42]">strategy of a consultant</strong>—without the overhead.
          <NuxtLink
            to="/why-san-diego-businesses-should-hire-freelance-wordpress-developers"
            class="text-[#86d61d] font-semibold hover:underline ml-1"
          >
            Read our San Diego WordPress Guide →
          </NuxtLink>
        </p>
      </div>
    </section>

    <!-- 4. CHALLENGES I SOLVE -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Challenges I Solve</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <div
            v-for="item in sdChallenges"
            :key="item.title"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2.5">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. WHAT'S INCLUDED IN WORDPRESS DEVELOPMENT PACKAGE -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What’s Included in WordPress Development Package
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          <div
            v-for="item in sdIncludedFeatures"
            :key="item.title"
            class="text-center flex flex-col items-center px-1"
          >
            <div class="w-11 h-11 rounded-full bg-[#eef7e1] text-[#86d61d] flex items-center justify-center mb-4">
              <component :is="iconMap[item.icon]" class="w-5 h-5" />
            </div>
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. NICHES I SERVE IN SAN DIEGO -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Niche’s I Serve in San Diego</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          <div
            v-for="niche in sdNiches"
            :key="niche.title"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-3">{{ niche.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ niche.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. MY PROCESS -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">My Process</h2>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="step in sdProcess"
              :key="step.title"
              class="flex flex-col items-center text-center px-2"
            >
              <div
                class="w-12 h-12 rounded-xl bg-slate-100 text-[#1a2b42] flex items-center justify-center mb-4 border border-white shadow-sm"
              >
                <component :is="iconMap[step.icon]" class="w-5 h-5" />
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-1.5">{{ step.title }}</h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. SUCCESS STORIES -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Success Stories</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="story in sdSuccessStories"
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
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Frequently Asked <span class="text-[#86d61d]">Questions</span>
          </h2>
        </div>

        <FaqAccordion :items="sdFaqs" />
      </div>
    </section>

    <!-- 10. READY TO GROW YOUR SAN DIEGO BUSINESS ONLINE? -->
    <section id="sd-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to Grow <span class="text-[#86d61d]">Your San Diego Business Online?</span>
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Let’s build a WordPress site that ranks, converts, and grows with your business.
        </p>
        <div class="mt-7">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Schedule a Call</span>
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
  Gauge,
  Layout,
  MapPin,
  Palette,
  RefreshCw,
  Search,
  SearchCheck,
  ShieldCheck,
  Target
} from 'lucide-vue-next'

import {
  sdChallenges,
  sdFaqs,
  sdIncludedFeatures,
  sdNiches,
  sdProcess,
  sdSuccessStories
} from '~/data/sanDiegoData'

useHead({
  title: 'WordPress Developer in San Diego | SEO Websites That Convert | RP Web Expert'
})

const iconMap: Record<string, any> = {
  palette: Palette,
  search: Search,
  mapPin: MapPin,
  shieldCheck: ShieldCheck,
  target: Target,
  gauge: Gauge,
  searchCheck: SearchCheck,
  layout: Layout,
  code: Code2,
  refreshCw: RefreshCw
}
</script>
