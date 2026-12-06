<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="relative overflow-hidden text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          AIO SEO Services USA 2026 – Rank in Google’s AI Overviews
        </h1>
        <p class="mt-5 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          Future-proof your business with <strong>Artificial Intelligence Optimization (AIO)</strong> — the new SEO
          built for <strong>AI Overviews, Generative Search (GSE)</strong>, and <strong>voice-based discovery</strong>.
        </p>
        <div class="mt-8">
          <a
            href="#aio-contact"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Get Free AIO SEO Audit
          </a>
        </div>
      </div>
    </section>

    <!-- 2. WHY US BUSINESSES NEED AI-READY SEO NOW -->
    <section class="py-20 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Why US Businesses Need AI-Ready SEO Now
        </h2>

        <div class="mt-7 space-y-4 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          <p>Search has changed.</p>
          <p>
            Google, Bing, Gemini &amp; Perplexity now decide visibility through
            <strong class="text-[#475569]">AI summaries</strong>, not just ten blue links.<br />
            If your content can’t be read, reasoned, and trusted by AI, it simply won’t show.
          </p>
          <p>
            At <strong class="text-[#475569]">Ranu Patel WebExpert</strong>, we help service-based brands—from
            <strong class="text-[#475569]">Dallas to New York</strong>—translate traditional SEO into
            <strong class="text-[#475569]">AI-optimized visibility</strong> that wins both
            <strong class="text-[#475569]">humans and machines</strong>.
          </p>
        </div>

        <div class="mt-7 space-y-3">
          <a
            href="#aio-contact"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Free Strategy Call
          </a>
          <p class="text-xs text-[#5c6b7f]">
            Related reading:
            <NuxtLink to="/blend-geo-aio-aeo-google-rankings-2025" class="text-[#86d61d] font-semibold hover:underline">
              How GEO, AIO &amp; AEO Work Together
            </NuxtLink>
            ·
            <NuxtLink to="/blog" class="text-[#86d61d] font-semibold hover:underline">View All SEO Guides</NuxtLink>
          </p>
        </div>
      </div>
    </section>

    <!-- 3. CHALLENGES I SOLVE FOR BOSTON BUSINESSES -->
    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Challenges I Solve for Boston Businesses
          </h2>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full border-collapse border border-slate-200 text-xs sm:text-sm text-center">
            <thead>
              <tr class="bg-white">
                <th class="border border-slate-200 py-3.5 px-4 font-bold text-[#475569] w-1/2">Pain Point</th>
                <th class="border border-slate-200 py-3.5 px-4 font-bold text-[#475569] w-1/2">Our AIO Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(row, idx) in aioChallenges"
                :key="row.painPoint"
                :class="idx % 2 === 0 ? 'bg-[#f1f3f5]' : 'bg-white'"
              >
                <td class="border border-slate-200 py-3.5 px-4 text-[#5c6b7f]">{{ row.painPoint }}</td>
                <td class="border border-slate-200 py-3.5 px-4 text-[#5c6b7f]">{{ row.fix }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 4. WHAT'S INCLUDED IN AIO SEO SERVICES (USA 2026) -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What’s Included in AIO SEO Services (USA 2026)
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 text-center">
          <div v-for="item in aioIncludedFeatures" :key="item.title" class="px-1">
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

    <!-- 5. INDUSTRIES WINNING WITH AIO SEO -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Industries Winning with AIO SEO
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 items-stretch">
          <div
            v-for="ind in aioIndustries"
            :key="ind.title"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.04)] p-5 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2.5">{{ ind.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ ind.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. MY AIO SEO PROCESS -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">My AIO SEO Process</h2>
        </div>

        <div class="relative">
          <div class="hidden lg:block absolute top-14 left-[8%] right-[8%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
            <div
              v-for="step in aioProcessSteps"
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
            v-for="story in aioSuccessStories"
            :key="story.tag + story.result"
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

    <!-- 9. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Frequently Asked Questions</h2>
        </div>

        <FaqAccordion :items="aioFaqs" />
      </div>
    </section>

    <!-- 10. READY TO APPEAR IN GOOGLE'S AI OVERVIEWS? + CONTACT SECTION -->
    <section id="aio-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to Appear in Google’s AI Overviews?
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Start your free AIO SEO audit and see how prepared your website is for AI search.
        </p>
        <p class="mt-1.5 text-xs text-[#5c6b7f]">
          ✓ 15 + years SEO experience &nbsp;✓ Ahmedabad team, USA focus &nbsp;✓ Transparent monthly reports
        </p>
        <div class="mt-7">
          <a
            href="#contact"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Schedule on Calendly</span>
            <ArrowRight class="w-4 h-4" />
          </a>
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
  FileText,
  Network,
  SearchCheck,
  SlidersHorizontal,
  TrendingUp
} from 'lucide-vue-next'

import {
  aioChallenges,
  aioFaqs,
  aioIncludedFeatures,
  aioIndustries,
  aioProcessSteps,
  aioSuccessStories
} from '~/data/aioSeoData'

useHead({
  title: 'AIO SEO Services USA 2026 – Rank in Google’s AI Overviews | RP Web Expert'
})

const iconMap: Record<string, any> = {
  searchCheck: SearchCheck,
  network: Network,
  fileText: FileText,
  sliders: SlidersHorizontal,
  code: Code2,
  trendingUp: TrendingUp
}
</script>
