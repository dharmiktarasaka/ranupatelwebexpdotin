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
                :href="social.href"
                :aria-label="social.label"
                class="w-8 h-8 rounded-full bg-white/20 hover:bg-[#86d61d] text-white flex items-center justify-center transition-colors"
              >
                <component :is="social.icon" class="w-4 h-4" />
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
  Globe,
  Share2,
  Bookmark,
  Link2,
  Compass,
  UserCheck
} from 'lucide-vue-next'

const socials = [
  { label: 'LinkedIn', href: '#contact', icon: Linkedin },
  { label: 'Facebook', href: '#contact', icon: Facebook },
  { label: 'YouTube', href: '#contact', icon: Youtube },
  { label: 'Instagram', href: '#contact', icon: Instagram },
  { label: 'WordPress', href: '#contact', icon: Globe },
  { label: 'Share', href: '#contact', icon: Share2 },
  { label: 'Pinterest', href: '#contact', icon: Bookmark },
  { label: 'Link', href: '#contact', icon: Link2 },
  { label: 'Google Business', href: '#contact', icon: Compass },
  { label: 'Profile', href: '#contact', icon: UserCheck }
]
</script>
