<template>
  <footer class="bg-[#073566] text-white pt-16 pb-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
        <!-- Col 1: Brand & Service Areas -->
        <div class="lg:col-span-4 space-y-6">
          <div>
            <h3 class="text-xl font-bold text-white mb-3">RP Web Expert</h3>
            <p class="text-sm text-slate-200 leading-relaxed">
              RP Web Expert provides Local SEO &amp; Web Strategy services for SMBs across the USA. From legal and
              dental practices to home service companies and coaches, I help businesses rank locally and turn visits
              into booked calls.
            </p>
          </div>
          <div>
            <h4 class="text-sm font-bold text-white mb-2">Service Areas</h4>
            <p class="text-xs text-slate-300 leading-relaxed">
              Based in Ahmedabad, India | Serving businesses nationwide — with strong presence in:<br />
              Austin • Miami • Chicago • Orlando • Tampa • Raleigh-Durham • Atlanta • Denver • San Diego • New York
            </p>
          </div>
        </div>

        <!-- Col 2: Quick Links -->
        <div class="lg:col-span-2">
          <h4 class="text-sm font-bold text-white mb-4">Quick Links</h4>
          <ul class="space-y-2.5 text-sm text-slate-200">
            <li><NuxtLink to="/about" class="hover:text-[#86d61d] transition-colors">About Me</NuxtLink></li>
            <li><NuxtLink to="/seo-audit-services" class="hover:text-[#86d61d] transition-colors">Strategy Audit</NuxtLink></li>
            <li><NuxtLink to="/local-seo-services" class="hover:text-[#86d61d] transition-colors">Local SEO Services</NuxtLink></li>
            <li><NuxtLink to="/blog" class="hover:text-[#86d61d] transition-colors">Blog &amp; Insights</NuxtLink></li>
            <li><NuxtLink to="/contact-me" class="hover:text-[#86d61d] transition-colors">Contact</NuxtLink></li>
            <li><NuxtLink to="/" class="hover:text-[#86d61d] transition-colors">SiteMap</NuxtLink></li>
          </ul>
        </div>

        <!-- Col 3: Services -->
        <div class="lg:col-span-3">
          <h4 class="text-sm font-bold text-white mb-4">Services</h4>
          <ul class="space-y-2.5 text-sm text-slate-200">
            <li><NuxtLink to="/seo-audit-services" class="hover:text-[#86d61d] transition-colors">90-Minute Strategy Audit</NuxtLink></li>
            <li><NuxtLink to="/local-seo-services" class="hover:text-[#86d61d] transition-colors">Local SEO for Service Businesses</NuxtLink></li>
            <li><NuxtLink to="/google-business-profile" class="hover:text-[#86d61d] transition-colors">Google Business Profile</NuxtLink></li>
            <li><NuxtLink to="/web-design-services" class="hover:text-[#86d61d] transition-colors">Conversion-Focused Web Design</NuxtLink></li>
            <li>
              <NuxtLink to="/local-seo-services" class="hover:text-[#86d61d] transition-colors">
                Review System &amp; Reputation Management
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Col 4: Registered Office & Connect -->
        <div class="lg:col-span-3 space-y-4">
          <h4 class="text-sm font-bold text-white">Registered Office (India)</h4>
          <div class="text-sm text-slate-200 leading-relaxed space-y-1">
            <p class="font-medium text-white">RP Web Expert</p>
            <p>Harmony Homes 3, Vasant Nagar, Ognaj, Ahmedabad, Gujarat 380060, India</p>
            <p class="pt-1 flex items-start gap-1.5 text-xs text-slate-200">
              <MapPin class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>Serving U.S. businesses in ET/PT time zones</span>
            </p>
          </div>

          <div>
            <p class="text-xs font-semibold text-white mb-3">Connect:</p>
            <div class="flex flex-wrap gap-2.5">
              <a
                v-for="social in socials"
                :key="social.label"
                :href="social.href || undefined"
                :target="social.href ? '_blank' : undefined"
                :rel="social.href ? 'noopener noreferrer' : undefined"
                :aria-label="social.label"
                :title="social.label"
                class="w-8 h-8 rounded-full bg-white/20 hover:bg-[#86d61d] text-white flex items-center justify-center transition-colors"
              >
                <component :is="social.icon" v-if="social.icon" class="w-4 h-4" />
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="w-4 h-4"
                  aria-hidden="true"
                >
                  <path v-for="(d, idx) in social.paths" :key="idx" :d="d" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="pt-8 text-center space-y-3">
        <p class="text-sm text-white">
          Educational resources on Local SEO, Website Strategy, Google Business Profile, AI Search Visibility, and
          Digital Growth.
        </p>
        <p class="text-xs text-slate-300">
          © 2026 Ranu Patel WebExpert | Real Stories. Real Growth.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-200 pt-1">
          <NuxtLink to="/privacy-policy" class="hover:text-[#86d61d] transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/refund-cancellation-policy" class="hover:text-[#86d61d] transition-colors">
            Refund &amp; Cancellation Policy
          </NuxtLink>
          <NuxtLink to="/terms-and-conditions" class="hover:text-[#86d61d] transition-colors">
            Terms &amp; Conditions
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import {
  MapPin,
  Linkedin,
  Facebook,
  Youtube,
  Instagram,
  Globe
} from 'lucide-vue-next'

interface SocialItem {
  label: string
  href: string
  icon?: any
  paths?: string[]
}

const socials: SocialItem[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rashi-ranu-patel/', icon: Linkedin },
  { label: 'Facebook', href: 'https://www.facebook.com/ranupatelwebexpert', icon: Facebook },
  { label: 'YouTube', href: 'https://www.youtube.com/@ranupatelwebexpert2097', icon: Youtube },
  { label: 'Instagram', href: 'https://www.instagram.com/ranupatelwebexpert/', icon: Instagram },
  { label: 'Website', href: 'https://ranupatelwebexpert.com/', icon: Globe },
  {
    label: 'X',
    href: 'https://x.com/Ranupatelweb',
    paths: ['M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z']
  },
  {
    label: 'Pinterest',
    href: 'https://in.pinterest.com/ranupatelwebexpert/',
    paths: ['M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.281a.3.3 0 01.069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z']
  },
  {
    label: 'Medium',
    href: 'https://medium.com/@ranupatelwebexpert',
    paths: ['M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z']
  },
  {
    label: 'Blogspot',
    href: 'https://ranupateldigitalexpert.blogspot.com/',
    paths: ['M16.5 3H8.25A5.25 5.25 0 003 8.25v7.5A5.25 5.25 0 008.25 21h7.5A5.25 5.25 0 0021 15.75v-4.5A1.5 1.5 0 0019.5 9.75h-.75a.75.75 0 01-.75-.75V8.25A5.25 5.25 0 0012.75 3H16.5zm-7.5 4.5h3.75a1.5 1.5 0 010 3H9a1.5 1.5 0 010-3zm6 9H9a1.5 1.5 0 010-3h6a1.5 1.5 0 010 3z']
  },
  {
    label: 'Truelancer',
    href: 'https://www.truelancer.com/freelancer/rashipatel',
    paths: ['M5 5h14v3h-5.25v11h-3.5V8H5V5z']
  },
  {
    label: 'Guru',
    href: 'https://www.guru.com/freelancers/ranu-patel-webexpert',
    paths: ['M12 3a9 9 0 100 18 9 9 0 000-18zm0 3.25a5.75 5.75 0 014.43 2.09l-2.16 1.8A2.95 2.95 0 0012 9.05a2.95 2.95 0 102.82 3.85H12v-2.4h5.65c.1.5.15 1 .15 1.5A5.8 5.8 0 1112 6.25z']
  }
]
</script>
