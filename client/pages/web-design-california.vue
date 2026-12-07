<template>
  <div>
    <!-- 1. HERO BANNER -->
    <section
      class="text-white py-20 lg:py-24 text-center"
      style="background: linear-gradient(110deg, #6cb41d 0%, #3d7f32 45%, #173d2c 100%)"
    >
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
          Freelance Web Design California – Affordable Strategy That Scales
        </h1>
        <p class="mt-4 text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl mx-auto">
          Websites designed to rank, convert, and grow across California. The flexibility of a freelancer, the planning
          of a strategist.
        </p>

        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-white hover:bg-slate-50 text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Get Free Website Audit
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 2. WHY CALIFORNIA BUSINESSES NEED MORE THAN JUST A WEBSITE -->
    <section class="py-16 bg-[#f8fafc] text-center">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Why California Businesses Need More Than Just a Website
        </h2>

        <div class="mt-6 space-y-4 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          <p>
            California is one of the most competitive digital landscapes in the U.S. From tech startups in San Francisco
            to healthcare clinics in Los Angeles and local contractors in San Diego, everyone needs a website that does
            more than look good.
          </p>
          <p>
            Most freelance web designers in California focus only on visuals. Agencies often overcharge, offering
            bloated retainers with little personal attention. The result? Small businesses end up with sites that don’t
            rank or convert.
          </p>
          <p>
            I started as a freelance web designer and, over 14+ years, grew into a
            <strong class="text-[#475569]">website strategist</strong>. That means I don’t just build sites—I create
            growth systems tailored for California’s diverse industries and cities.
          </p>
        </div>

        <div class="mt-8">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-7 py-3 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-[#1a2b42] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Your Free California Website Audit Today
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 3. WHY MANY CALIFORNIA WEBSITES FAIL -->
    <section class="py-16 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight mb-8">
          Why Many California Websites Fail
        </h2>

        <ul class="space-y-3 text-xs sm:text-sm text-[#5c6b7f] max-w-2xl mx-auto">
          <li v-for="item in caWhySitesFail" :key="item.label" class="flex items-start gap-2.5">
            <Check class="w-4 h-4 text-[#86d61d] shrink-0 mt-0.5" />
            <span>
              <strong class="text-[#1a2b42]">{{ item.label }}</strong> {{ item.text }}
            </span>
          </li>
        </ul>

        <p class="mt-6 text-xs sm:text-sm text-[#5c6b7f] max-w-2xl mx-auto flex items-start gap-2">
          <Lightbulb class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong class="text-[#1a2b42]">Fact:</strong> 53% of mobile users leave a site if it takes longer than 3
            seconds to load (Google).
            <NuxtLink
              to="/freelance-web-design-california-vs-agencies"
              class="text-[#86d61d] font-semibold hover:underline ml-1"
            >
              Read: Freelance Web Design California vs Agencies →
            </NuxtLink>
          </span>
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
            v-for="item in caChallenges"
            :key="item.title"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 text-center flex flex-col justify-start"
          >
            <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2.5">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. WHAT'S INCLUDED IN CALIFORNIA WEB DESIGN SERVICES -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            What’s Included in California Web Design Services
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div
            v-for="item in caIncludedFeatures"
            :key="item.title"
            class="text-center flex flex-col items-center px-1"
          >
            <div class="w-11 h-11 rounded-full bg-[#eef7e1] text-[#86d61d] flex items-center justify-center mb-4">
              <component :is="iconMap[item.icon]" class="w-5 h-5" />
            </div>
            <h3 class="text-sm font-bold text-[#1a2b42] leading-snug mb-2.5">{{ item.title }}</h3>
            <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. INDUSTRIES I SERVE ACROSS CALIFORNIA -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Industries I Serve Across California
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <div
            v-for="ind in caIndustries"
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
        <div class="text-center mb-14">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">My Process</h2>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="step in caProcess"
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
            v-for="story in caSuccessStories"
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

        <FaqAccordion :items="caFaqs" />
      </div>
    </section>

    <!-- 10. READY TO GROW YOUR CALIFORNIA BUSINESS ONLINE? -->
    <section id="ca-contact" class="pt-20 pb-10 bg-[#f8fafc] text-center">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Ready to Grow <span class="text-[#86d61d]">Your California Business Online?</span>
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
          Your website isn’t just digital real estate—it’s your growth engine. California businesses don’t need another
          basic freelancer or overpriced agency. You need a strategist-led partner who designs, optimizes, and supports
          your long-term goals.
        </p>
        <div class="mt-7">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Get Free Website Audit</span>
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
  FileText,
  Gauge,
  Layout,
  Lightbulb,
  Monitor,
  PhoneCall,
  Rocket,
  Search
} from 'lucide-vue-next'

import {
  caChallenges,
  caFaqs,
  caIncludedFeatures,
  caIndustries,
  caProcess,
  caSuccessStories,
  caWhySitesFail
} from '~/data/webDesignCaliforniaData'

useHead({
  title: 'Freelance Web Design California | Website Strategist Services | RP Web Expert'
})

const iconMap: Record<string, any> = {
  monitor: Monitor,
  search: Search,
  fileText: FileText,
  gauge: Gauge,
  barChart: BarChart3,
  phoneCall: PhoneCall,
  layout: Layout,
  code: Code2,
  rocket: Rocket
}
</script>
