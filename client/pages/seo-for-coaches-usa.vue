<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="relative overflow-hidden text-white py-20 lg:py-24"
      style="background: linear-gradient(110deg, #7bc01d 0%, #3f7e34 42%, #123a4a 100%)"
    >
      <!-- Low-opacity background illustration -->
      <img
        src="/images/seo-coaches-hero-bg.jpg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-[0.14] mix-blend-luminosity"
      />

      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight text-center">
          SEO for Coaches in the USA – More Clients, Not Just Rankings
        </h1>

        <div class="mt-6 space-y-4 text-sm sm:text-[15px] text-white/95 leading-relaxed max-w-3xl mx-auto">
          <p>
            Coaches face a unique challenge: you're not just selling services, you're selling trust. If your website
            isn't showing up where clients search, or if your Google Business Profile isn't optimized, you're invisible.
          </p>
          <p>Our <strong>SEO services for coaches</strong> help you:</p>
          <ul class="space-y-1.5 pl-6 list-disc">
            <li>Attract qualified leads ready to book</li>
            <li>Rank in Google's AI Overviews and Map Pack</li>
            <li>Build authority and credibility with clients</li>
          </ul>
        </div>

        <div class="mt-8 text-center">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Your Free SEO Audit
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. WHY COACHES NEED SEO IN THE USA -->
    <section class="py-16 bg-[#f8fafc] text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Why Coaches in the USA Need Strategic SEO in 2026
        </h2>
        <div class="mt-5 space-y-2 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          <p>
            Google’s AI Overviews now decide which coaches appear for searches like
            <em>“best business coach near me”</em> and <em>“executive coach USA.”</em>
          </p>
          <p>
            Without <strong class="text-[#475569]">Local SEO + AIO optimization</strong>, your brand is invisible in
            both Maps and AI search results.
          </p>
          <p>
            At <strong class="text-[#475569]">Ranu Patel WebExpert</strong>, we help coaches across Dallas, Austin,
            Miami, Chicago &amp; NYC become AI-ready and convert visibility into clients.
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
          <NuxtLink to="/local-schema-coaches-near-me" class="text-[#86d61d] font-semibold hover:underline ml-1">
            Read: Local Schema for Coaches →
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
      </div>
    </section>

    <!-- 5. WHAT'S INCLUDED -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What’s Included in SEO for Coaches in the USA
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 text-center">
          <div v-for="item in coachesIncludedFeatures" :key="item.title" class="px-1">
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2.5">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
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

    <!-- 7. SUCCESS STORIES -->
    <section class="py-20 bg-white">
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
              <p class="text-xs sm:text-[13px] text-[#5c6b7f] leading-relaxed pb-5">{{ story.result }}</p>
            </div>
            <div class="border-t border-slate-100 pt-2" />
          </div>
        </div>
      </div>
    </section>

    <!-- 9. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Frequently Asked Questions</h2>
        </div>

        <FaqAccordion :items="coachesFaqs" />
      </div>
    </section>

    <!-- 10. CTA + CONTACT -->
    <section id="coaches-usa-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to Rank Your Coaching Brand in the USA?
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Start your free SEO audit and see how prepared your coaching website is for AI search and Google Maps.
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
import { ArrowRight, X } from 'lucide-vue-next'
import {
  coachesChallengesTable,
  coachesFaqs,
  coachesIncludedFeatures,
  coachesNiches,
  coachesSuccessStories,
  coachesWhyNotRanking
} from '~/data/coachesSeoData'

useHead({
  title: 'SEO for Coaches in the USA | RP Web Expert'
})
</script>
