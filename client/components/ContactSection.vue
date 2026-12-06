<template>
  <section id="contact" :class="hideHeader ? 'pb-20 bg-[#f8fafc]' : 'py-20 bg-[#f8fafc]'">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Heading -->
      <div v-if="!hideHeader" class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl sm:text-4xl font-bold text-[#1a2b42] tracking-tight">
          Let's Grow Your Business Online
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#5c6b7f] leading-relaxed">
          Whether you're planning a new website, improving Local SEO, optimising your Google Business Profile, or
          preparing for AI Search, let's start with a conversation about your goals.
        </p>
      </div>

      <!-- Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Form Card -->
        <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-100 shadow-sm p-7 sm:p-8">
          <h3 class="text-lg font-bold text-[#1a2b42] mb-6">Send a Message</h3>

          <form class="space-y-4" @submit.prevent="handleSubmit">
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
                  <option value="AI Search Visibility">AI Search Visibility</option>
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

        <!-- Sidebar Cards -->
        <div class="lg:col-span-5 space-y-6">
          <!-- WhatsApp Card -->
          <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-7">
            <div class="flex items-center gap-3.5 mb-3">
              <div class="w-11 h-11 rounded-xl bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center shrink-0">
                <WhatsAppIcon class="w-5 h-5" />
              </div>
              <h3 class="text-base font-bold text-[#1a2b42]">WhatsApp</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed mb-5">
              Quick questions? Message me directly on WhatsApp for faster responses.
            </p>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Message on WhatsApp</span>
              <WhatsAppIcon class="w-4 h-4" />
            </a>
          </div>

          <!-- Voice Message Card -->
          <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-7">
            <div class="flex items-center gap-3.5 mb-3">
              <div class="w-11 h-11 rounded-xl bg-[#f1f9e6] text-[#86d61d] flex items-center justify-center shrink-0">
                <Mic class="w-5 h-5" />
              </div>
              <h3 class="text-base font-bold text-[#1a2b42]">Voice Message</h3>
            </div>
            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed mb-5">
              Prefer to speak? Leave a voice message and I'll get back to you.
            </p>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Leave Voice Message</span>
              <WhatsAppIcon class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Mic } from 'lucide-vue-next'

defineProps<{
  hideHeader?: boolean
}>()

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

function handleSubmit() {
  submitted.value = true
}
</script>
