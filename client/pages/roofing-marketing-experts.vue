<template>
  <div>
    <!-- 1. HERO BANNER WITH ROOFER BG & CONNECT FORM -->
    <section class="relative overflow-hidden bg-[#1e293b] text-white pt-16 pb-28 lg:pt-20 lg:pb-32">
      <img
        src="/images/roofing/hero-roofer.jpg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-[#0f172a]/85 via-[#0f172a]/65 to-[#0f172a]/70" />

      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <!-- Left Copy -->
          <div class="lg:col-span-7 space-y-5">
            <h1 class="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight">
              Transform Your <span class="text-[#86d61d]">Roofing Business</span> with Results-Driven Digital Marketing
            </h1>
            <p class="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Unlock steady leads, build a stronger online presence, and grow your business with expert strategies
              designed exclusively for roofing contractors.
            </p>

            <div class="flex items-center gap-3 pt-1">
              <div class="w-10 h-10 rounded-full bg-[#86d61d]/20 border border-[#86d61d] text-[#86d61d] flex items-center justify-center">
                <Mail class="w-4 h-4" />
              </div>
              <div>
                <p class="text-xs font-semibold text-white">Email</p>
                <a href="mailto:info@ranupatelwebexpert.com" class="text-xs text-slate-200 hover:text-[#86d61d]">
                  info@ranupatelwebexpert.com
                </a>
              </div>
            </div>

            <div class="pt-2">
              <a
                href="#roofing-hero-form"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#86d61d] text-white hover:bg-[#86d61d] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Schedule Your Free Roof Inspection Today!</span>
                <ArrowRight class="w-4 h-4" />
              </a>
            </div>
          </div>

          <!-- Right Connect With Me Card -->
          <div id="roofing-hero-form" class="lg:col-span-5">
            <div class="relative rounded-xl overflow-hidden shadow-2xl border border-white/15 bg-[#22262b]">
              <div
                aria-hidden="true"
                class="pointer-events-none absolute top-0 left-0 w-2/3 h-4/5 bg-[#86d61d]/90 -skew-x-12 -translate-x-12"
              />
              <div class="relative z-10 bg-[#86d61d] text-white text-center py-3 px-4 font-bold text-base">
                Connect with me
              </div>

              <form class="relative z-10 p-5 space-y-3 text-xs text-[#1a2b42]" @submit.prevent="heroSubmitted = true">
                <input
                  v-model="heroForm.name"
                  type="text"
                  required
                  placeholder="Name"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <input
                  v-model="heroForm.email"
                  type="email"
                  required
                  placeholder="Email"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <input
                  v-model="heroForm.website"
                  type="url"
                  placeholder="Website Url"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <input
                  v-model="heroForm.phone"
                  type="tel"
                  placeholder="Phone"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <select v-model="heroForm.service" class="w-full rounded bg-white px-3 py-2 focus:outline-none">
                  <option value="">Select Service</option>
                  <option v-for="s in roofingServicesList" :key="s" :value="s">{{ s }}</option>
                </select>
                <select v-model="heroForm.budget" class="w-full rounded bg-white px-3 py-2 focus:outline-none">
                  <option value="">What is Your Budget?</option>
                  <option v-for="b in roofingBudgets" :key="b" :value="b">{{ b }}</option>
                </select>
                <textarea
                  v-model="heroForm.details"
                  rows="3"
                  placeholder="Brief a bit more about your requirement"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />

                <div class="pt-1 flex justify-center">
                  <button
                    type="submit"
                    class="inline-flex items-center justify-center gap-1.5 px-7 py-2.5 rounded bg-[#86d61d] hover:bg-[#74bf14] text-white font-semibold text-xs sm:text-sm transition-colors shadow-sm"
                  >
                    <span>Submit</span>
                    <ArrowRight class="w-3.5 h-3.5" />
                  </button>
                </div>

                <p v-if="heroSubmitted" class="text-xs text-[#86d61d] font-medium text-center pt-1">
                  Thank you! Your inquiry has been received.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Waves Brush Divider -->
      <div class="pointer-events-none absolute inset-x-0 -bottom-px w-full overflow-hidden leading-none z-20">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          class="w-full h-16 sm:h-24 lg:h-28 block"
        >
          <path
            d="M0,74 C140,28 280,108 430,78 C580,48 700,12 870,38 C1040,64 1180,96 1440,54 L1440,120 L0,120 Z"
            fill="#ffffff"
          />
          <path
            d="M0,88 C180,118 320,66 490,82 C660,98 760,36 960,56 C1130,72 1280,94 1440,70"
            fill="none"
            stroke="#1e293b"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.45"
          />
          <path
            d="M110,58 C230,42 350,94 520,64"
            fill="none"
            stroke="#ffffff"
            stroke-width="3"
            stroke-linecap="round"
            opacity="0.85"
          />
          <path
            d="M910,36 C1050,52 1210,76 1350,48"
            fill="none"
            stroke="#ffffff"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.85"
          />
        </svg>
      </div>
    </section>

    <!-- 2. IS YOUR ROOFING BUSINESS STRUGGLING? -->
    <section class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
          Is Your <span class="text-[#86d61d]">Roofing Business</span> Struggling to Generate Consistent Leads?
        </h2>

        <div class="mt-6 max-w-xl mx-auto text-left text-xs sm:text-sm text-[#5c6b7f] space-y-3">
          <p>In today’s competitive market, roofing contractors face unique challenges:</p>
          <ul class="space-y-1.5 pl-5 list-disc">
            <li>Low online visibility in local searches.</li>
            <li>Inconsistent lead generation.</li>
            <li>Difficulty converting website visitors into customers.</li>
          </ul>
          <p class="pt-1 leading-relaxed">
            At <strong class="text-[#1a2b42]">Roofing Marketing Experts</strong>, I specialize in solving these problems
            by crafting digital strategies that deliver measurable results. Let me handle the marketing while you focus
            on what you do best—delivering excellent roofing services.
            <NuxtLink
              to="/roofing-digital-marketing-strategies"
              class="text-[#86d61d] font-semibold hover:underline ml-1"
            >
              Read: 10 Proven Roofing Marketing Strategies →
            </NuxtLink>
          </p>
        </div>

        <div class="mt-7">
          <NuxtLink
            to="/about"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Get a Free Marketing Consultation Today</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>    </section>

    <!-- 3. WHY CHOOSE ME? -->
    <section class="py-16 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <!-- Portrait -->
          <div class="lg:col-span-5 flex justify-center">
            <div class="bg-[#6b8e23]/80 p-8 rounded-lg shadow-md">
              <div class="bg-white p-3 rounded shadow-sm max-w-[300px]">
                <img
                  src="/images/roofing/rp-portrait.png"
                  alt="Ranu Patel - Roofing Marketing Expert"
                  class="w-full h-auto object-cover block"
                />
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="lg:col-span-7 space-y-4">
            <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
              Why Choose <span class="text-[#86d61d]">Me?</span>
            </h2>
            <p class="text-xs sm:text-sm font-bold text-[#1a2b42]">
              Your Roofing Business Deserves the Best Marketing – Here’s Why!
            </p>
            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
              With over 13 years of digital marketing experience tailored to the roofing industry, I provide effective,
              results-driven solutions for roofing contractors like you. Here’s why roofing businesses across the USA
              choose me:
            </p>

            <ul class="space-y-2.5 text-xs sm:text-sm text-[#5c6b7f] pl-5 list-disc">
              <li>
                <strong class="text-[#1a2b42]">Specialized Roofing Expertise:</strong> I understand the unique challenges
                and opportunities in the roofing industry, creating customized solutions that work.
              </li>
              <li>
                <strong class="text-[#1a2b42]">Proven Track Record:</strong> My clients experience consistent
                improvements in search rankings, lead generation, and overall business growth.
              </li>
              <li>
                <strong class="text-[#1a2b42]">Transparent Communication:</strong> You’ll never be left in the dark.
                Expect clear, actionable reports and real-time updates on how your campaigns are performing.
              </li>
            </ul>

            <div class="pt-3">
              <NuxtLink
                to="/contact-me"
                class="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Let’s Talk About Growing Your Roofing Business!</span>
                <ArrowRight class="w-4 h-4" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>    </section>

    <!-- 4. SERVICES OVERVIEW -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Services <span class="text-[#86d61d]">Overview</span>
          </h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">Expert Services Designed for Roofing Contractors</p>
        </div>

        <div class="flex flex-wrap justify-center gap-6">
          <div
            v-for="srv in roofingServicesOverview"
            :key="srv.title"
            class="w-full md:w-[calc(33.333%-1rem)] bg-white rounded-xl border border-slate-100 shadow-sm p-6"
          >
            <div class="flex items-center gap-3 mb-3">
              <span class="w-7 h-7 rounded-full bg-[#86d61d] text-white flex items-center justify-center shrink-0">
                <Check class="w-4 h-4" />
              </span>
              <h3 class="text-sm sm:text-base font-bold text-[#1a2b42]">{{ srv.title }}</h3>
            </div>
            <ul class="space-y-1.5 text-xs text-[#5c6b7f] pl-5 list-disc">
              <li v-for="pt in srv.points" :key="pt">{{ pt }}</li>
            </ul>
          </div>
        </div>

        <div class="flex justify-center mt-10">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Discover How I Can Help You</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>    </section>

    <!-- 5. CLIENT TESTIMONIALS -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Client <span class="text-[#86d61d]">Testimonials</span>
          </h2>
          <p class="mt-2 text-xs sm:text-sm text-[#5c6b7f]">Success Stories from Roofing Contractors Like You</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="(t, idx) in visibleTestimonials"
            :key="`${testiPage}-${idx}`"
            class="flex flex-col items-center text-center"
          >
            <div class="bg-[#eef2f5] rounded-xl p-6 text-xs sm:text-sm italic text-[#475569] leading-relaxed w-full">
              “{{ t.quote }}”
            </div>
            <div class="flex items-center gap-2 mt-4">
              <span class="w-8 h-8 rounded-full bg-[#86d61d] text-white flex items-center justify-center">
                <Quote class="w-4 h-4 fill-current" />
              </span>
              <span class="text-xs sm:text-sm font-bold text-[#1a2b42]">{{ t.author }}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-center gap-2 mt-8">
          <button
            v-for="dot in totalTestiPages"
            :key="dot"
            type="button"
            :aria-label="`Testimonial page ${dot}`"
            class="w-2.5 h-2.5 rounded-full transition-colors"
            :class="testiPage === dot - 1 ? 'bg-[#86d61d]' : 'bg-slate-300 hover:bg-slate-400'"
            @click="testiPage = dot - 1"
          />
        </div>
      </div>    </section>

    <!-- 6. WHY HIRE ME AS YOUR ROOFING MARKETING EXPERT? -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Why Hire Me As Your<br />
            Roofing <span class="text-[#86d61d]">Marketing Expert?</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-[#1a2b42]">
              Unlock Your Roofing Business Potential with Expert Marketing
            </h3>
            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
              You need a marketing expert who not only understands roofing but also knows how to create strategies that
              drive real results. Here’s why I’m the perfect fit:
            </p>
            <ul class="space-y-2.5 text-xs sm:text-sm text-[#5c6b7f] pl-5 list-disc">
              <li>
                <strong class="text-[#1a2b42]">Deep Industry Knowledge:</strong> I specialize in roofing marketing,
                meaning I know exactly how to position your business for success in a competitive market.
              </li>
              <li>
                <strong class="text-[#1a2b42]">Comprehensive Marketing Solutions:</strong> Whether it’s local SEO,
                pay-per-click ads, or website design, I provide a full range of services tailored for roofing
                businesses.
              </li>
              <li>
                <strong class="text-[#1a2b42]">Long-Term Success Focus:</strong> My strategies are built to sustain
                growth, improving your online visibility and lead quality over time.
              </li>
            </ul>
            <div class="pt-3">
              <NuxtLink
                to="/contact-me"
                class="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Ready to Boost Your Roofing Business? Let’s Get Started!</span>
                <ArrowRight class="w-4 h-4" />
              </NuxtLink>
            </div>
          </div>

          <div class="lg:col-span-6 flex justify-center">
            <div class="p-2 border-4 border-[#86d61d] rounded-lg bg-white shadow-sm max-w-[460px] w-full">
              <img
                src="/images/roofing/seo-infographic.jpg"
                alt="Roofing SEO Marketing Infographic"
                class="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>
      </div>    </section>

    <!-- 7. MY APPROACH -->
    <section class="py-16 bg-[#f8fafc]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div class="md:col-span-4 md:border-r md:border-slate-200 md:pr-6">
            <p class="text-xs font-semibold text-[#5c6b7f] mb-2">
              <span class="text-[#86d61d]">My</span> Approach
            </p>
            <h2 class="text-xl sm:text-2xl font-bold text-[#1a2b42] leading-snug">
              A Results-Driven Approach to Roofers' Marketing Success!
            </h2>
          </div>

          <div class="md:col-span-8 space-y-4 text-xs sm:text-sm text-[#5c6b7f]">
            <p>My proven, step-by-step process is designed to drive tangible growth for your roofing business:</p>
            <ul class="space-y-2.5 pl-5 list-disc">
              <li>
                <strong class="text-[#1a2b42]">Understand Your Business:</strong> I take the time to learn about your
                goals, services, and target audience before crafting a custom marketing strategy.
              </li>
              <li>
                <strong class="text-[#1a2b42]">Tailored Strategy Design:</strong> Using industry insights and best
                practices, I create a personalized marketing plan that aligns with your business objectives.
              </li>
              <li>
                <strong class="text-[#1a2b42]">Precision Execution &amp; Optimization:</strong> From improving your
                website’s SEO to running targeted ads, I handle the execution and continuously optimize to maximize
                results.
              </li>
              <li>
                <strong class="text-[#1a2b42]">Transparent Reporting:</strong> You’ll always know how your marketing is
                performing with regular, detailed updates.
              </li>
            </ul>
            <div class="pt-3">
              <a
                href="#roofing-hero-form"
                class="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Let’s Discuss How I Can Grow Your Roofing Business – Contact Me Today!</span>
                <ArrowRight class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>    </section>

    <!-- 8. MY WORK PORTFOLIO -->
    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            My Work <span class="text-[#86d61d]">Portfolio</span>
          </h2>
          <div class="mt-3 flex items-center justify-center gap-3">
            <span class="h-px w-10 bg-slate-300" />
            <ImageIcon class="w-4 h-4 text-[#86d61d]" />
            <span class="h-px w-10 bg-slate-300" />
          </div>
        </div>

        <div class="relative max-w-4xl mx-auto flex items-center justify-center">
          <button
            type="button"
            aria-label="Previous portfolio item"
            class="absolute left-2 sm:static z-10 inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 sm:bg-transparent shadow sm:shadow-none text-[#1a2b42] sm:text-slate-400 hover:text-[#1a2b42] hover:bg-slate-100 transition-colors sm:mr-3 shrink-0"
            @click="prevWork"
          >
            <ChevronLeft class="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div class="w-full max-w-2xl rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-50">
            <img
              :src="roofingPortfolioImages[activeWork].src"
              :alt="roofingPortfolioImages[activeWork].label"
              class="w-full h-auto object-cover block"
            />
          </div>

          <button
            type="button"
            aria-label="Next portfolio item"
            class="absolute right-2 sm:static z-10 inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 sm:bg-transparent shadow sm:shadow-none text-[#1a2b42] sm:text-slate-400 hover:text-[#1a2b42] hover:bg-slate-100 transition-colors sm:ml-3 shrink-0"
            @click="nextWork"
          >
            <ChevronRight class="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-2.5 mt-4 sm:mt-6 max-w-4xl mx-auto">
          <button
            v-for="(img, idx) in roofingPortfolioImages"
            :key="img.src"
            type="button"
            class="rounded-lg overflow-hidden border-2 transition-all bg-white"
            :class="activeWork === idx ? 'border-[#86d61d] ring-2 ring-[#86d61d]/30 opacity-100' : 'border-slate-200 opacity-75 hover:opacity-100'"
            @click="activeWork = idx"
          >
            <img :src="img.src" :alt="img.label" class="w-full h-20 sm:h-16 lg:h-16 object-cover block" />
          </button>
        </div>
      </div>
    </section>

    <!-- 9. RESEARCH, GUIDES & PRACTICAL INSIGHTS -->
    <BlogInsightsSection />

    <!-- 10. FREQUENTLY ASKED QUESTIONS (FAQS) -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            Frequently Asked <span class="text-[#86d61d]">Questions</span> (FAQs)
          </h2>
        </div>

        <FaqAccordion :items="roofingFaqs" />
      </div>    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Image as ImageIcon, Mail, Quote } from 'lucide-vue-next'
import {
  roofingBudgets,
  roofingFaqs,
  roofingPortfolioImages,
  roofingServicesList,
  roofingServicesOverview,
  roofingTestimonials
} from '~/data/roofingData'

useHead({
  title: 'Roofing Marketing Experts | Transform Your Roofing Business | RP Web Expert'
})

const heroSubmitted = ref(false)
const heroForm = reactive({
  name: '',
  email: '',
  website: '',
  phone: '',
  service: '',
  budget: '',
  details: ''
})

const testiPage = ref(0)
const totalTestiPages = Math.ceil(roofingTestimonials.length / 2)
const visibleTestimonials = computed(() => {
  const start = testiPage.value * 2
  return roofingTestimonials.slice(start, start + 2)
})

const activeWork = ref(0)

function prevWork() {
  activeWork.value = (activeWork.value - 1 + roofingPortfolioImages.length) % roofingPortfolioImages.length
}

function nextWork() {
  activeWork.value = (activeWork.value + 1) % roofingPortfolioImages.length
}
</script>
