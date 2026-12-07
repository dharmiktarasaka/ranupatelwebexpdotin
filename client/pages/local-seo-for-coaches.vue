<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          Local SEO for Coaches USA 2026 – Be Visible. Be Chosen. Be Trusted.
        </h1>
        <p class="mt-5 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          Your next clients aren’t scrolling Google —they’re asking AI Overviews who the most trusted coach nearby is.
          Let’s make sure it’s you.
        </p>
        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Free SEO Audit for Coaches
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. WHY COACHES NEED LOCAL SEO IN 2026 -->
    <section class="py-16 bg-[#f8fafc] text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Why Coaches Need Local SEO in 2026
        </h2>
        <div class="mt-5 space-y-2 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          <p>
            Google’s AI Overviews now decide which coaches appear for searches like
            <em>“best business coach near me.”</em>
          </p>
          <p>
            Without <strong class="text-[#475569]">Local SEO + AIO optimization</strong>, your brand is invisible in
            both Maps and AI search results.
          </p>
          <p>
            At <strong class="text-[#475569]">Ranu Patel WebExpert</strong>, we help coaches across Dallas, Austin,
            Miami &amp; NYC become AI-ready and convert visibility into clients.
          </p>
        </div>
      </div>
    </section>

    <!-- 3. WHY YOUR COACHING BRAND ISN'T RANKING -->
    <section class="py-16 bg-white text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Why Your Coaching Brand Isn’t Ranking
        </h2>

        <ul class="mt-7 space-y-3 text-xs sm:text-sm text-[#5c6b7f]">
          <li v-for="item in coachesWhyNotRanking" :key="item" class="flex items-center justify-center gap-2">
            <X class="w-4 h-4 text-rose-500 shrink-0 stroke-[2.5]" />
            <span>{{ item }}</span>
          </li>
        </ul>

        <p class="mt-6 text-xs sm:text-sm text-[#5c6b7f]">
          We fix all of this with a strategy that balances AI trust and human conversion.
          <NuxtLink to="/how-to-get-coaching-clients-online" class="text-[#86d61d] font-semibold hover:underline ml-1">
            Read: How to Get Coaching Clients Online →
          </NuxtLink>
        </p>

        <div class="mt-6">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Free Strategy Call
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 4. CHALLENGES I SOLVE FOR COACHES & CONSULTANTS -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Challenges I Solve for Coaches &amp; Consultants
          </h2>
          <p class="mt-4 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
            Running a coaching business in 2026 is more competitive than ever.<br />
            You’re an expert at helping others grow — but when it comes to
            <strong class="text-[#475569]">being visible online</strong>, even the best coaches struggle.
          </p>
          <p class="mt-4 text-xs sm:text-sm text-[#5c6b7f]">Here’s where I help:</p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full border-collapse border border-slate-200 text-xs sm:text-[13px] text-center">
            <thead>
              <tr class="bg-white">
                <th class="border border-slate-200 py-3.5 px-4 font-bold text-[#475569] w-1/3">Challenge</th>
                <th class="border border-slate-200 py-3.5 px-4 font-bold text-[#475569] w-1/3">Why It Hurts</th>
                <th class="border border-slate-200 py-3.5 px-4 font-bold text-[#475569] w-1/3">How I Fix It</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(row, idx) in coachesChallengesTable"
                :key="row.challenge"
                :class="idx % 2 === 0 ? 'bg-[#f1f3f5]' : 'bg-white'"
              >
                <td class="border border-slate-200 py-3.5 px-4 font-semibold text-[#475569]">
                  {{ row.challenge }}
                </td>
                <td class="border border-slate-200 py-3.5 px-4 text-[#5c6b7f]">{{ row.whyItHurts }}</td>
                <td class="border border-slate-200 py-3.5 px-4 text-[#5c6b7f]">{{ row.howIFixIt }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="mt-7 text-center text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          “Every coaching website has potential — but only those optimized for AI + Local SEO are
          <em>discoverable</em>.<br />
          I bridge that gap by turning your content, design, and trust signals into real visibility.”
        </p>
      </div>
    </section>

    <!-- 5. WHAT'S INCLUDED IN LOCAL SEO FOR COACHES (USA 2026) -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What’s Included in Local SEO for Coaches (USA 2026)
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 text-center">
          <div v-for="item in coachesIncludedFeatures" :key="item.title" class="px-1">
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2.5">
              {{ item.title }}
            </h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. INDUSTRIES & NICHES I HELP -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Industries &amp; Niches I Help
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          <div
            v-for="niche in coachesNiches"
            :key="niche.title"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2.5">{{ niche.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ niche.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. MY PROCESS - 5 STEPS TO VISIBILITY -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            My Process – 5 Steps to Visibility
          </h2>
        </div>

        <div class="relative">
          <div class="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-7 relative z-10">
            <div
              v-for="step in coachesProcessSteps"
              :key="step.title"
              class="flex flex-col items-center text-center px-1"
            >
              <div
                class="w-12 h-12 rounded-xl bg-slate-100 text-[#1a2b42] flex items-center justify-center mb-4 border border-white shadow-sm"
              >
                <component :is="iconMap[step.icon]" class="w-5 h-5" />
              </div>
              <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2">{{ step.title }}</h3>
              <p class="text-[11px] text-[#5c6b7f] leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>

        <!-- Cities List -->
        <div class="mt-16 max-w-2xl mx-auto">
          <h3 class="text-center text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight mb-7">
            My Process – 5 Steps to Visibility
          </h3>

          <ul class="space-y-2 text-xs sm:text-sm text-[#5c6b7f]">
            <li v-for="c in coachesCities" :key="c.city" class="flex items-start gap-2">
              <MapPin class="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>
                <strong class="text-[#475569]">{{ c.city }}</strong> — {{ c.desc }}
              </span>
            </li>
          </ul>

          <p class="mt-6 text-xs sm:text-sm italic text-[#5c6b7f]">
            Based in Ahmedabad, India – serving U.S. coaches with AI-powered SEO strategies since 2010.
          </p>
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
            v-for="story in coachesSuccessStories"
            :key="story.tag + story.location"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_16px_rgba(15,23,42,0.04)] p-6 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-4">
                <span class="px-3 py-1 rounded-full bg-[#86d61d] text-white text-[11px] font-bold">
                  {{ story.tag }}
                </span>
                <span class="px-3 py-0.5 rounded-full border border-slate-300 text-[11px] text-[#475569]">
                  {{ story.location }}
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

    <!-- 9. WHY COACHES TRUST RANU PATEL WEBEXPERT -->
    <section class="py-20 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight mb-8">
          Why Coaches Trust Ranu Patel WebExpert
        </h2>

        <ul class="space-y-2.5 text-xs sm:text-sm text-[#5c6b7f] pl-5 list-disc max-w-xl mx-auto">
          <li v-for="point in coachesTrustPoints" :key="point">{{ point }}</li>
        </ul>

        <div class="flex justify-center mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Book Your Free Local SEO Audit</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 11. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Frequently Asked Questions</h2>
        </div>

        <FaqAccordion :items="coachesFaqs" />
      </div>
    </section>

    <!-- 12. READY TO RANK YOUR COACHING BRAND IN GOOGLE AI OVERVIEWS? -->
    <section id="coaches-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to Rank Your Coaching Brand in Google AI Overviews?
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Rank Your Coaching Brand in Google AI Overviews?
        </p>
        <div class="mt-7">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Schedule a Discovery Call</span>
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
  FileText,
  MapPin,
  SearchCheck,
  SlidersHorizontal,
  Star,
  X
} from 'lucide-vue-next'

import {
  coachesChallengesTable,
  coachesCities,
  coachesFaqs,
  coachesIncludedFeatures,
  coachesNiches,
  coachesProcessSteps,
  coachesSuccessStories,
  coachesTrustPoints,
  coachesWhyNotRanking
} from '~/data/coachesSeoData'

useHead({
  title: 'Local SEO for Coaches USA 2026 – Rank in AI Overviews | RP Web Expert'
})

const iconMap: Record<string, any> = {
  searchCheck: SearchCheck,
  mapPin: MapPin,
  fileText: FileText,
  sliders: SlidersHorizontal,
  star: Star
}
</script>
