<template>
  <div>
    <!-- 1. HERO SECTION -->
    <section
      class="py-16 sm:py-20 text-white text-center"
      style="background: linear-gradient(105deg, #7bc01d 0%, #3a7c38 45%, #072f5f 100%)"
    >
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h1 class="text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
          Contact Ranu Patel – Web Strategy &amp; SEO Consultant
        </h1>
        <p class="text-xs sm:text-sm text-white/90 font-medium">
          Available across the USA, serving small businesses in legal, dental, coaching, and home services niches.
        </p>
        <p class="text-xs sm:text-sm text-white/85 leading-relaxed">
          Getting in touch should be simple. Whether you’re a law firm in Chicago, a dental clinic in Miami, or a
          startup in California, I respond personally within 24 hours. Every inquiry is treated with confidentiality and
          care—because your growth is my priority.
        </p>
      </div>
    </section>

    <!-- 2. LET'S MAP YOUR NEXT 90 DAYS + CONTACT OPTIONS -->
    <section class="py-16 bg-[#f8fafc]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
            Let's map your <span class="text-[#86d61d]">next 90 days</span>
          </h2>
          <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f]">
            Tell me about your services and city; I’ll show you the fastest path to calls and bookings.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <a
            href="#strategy-audit-form"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 text-center hover:border-[#86d61d] transition-colors flex flex-col items-center"
          >
            <div class="w-10 h-10 rounded-full bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center mb-3">
              <Calendar class="w-5 h-5" />
            </div>
            <h3 class="text-xs font-bold text-[#1a2b42]">Book Strategy Audit</h3>
            <p class="mt-1 text-[11px] text-[#6c7a8c]">30-minute deep dive (Preferred)</p>
          </a>

          <a
            href="https://wa.me/919016289684"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 text-center hover:border-[#86d61d] transition-colors flex flex-col items-center"
          >
            <div class="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center mb-3">
              <WhatsAppIcon class="w-5 h-5" />
            </div>
            <h3 class="text-xs font-bold text-[#1a2b42]">WhatsApp</h3>
            <p class="mt-1 text-[11px] text-[#6c7a8c]">Quick questions &amp; booking</p>
          </a>

          <a
            href="#strategy-audit-form"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 text-center hover:border-[#86d61d] transition-colors flex flex-col items-center"
          >
            <div class="w-10 h-10 rounded-full bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center mb-3">
              <Mic class="w-5 h-5" />
            </div>
            <h3 class="text-xs font-bold text-[#1a2b42]">SpeakPipe</h3>
            <p class="mt-1 text-[11px] text-[#6c7a8c]">Leave a voice message</p>
          </a>

          <a
            href="https://wa.me/919016289684"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-white rounded-xl border border-slate-100 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 text-center hover:border-[#86d61d] transition-colors flex flex-col items-center"
          >
            <div class="w-10 h-10 rounded-full bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center mb-3">
              <MessageCircle class="w-5 h-5" />
            </div>
            <h3 class="text-xs font-bold text-[#1a2b42]">Live Chat</h3>
            <p class="mt-1 text-[11px] text-[#6c7a8c]">Real-time support</p>
          </a>
        </div>
      </div>
    </section>

    <!-- 3. GET YOUR STRATEGY AUDIT FORM -->
    <section id="strategy-audit-form" class="py-12 bg-[#f8fafc]">
      <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(15,23,42,0.04)] p-7 sm:p-10">
          <div class="text-center mb-7">
            <h2 class="text-2xl font-bold text-[#1a2b42]">Get Your Strategy Audit</h2>
            <p class="mt-1.5 text-xs text-[#6c7a8c]">Tell me about your business and goals</p>
          </div>

          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">Name</label>
                <input
                  v-model="form.name"
                  type="text"
                  class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] focus:border-[#86d61d] focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">Email Address *</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] focus:border-[#86d61d] focus:outline-none"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">Phone Number *</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  required
                  placeholder="+1 (555) 123-4567"
                  class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] placeholder:text-slate-400 focus:border-[#86d61d] focus:outline-none"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">Current Website URL</label>
                <input
                  v-model="form.website"
                  type="url"
                  placeholder="https://yourwebsite.com"
                  class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] placeholder:text-slate-400 focus:border-[#86d61d] focus:outline-none"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">Business Type *</label>
                <select
                  v-model="form.businessType"
                  required
                  class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] focus:border-[#86d61d] focus:outline-none"
                >
                  <option value="Legal Services">Legal Services</option>
                  <option value="Dental Practice">Dental Practice</option>
                  <option value="Home Services (HVAC, Plumbing, etc.)">Home Services (HVAC, Plumbing, etc.)</option>
                  <option value="Business Coach">Business Coach</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">City, State *</label>
                <input
                  v-model="form.cityState"
                  type="text"
                  required
                  placeholder="e.g., Chicago, IL"
                  class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] placeholder:text-slate-400 focus:border-[#86d61d] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">Current Monthly Marketing Spend</label>
              <select
                v-model="form.marketingSpend"
                class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] focus:border-[#86d61d] focus:outline-none"
              >
                <option value="Under $2,000/month">Under $2,000/month</option>
                <option value="$2,000 - $5,000/month">$2,000 - $5,000/month</option>
                <option value="$5,000 - $10,000/month">$5,000 - $10,000/month</option>
                <option value="$10,000+ /month">$10,000+ /month</option>
                <option value="Not currently spending on marketing">Not currently spending on marketing</option>
              </select>
            </div>

            <div class="pt-1">
              <p class="text-xs font-medium text-[#1a2b42] mb-2">
                Services You're Interested In (Select all that apply)
              </p>
              <div class="space-y-1.5">
                <label
                  v-for="srv in serviceOptions"
                  :key="srv"
                  class="flex items-center gap-2 text-xs text-[#475569] cursor-pointer"
                >
                  <input
                    v-model="form.services"
                    type="checkbox"
                    :value="srv"
                    class="rounded border-slate-300 text-[#86d61d] focus:ring-[#86d61d]"
                  />
                  <span>{{ srv }}</span>
                </label>
              </div>
            </div>

            <div>
              <label class="block text-xs font-medium text-[#1a2b42] mb-1.5">Tell me about your biggest challenge</label>
              <textarea
                v-model="form.challenge"
                rows="4"
                placeholder="What's keeping you from getting more leads online? What are your main business goals for the next 90 days?"
                class="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#1a2b42] placeholder:text-slate-400 focus:border-[#86d61d] focus:outline-none"
              />
            </div>

            <label class="flex items-start gap-2 text-[11px] text-[#5c6b7f] cursor-pointer pt-1">
              <input
                v-model="form.agreed"
                type="checkbox"
                required
                class="mt-0.5 rounded border-slate-300 text-[#86d61d] focus:ring-[#86d61d]"
              />
              <span>
                I agree to the
                <NuxtLink to="/privacy-policy" class="text-[#86d61d] hover:underline">Privacy Policy</NuxtLink>
                and understand my information will be used to provide marketing consultation services.
              </span>
            </label>

            <button
              type="submit"
              class="w-full rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white font-semibold py-3 text-xs sm:text-sm shadow-sm transition-colors"
            >
              Submit
            </button>

            <p v-if="submitted" class="text-center text-xs font-semibold text-[#66ab11] pt-1">
              Thank you! Your Strategy Audit request has been received. I will respond within 24 hours.
            </p>
          </form>
        </div>
      </div>
    </section>

    <!-- 4. FREQUENTLY ASKED QUESTIONS -->
    <section class="py-16 bg-[#f8fafc]">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Frequently Asked Questions</h2>
        </div>

        <FaqAccordion :items="contactFaqs" />
      </div>
    </section>

    <!-- 5. SERVICE AREAS -->
    <section class="py-16 bg-[#f8fafc] pt-4">
      <div class="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(15,23,42,0.04)] p-8 sm:p-10 text-center">
          <h2 class="text-xl font-bold text-[#1a2b42]">Service Areas</h2>
          <p class="mt-2 text-xs font-semibold text-[#1a2b42]">
            Serving businesses nationwide with strong presence in:
          </p>

          <ul class="mt-5 space-y-2.5 text-xs text-[#5c6b7f] inline-block text-left">
            <li v-for="area in serviceAreas" :key="area" class="flex items-center gap-2.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[#86d61d] shrink-0" />
              <span>{{ area }}</span>
            </li>
          </ul>

          <p class="mt-6 text-[11px] font-medium text-[#5c6b7f]">
            US-friendly hours • <span class="text-[#86d61d]">Remote consultations</span>
          </p>

          <div class="border-t border-slate-100 mt-5 pt-4">
            <p class="text-[11px] text-[#6c7a8c]">
              Based out India • All client work delivered remotely with US business hours support
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. READY TO START YOUR NEXT 90 DAYS OF GROWTH? -->
    <section
      class="py-16 text-white text-center"
      style="background: linear-gradient(105deg, #7bc01d 0%, #3a7c38 45%, #072f5f 100%)"
    >
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Ready to Start Your Next 90 Days of Growth?</h2>
        <p class="mt-3 text-xs sm:text-sm text-white/90 leading-relaxed">
          Let’s map your path to visibility, leads, and conversions. I’ll review your business goals and show you how
          to achieve measurable results.
        </p>
        <div class="mt-7">
          <a
            href="https://calendly.com/free-consulting-meet/30min?month=2026-12"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white hover:bg-slate-50 text-[#74bf14] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            Book Your Free SEO &amp; Website Audit
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Calendar, MessageCircle, Mic } from 'lucide-vue-next'

useHead({
  title: 'Contact Ranu Patel – Web Strategy & SEO Consultant | RP Web Expert'
})

const serviceOptions = [
  'Strategy Audit',
  'Local SEO',
  'Google Business Profile Management',
  'Web Design & Development',
  'Conversion Optimization',
  'Digital Marketing'
]

const serviceAreas = [
  'Austin – WordPress & SEO strategy',
  'Chicago – Local SEO for law firms and SMBs',
  'Miami – Dental & healthcare web design',
  'San Diego – WordPress development & local SEO',
  'New York – Coaching & consultant websites'
]

const contactFaqs = [
  {
    q: 'Q1: How quickly will you respond to my inquiry?',
    a: 'I respond to most inquiries within 24 hours, often sooner. For urgent cases, WhatsApp and live chat are fastest. Every message is reviewed personally, not by a virtual assistant, so you always get an expert response.'
  },
  {
    q: 'Q2: What happens after I submit the form?',
    a: 'You’ll receive a confirmation email right away. I’ll review your details, and depending on your request, I’ll either reply directly or schedule a 30-minute strategy call to discuss your needs.'
  },
  {
    q: 'Q3: Do you provide pricing in the first consultation?',
    a: 'Yes. During the initial consultation, I provide a transparent pricing range based on your business goals. No hidden costs, no unnecessary upsells—just clarity.'
  },
  {
    q: 'Q4: What should I prepare before our first call?',
    a: 'If you already have a website, share the link and any analytics data available. If not, just bring clarity about your business goals and challenges. That’s enough to get started.'
  },
  {
    q: 'Q5: How do you handle my data and privacy?',
    a: 'Your information is secure and never shared. I use it only to understand your needs and provide accurate recommendations. All communications remain 100% confidential.'
  }
]

const submitted = ref(false)
const form = reactive({
  name: '',
  email: '',
  phone: '',
  website: '',
  businessType: 'Legal Services',
  cityState: '',
  marketingSpend: 'Under $2,000/month',
  services: [] as string[],
  challenge: '',
  agreed: false
})

function handleSubmit() {
  submitted.value = true
}
</script>
