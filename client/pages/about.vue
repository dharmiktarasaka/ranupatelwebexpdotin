<template>
  <div>
    <!-- 1. ABOUT HERO -->
    <section class="hero-gradient text-white py-16 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Left Content -->
          <div class="lg:col-span-7 space-y-4">
            <h1 class="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
              About Ranu Patel
            </h1>
            <p class="text-xs sm:text-sm font-bold text-white/95">
              Web Strategy &amp; Local SEO Consultant for Service Businesses
            </p>

            <div class="space-y-3.5 text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-2xl pt-1">
              <p>
                As a
                <span class="font-semibold text-[#b6ef6b]">local SEO consultant for service businesses</span>, I help
                companies across the U.S. grow with clear website strategy and proven SEO systems.
              </p>
              <p>
                With over 15 years of experience, the focus is on improving visibility,
                <strong class="text-white">generating leads</strong>, and increasing conversions. However, success does
                not come from design alone.
              </p>
              <p>Instead of just building websites, I create systems that bring consistent results.</p>
              <p>
                Additionally, I work closely with law firms, dental clinics, HVAC companies, and coaches. As a result,
                they get more calls, bookings, and long-term growth.
              </p>
              <p>
                Based in Ahmedabad, India, I work exclusively with U.S. businesses and provide consulting remotely
                during ET/PT hours for seamless collaboration.
              </p>
              <p class="font-bold text-white flex items-start gap-2 pt-1">
                <KeyRound class="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                <span>
                  Strategic partner, not a freelancer. The role is to audit, plan, and apply growth strategies that
                  deliver lasting results.
                </span>
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3.5 pt-3">
              <NuxtLink
                to="/contact-me"
                class="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                Book Strategy Audit
              </NuxtLink>
              <NuxtLink
                to="/seo-for-coaches-usa"
                class="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white hover:bg-slate-50 text-[#475569] text-sm font-semibold shadow-sm transition-colors"
              >
                See Local SEO
              </NuxtLink>
            </div>
          </div>

          <!-- Right Portrait -->
          <div class="lg:col-span-5 flex justify-center lg:justify-end">
            <div class="w-full max-w-[440px] rounded-2xl overflow-hidden shadow-2xl bg-white/10">
              <img
                src="/images/hero-portrait.jpg"
                alt="Ranu Patel - Web Strategy & Local SEO Consultant"
                class="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. RECOGNITION STRIP -->
    <section class="py-10 bg-white border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-center text-xs sm:text-sm font-medium text-[#6c7a8c] mb-6">
          Seen at community events • 15+ yrs experience • Mentor
        </p>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
          <div
            v-for="badge in recognitionBadges"
            :key="badge.label"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_8px_rgba(15,23,42,0.03)] px-3 py-4 flex flex-col items-center justify-center text-center gap-2 hover:border-[#86d61d]/40 transition-colors"
          >
            <component :is="iconMap[badge.icon]" class="w-5 h-5 text-[#86d61d]" />
            <span class="text-[11px] font-semibold text-[#475569] leading-tight">
              {{ badge.label }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. MY STORY -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Left Story -->
          <div class="lg:col-span-7 space-y-4">
            <h2 class="text-3xl font-bold text-[#1a2b42] tracking-tight mb-2">My Story</h2>

            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
              My digital journey started in 2010 with designing WordPress websites for small businesses. However, many
              sites looked great but failed to bring real clients. As a result, this realization pushed me into
              <strong class="text-[#475569]">Local SEO and conversion optimization</strong> — the missing link between
              websites that look “nice” and websites that actually grow businesses.
            </p>

            <p class="text-xs sm:text-sm text-[#5c6b7f]">Since then, I’ve:</p>

            <ul class="space-y-2 text-xs sm:text-sm text-[#5c6b7f] pl-5 list-disc">
              <li>
                Helped dozens of U.S. service businesses move from
                <strong class="text-[#475569]">invisible</strong> to
                <strong class="text-[#475569]">dominating Google Maps &amp; Search.</strong>
              </li>
              <li>
                Spoken at online communities and collaborated with agencies as a
                <strong class="text-[#475569]">strategic SEO partner.</strong>
              </li>
              <li>
                Earned certifications in Google Analytics, Google Business Profile, and advanced Local SEO skill sets.
              </li>
            </ul>

            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed pt-1">
              Today, I don’t just “build websites.” I provide
              <strong class="text-[#475569]">end-to-end Local SEO strategy</strong> with one goal:
              <strong class="text-[#475569]">measurable business results.</strong>
              <NuxtLink to="/blog" class="text-[#86d61d] font-semibold hover:underline ml-1">
                Read my latest SEO &amp; web strategy guides →
              </NuxtLink>
            </p>
          </div>

          <!-- Right Story Card -->
          <div class="lg:col-span-5 flex justify-center lg:justify-end">
            <div class="w-full max-w-[360px] bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
              <div class="rounded-xl overflow-hidden">
                <img
                  src="/images/story-portrait.jpg"
                  alt="Ranu Patel - Strategy first, then execution"
                  class="w-full h-auto object-cover block"
                />
              </div>
              <p class="text-center text-xs italic text-[#5c6b7f] mt-4 mb-1 px-2 leading-relaxed">
                “Strategy first, then execution—that’s how we get results that stick.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. WHAT MAKES ME DIFFERENT -->
    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="text-3xl font-bold text-[#1a2b42] tracking-tight">What Makes Me Different</h2>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[16%] right-[16%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
            <div
              v-for="item in aboutWhatMakesMeDifferent"
              :key="item.title"
              class="flex flex-col items-center text-center px-2"
            >
              <div
                class="w-12 h-12 rounded-full bg-slate-100 text-[#1a2b42] flex items-center justify-center mb-4 border border-white shadow-sm"
              >
                <component :is="iconMap[item.icon]" class="w-5 h-5" />
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[#1a2b42] mb-2">{{ item.title }}</h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. MY APPROACH -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <h2 class="text-3xl font-bold text-[#1a2b42] tracking-tight">My Approach</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">
            A proven 4-step framework that turns websites into lead-generating machines
          </p>
        </div>

        <div class="relative">
          <div class="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#86d61d]/60" />

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div
              v-for="step in aboutApproachSteps"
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
          <a
            href="/contact"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>How the Strategy Audit Works</span>
            <ArrowRight class="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>

    <!-- 6. CLIENT RESULTS -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-[#1a2b42] tracking-tight">Client Results</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="outcome in businessOutcomes"
            :key="outcome.city"
            class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_16px_rgba(15,23,42,0.04)] p-7 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-3.5 mb-5">
                <div class="w-11 h-11 rounded-lg bg-[#86d61d] text-white flex items-center justify-center shrink-0">
                  <TrendingUp class="w-5 h-5" />
                </div>
                <div>
                  <h3 class="text-base font-bold text-[#1a2b42]">{{ outcome.city }}</h3>
                  <p class="text-xs text-[#5c6b7f]">{{ outcome.subtitle }}</p>
                </div>
              </div>

              <div class="space-y-2.5 text-xs text-[#5c6b7f] pb-4 border-b border-slate-100">
                <p><span class="font-bold italic text-[#1a2b42]">Challenge:</span> {{ outcome.challenge }}</p>
                <p><span class="font-bold italic text-[#1a2b42]">Solution:</span> {{ outcome.solution }}</p>
              </div>
            </div>

            <p class="pt-4 text-sm font-bold text-[#86d61d]">
              {{ outcome.result }}
            </p>
          </div>
        </div>

        <div class="flex justify-center mt-10">
          <NuxtLink
            to="/#services"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>More Services</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 7. READY TO TURN YOUR WEBSITE INTO A LEAD-GENERATING MACHINE? -->
    <section class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center border-t border-[#86d61d]/40 pt-14">
        <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight leading-snug">
          Ready to turn your website into a lead-generating machine?
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
          Book a free 30-minute Strategy Audit and get a clear action plan for the next 30–90 days.
        </p>
        <div class="mt-7">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>Book a Strategy Audit</span>
            <ArrowRight class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 8. OUR TESTIMONIAL -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-[#1a2b42] tracking-tight">Our Testimonial</h2>
        </div>

        <TestimonialsCarousel :items="aboutTestimonials" />
      </div>
    </section>

    <!-- 9. TOOLSTACK -->
    <section class="py-14 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-xl font-bold text-[#1a2b42] mb-6">Toolstack</h2>
        <div class="flex flex-wrap justify-center gap-3">
          <span
            v-for="tool in toolstackItems"
            :key="tool"
            class="px-5 py-2 rounded-full bg-white border border-slate-200 text-xs font-medium text-[#475569] shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
          >
            {{ tool }}
          </span>
        </div>
      </div>
    </section>

    <!-- 10. NEED A 30-90 DAY PLAN? GRADIENT BANNER -->
    <section
      class="py-16 text-white text-center"
      style="background: linear-gradient(105deg, #7bc01d 0%, #3a7c38 45%, #072f5f 100%)"
    >
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Need a 30–90 day plan?</h2>
        <p class="mt-2.5 text-xs sm:text-sm text-white/90">
          Let's map out your next quarter with a comprehensive Strategy Audit
        </p>
        <div class="mt-7">
          <NuxtLink
            to="/contact-me"
            class="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-white hover:bg-slate-50 text-[#74bf14] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Your Strategy Audit
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 11. FAQS ABOUT LOCAL SEO CONSULTANT SERVICES -->
    <section class="py-20 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">
            FAQs About Local SEO Consultant Services
          </h2>
        </div>

        <FaqAccordion :items="aboutFaqs" />
      </div>
    </section>

    <!-- 12. RESEARCH, GUIDES & PRACTICAL INSIGHTS -->
    <BlogInsightsSection />

    <!-- 13. READY TO GET STARTED? FORM -->
    <section id="about-contact" class="py-20 bg-[#f8fafc] pt-4">
      <div class="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">Ready to get started?</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#5c6b7f]">
            Tell me about your business and I'll show you exactly what needs to be fixed
          </p>
        </div>

        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-7 sm:p-8">
          <h3 class="text-base font-bold text-[#1a2b42] mb-5">Send a Message</h3>

          <form class="space-y-4" @submit.prevent="submitted = true">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-[#1a2b42] mb-1.5">Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#1a2b42] focus:border-[#86d61d] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold text-[#1a2b42] mb-1.5">Email *</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#1a2b42] focus:border-[#86d61d] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-[#1a2b42] mb-1.5">Phone</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  class="w-full rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#1a2b42] focus:border-[#86d61d] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold text-[#1a2b42] mb-1.5">Website URL</label>
                <input
                  v-model="form.website"
                  type="url"
                  placeholder="https://yourwebsite.com"
                  class="w-full rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#1a2b42] placeholder:text-slate-400 focus:border-[#86d61d] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-[#1a2b42] mb-1.5">City</label>
                <input
                  v-model="form.city"
                  type="text"
                  class="w-full rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#1a2b42] focus:border-[#86d61d] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold text-[#1a2b42] mb-1.5">Service Type</label>
                <select
                  v-model="form.serviceType"
                  class="w-full rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#1a2b42] focus:border-[#86d61d] focus:bg-white focus:outline-none"
                >
                  <option value="Strategy Audit">Strategy Audit</option>
                  <option value="Local SEO Services">Local SEO Services</option>
                  <option value="Google Business Profile Optimisation">Google Business Profile Optimisation</option>
                  <option value="Website Strategy & Development">Website Strategy &amp; Development</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-[#1a2b42] mb-1.5">Message</label>
              <textarea
                v-model="form.message"
                rows="4"
                placeholder="Tell me about your business and goals..."
                class="w-full rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#1a2b42] placeholder:text-slate-400 focus:border-[#86d61d] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              class="w-full rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white font-semibold py-3 text-sm shadow-sm transition-colors"
            >
              Send Message
            </button>

            <p v-if="submitted" class="text-sm text-[#5c9910] bg-[#f1f9e6] px-4 py-2.5 rounded-lg font-medium">
              Thank you! Your message has been received. I will get back to you shortly.
            </p>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  ArrowRight,
  Award,
  BarChart3,
  Flame,
  KeyRound,
  Layers,
  Layout,
  MapPin,
  Pencil,
  PhoneCall,
  RefreshCw,
  Search,
  SearchCheck,
  Target,
  TrendingUp,
  Users
} from 'lucide-vue-next'

import { businessOutcomes, recognitionBadges } from '~/data/homeData'
import {
  aboutApproachSteps,
  aboutFaqs,
  aboutTestimonials,
  aboutWhatMakesMeDifferent,
  toolstackItems
} from '~/data/aboutData'

useHead({
  title: 'About Ranu Patel | Web Strategy & Local SEO Consultant'
})

const submitted = ref(false)
const form = reactive({
  name: '',
  email: '',
  phone: '',
  website: '',
  city: '',
  serviceType: 'Strategy Audit',
  message: ''
})

const iconMap: Record<string, any> = {
  award: Award,
  users: Users,
  barChart: BarChart3,
  search: Search,
  mapPin: MapPin,
  layout: Layout,
  flame: Flame,
  phoneCall: PhoneCall,
  target: Target,
  pencil: Pencil,
  trendingUp: TrendingUp,
  searchCheck: SearchCheck,
  layers: Layers,
  refreshCw: RefreshCw
}
</script>
