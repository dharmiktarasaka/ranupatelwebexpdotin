<template>
  <div>
    <!-- 1. HERO BANNER WITH CAPITOL BG -->
    <section class="relative overflow-hidden bg-[#1b2e1e] text-white py-20 lg:py-28">
      <img
        src="/images/washington/hero-capitol.jpg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-50"
      />
      <div
        class="absolute inset-0"
        style="background: linear-gradient(110deg, rgba(13, 28, 18, 0.72) 0%, rgba(45, 92, 32, 0.55) 60%, rgba(115, 180, 28, 0.55) 100%)"
      />

      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight">
            WordPress Developer in Washington for Custom Business Websites
          </h1>
          <p class="mt-3 text-xs sm:text-sm text-white/90 font-medium">
            Choosing WordPress Development for Business Sites – Washington
          </p>
        </div>
      </div>
    </section>

    <!-- 2. WASHINGTON INTRO + FLOATING CONNECT WITH ME FORM -->
    <section class="relative py-16 bg-white overflow-visible">
      <img
        src="/images/washington/white-abstract.jpg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-40"
      />

      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <!-- Left Washington Intro -->
          <div class="lg:col-span-7 space-y-5 pt-2">
            <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">Washington</h2>
            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
              Overflowing with its very own interesting history, the Washington city in the United States has been
              created as a perplexing and layered city in the course of the most recent centuries. Being the capital of
              one of the most remarkable nations in the world, the present Washington city fills in as a middle point for
              officials, business investors, explorers, understudies and a few different experts and foundations.
            </p>
            <p class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed">
              With a genuine desert environment, high precipitation in the Seattle region, the main tropical jungle in
              the lower 48 states, and the rough Cascade Mountains, Washington City ends up being one of the most
              assorted states in the USA. Washington is acknowledged by numerous individuals as an incredible spot to
              live. There are many possibilities for the ideal individual in the Nation’s Capital as it is loaded up
              with many sorts of open positions. You can look for so many web development opportunities in Washington
              City to help your online business.
              <NuxtLink
                to="/essential-wordpress-developer-services-washington-2024"
                class="text-[#86d61d] font-semibold hover:underline ml-1"
              >
                Read: Essential WordPress Developer Services in Washington →
              </NuxtLink>
            </p>
          </div>

          <!-- Right Floating Connect With Me Card -->
          <div id="wa-connect-form" class="lg:col-span-5 lg:-mt-28">
            <div class="rounded-lg overflow-hidden shadow-2xl bg-[#2d2d2d] border border-slate-700/40">
              <div class="bg-[#86d61d] text-[#1a2b42] text-center py-3 px-4 font-bold text-base">
                Connect With Me
              </div>

              <form class="p-5 space-y-2.5 text-xs text-[#1a2b42]" @submit.prevent="submitted = true">
                <input
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Name"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <input
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="Email"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <input
                  v-model="form.website"
                  type="url"
                  placeholder="Website Url"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <input
                  v-model="form.phone"
                  type="tel"
                  placeholder="Phone"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />
                <select v-model="form.service" class="w-full rounded bg-white px-3 py-2 focus:outline-none">
                  <option value="">Choose Your Option</option>
                  <option v-for="s in roofingServicesList" :key="s" :value="s">{{ s }}</option>
                </select>
                <select v-model="form.budget" class="w-full rounded bg-white px-3 py-2 focus:outline-none">
                  <option value="">What is Your Budget?</option>
                  <option v-for="b in roofingBudgets" :key="b" :value="b">{{ b }}</option>
                </select>
                <textarea
                  v-model="form.details"
                  rows="3"
                  placeholder="Brief a bit more about your requirement"
                  class="w-full rounded bg-white px-3 py-2 focus:outline-none"
                />

                <div class="pt-1 flex justify-center">
                  <button
                    type="submit"
                    class="px-7 py-2 rounded bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-semibold text-xs transition-colors"
                  >
                    Submit &gt;
                  </button>
                </div>

                <p v-if="submitted" class="text-xs text-[#86d61d] font-medium text-center pt-1">
                  Thank you! Your inquiry has been received.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. ALTERNATING IMAGE + TEXT SECTIONS -->
    <section
      v-for="(sec, idx) in waContentSections"
      :key="sec.title"
      class="py-16"
      :class="idx % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Image Column -->
          <div
            class="lg:col-span-5"
            :class="idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'"
          >
            <div
              class="relative overflow-hidden shadow-md bg-slate-100"
              :class="
                idx % 2 === 0
                  ? 'rounded-tl-[70px] rounded-br-[70px] rounded-tr-2xl rounded-bl-2xl'
                  : 'rounded-tr-[70px] rounded-bl-[70px] rounded-tl-2xl rounded-br-2xl'
              "
            >
              <img :src="sec.image" :alt="sec.title" class="w-full h-64 sm:h-72 object-cover block" />
              <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 py-3.5">
                <p class="text-xs sm:text-sm font-semibold text-white">{{ sec.title }}</p>
              </div>
            </div>
          </div>

          <!-- Text Column -->
          <div
            class="lg:col-span-7 space-y-4"
            :class="idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'"
          >
            <h2 class="text-2xl sm:text-3xl font-bold text-[#1a2b42] tracking-tight">{{ sec.title }}</h2>
            <p
              v-for="p in sec.paragraphs"
              :key="p"
              class="text-xs sm:text-sm text-[#5c6b7f] leading-relaxed"
            >
              {{ p }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. RESEARCH, GUIDES & PRACTICAL INSIGHTS -->
    <BlogInsightsSection />

    <!-- 5. READY TO DISCUSS YOUR PROJECT? CTA STRIP -->
    <section class="bg-[#86d61d] text-[#1a2b42]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
        <p class="text-base sm:text-lg font-bold text-white">Ready to Discuss Your Project?</p>

        <a
          href="tel:+919016289684"
          class="inline-flex items-center gap-2 text-base sm:text-lg font-bold text-[#1a2b42] hover:underline"
        >
          <Smartphone class="w-5 h-5" />
          <span>+91-9016289684</span>
        </a>

        <a
          href="#wa-connect-form"
          class="inline-flex items-center gap-1.5 px-6 py-3 bg-[#1e293b] hover:bg-[#0f172a] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
        >
          <span>GET A FREE QUOTE</span>
          <ChevronRight class="w-4 h-4" />
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ChevronRight, Smartphone } from 'lucide-vue-next'
import { roofingBudgets, roofingServicesList } from '~/data/roofingData'

useHead({
  title: 'WordPress Developer in Washington | Custom SEO Websites | RP Web Expert'
})

const submitted = ref(false)
const form = reactive({
  name: '',
  email: '',
  website: '',
  phone: '',
  service: '',
  budget: '',
  details: ''
})

const waContentSections = [
  {
    title: 'WordPress Developers Washington',
    image: '/images/washington/sec-1.jpg',
    paragraphs: [
      'With a more than productive CMS and fame that goes past the breaking point set by the sky, WordPress development has brought to one of the most intriguing occasions of the continuous tech upheaval. Cost-adequacy is another explanation for why WordPress is so famous for website development nowadays. A number of WordPress Developers from Washington are acknowledging this popularity.',
      'This framework is generally utilized by WordPress Developers around the world. The sites made through this innovation are exceptionally viable and highlighted. WordPress Developers from Washington view it as the most effortless interaction to redo a website. There are high chances are to be found through some WordPress Developers from Washington who is expert in tweaking layouts and topics on WordPress. You can easily hire the best WordPress Developers in Washington to develop great websites that sync with your business.'
    ]
  },
  {
    title: 'Washington Freelance WordPress Developers',
    image: '/images/washington/sec-2.jpg',
    paragraphs: [
      'Would you like to make a profoundly intuitive blog or website that would fascinate the spectators and bait them to embrace your thoughts? Then, at that point, you most certainly need to recruit a devoted Washington freelance WordPress developer who will have thorough information about the change to WordPress customization and combination. You can hire a Washington freelance WordPress developer for every transformation to WordPress management you needed.',
      'Do making and dealing with a website for business fear you? Assuming indeed, WordPress development is the best answer for you. Hire Washington freelance WordPress developers and they will make one of a kind business websites and online blogs which are not difficult to manage.'
    ]
  },
  {
    title: 'WordPress Services Washington',
    image: '/images/washington/sec-3.jpg',
    paragraphs: [
      'Having more than 60 million individuals across the world utilizing this service, WordPress appears to have offered an interesting, however, most likely the ideal answer for each business need out there. With websites turning out to be increasingly intricate, dealing with their substance is likewise becoming monotonous. Help is within reach with incredible, open-source content management systems (CMS) accessible free of charge. WordPress services are such CMS with alluring subjects. And, when you start exploring the WordPress Services in Washington, you will find a lot more options available for you. Since WordPress is an effective means of contributing to a blog; WordPress services in Washington have effectively left an imprint in the modern web world.'
    ]
  },
  {
    title: 'Washington WordPress Developers',
    image: '/images/washington/sec-4.jpg',
    paragraphs: [
      'WordPress is one of the most famous and easily available content management systems and is broadly utilized by Washington WordPress Developers for building highlighted and simple to manage websites and online blogs. Its ease of use, adaptability, and flexibility has made it the hot most loved foundation of millions of entrepreneurs just as Washington website developers.',
      'There are something like 60 million sites that are utilizing WordPress structure to have separate blogs and websites. The widespread prevalence of WordPress owes to the elements of this platform. Also, an open-source project doesn’t bring about exceptionally high advancement costs. You can look for the Washington WordPress Developers online and hire the one that suits your technical requirements.'
    ]
  }
]
</script>
