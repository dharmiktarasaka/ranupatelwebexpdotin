<template>
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <!-- Brand -->
      <NuxtLink to="/" class="text-xl font-extrabold tracking-tight text-[#86d61d] whitespace-nowrap">
        RP Web Expert
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]">
        <NuxtLink
          to="/"
          class="hover:text-[#86d61d] transition-colors"
          :class="{ 'text-[#86d61d] font-semibold': route.path === '/' }"
        >
          Home
        </NuxtLink>
        <NuxtLink
          to="/about"
          class="hover:text-[#86d61d] transition-colors"
          :class="{ 'text-[#86d61d] font-semibold': route.path === '/about' }"
        >
          About Me
        </NuxtLink>

        <!-- Services Dropdown -->
        <div class="relative group">
          <NuxtLink
            to="/services"
            class="inline-flex items-center gap-1 hover:text-[#86d61d] transition-colors py-5"
            :class="{ 'text-[#86d61d] font-semibold': isServicesActive }"
          >
            Services
            <ChevronDown class="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
          </NuxtLink>
          <div
            class="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-64 bg-white border-t-2 border-t-[#86d61d] border-x border-b border-slate-100 shadow-xl z-50 divide-y divide-slate-100"
          >
            <div
              v-for="item in serviceLinks"
              :key="item.label"
              class="relative group/sub"
            >
              <NuxtLink
                :to="item.to"
                class="flex items-center justify-between px-5 py-3 text-[13px] hover:bg-[#f8fafc] group-hover/sub:text-[#86d61d] transition-colors"
                :class="
                  isItemActive(item)
                    ? 'text-[#86d61d] font-semibold bg-[#f8fafc]'
                    : 'text-[#64748b] font-normal'
                "
              >
                <span>{{ item.label }}</span>
                <ChevronRight
                  v-if="item.children"
                  class="w-3.5 h-3.5 group-hover/sub:text-[#86d61d] transition-colors"
                  :class="isItemActive(item) ? 'text-[#86d61d]' : 'text-[#64748b]'"
                />
              </NuxtLink>

              <!-- Submenu for Local SEO Services -->
              <div
                v-if="item.children"
                class="invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition-all duration-150 absolute left-full top-0 w-64 bg-white border-t-2 border-t-[#86d61d] border-x border-b border-slate-100 shadow-xl z-50 divide-y divide-slate-100"
              >
                <NuxtLink
                  v-for="sub in item.children"
                  :key="sub.label"
                  :to="sub.to"
                  class="block px-5 py-3 text-[13px] hover:bg-[#f8fafc] hover:text-[#86d61d] transition-colors"
                  :class="
                    route.path === sub.to
                      ? 'text-[#86d61d] font-semibold bg-[#f8fafc]'
                      : 'text-[#64748b] font-normal'
                  "
                >
                  {{ sub.label }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <a
          href="https://portfolio.tarasaka.com/"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-[#86d61d] transition-colors"
        >
          Portfolio
        </a>
        <NuxtLink
          to="/blog"
          class="hover:text-[#86d61d] transition-colors"
          :class="{ 'text-[#86d61d] font-semibold': route.path.startsWith('/blog') }"
        >
          Blog
        </NuxtLink>
        <NuxtLink
          to="/contact-me"
          class="hover:text-[#86d61d] transition-colors"
          :class="{ 'text-[#86d61d] font-semibold': route.path === '/contact-me' }"
        >
          Contact
        </NuxtLink>
      </nav>

      <!-- CTA + Mobile toggle -->
      <div class="flex items-center gap-3">
        <NuxtLink
          to="/contact-me"
          class="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
        >
          Book Strategy Audit
        </NuxtLink>

        <button
          type="button"
          class="mobile-toggle-btn md:hidden p-2 rounded-md text-[#1a2b42] hover:bg-slate-100"
          aria-label="Toggle menu"
          @click="mobileOpen = !mobileOpen"
        >
          <Menu v-if="!mobileOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="mobileOpen" class="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto">
      <NuxtLink
        to="/"
        class="block px-3 py-2 rounded-md text-sm font-medium hover:bg-[#f1f9e6]"
        :class="route.path === '/' ? 'text-[#86d61d] font-semibold' : 'text-[#1a2b42]'"
        @click="mobileOpen = false"
      >
        Home
      </NuxtLink>
      <NuxtLink
        to="/about"
        class="block px-3 py-2 rounded-md text-sm font-medium hover:bg-[#f1f9e6]"
        :class="route.path === '/about' ? 'text-[#86d61d] font-semibold' : 'text-[#1a2b42]'"
        @click="mobileOpen = false"
      >
        About Me
      </NuxtLink>

      <!-- Mobile Services Accordion -->
      <div>
        <button
          type="button"
          class="mobile-services-btn w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium hover:bg-[#f1f9e6]"
          :class="isServicesActive ? 'is-active text-[#86d61d] font-semibold' : 'text-[#1a2b42]'"
          @click="mobileServicesOpen = !mobileServicesOpen"
        >
          <span>Services</span>
          <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': mobileServicesOpen }" />
        </button>
        <div v-show="mobileServicesOpen" class="pl-4 mt-1 space-y-1 border-l border-slate-200 ml-3">
          <NuxtLink
            v-for="item in serviceLinks"
            :key="item.label"
            :to="item.to"
            class="block px-3 py-1.5 text-xs hover:text-[#86d61d]"
            :class="isItemActive(item) ? 'text-[#86d61d] font-semibold' : 'text-[#64748b]'"
            @click="mobileOpen = false"
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>

      <a
        href="https://portfolio.tarasaka.com/"
        target="_blank"
        rel="noopener noreferrer"
        class="block px-3 py-2 rounded-md text-sm font-medium text-[#1a2b42] hover:bg-[#f1f9e6]"
        @click="mobileOpen = false"
      >
        Portfolio
      </a>
      <NuxtLink
        v-for="link in mobileLinks"
        :key="link.label"
        :to="link.to"
        class="block px-3 py-2 rounded-md text-sm font-medium hover:bg-[#f1f9e6]"
        :class="route.path === link.to ? 'text-[#86d61d] font-semibold' : 'text-[#1a2b42]'"
        @click="mobileOpen = false"
      >
        {{ link.label }}
      </NuxtLink>
      <NuxtLink
        to="/contact-me"
        class="block w-full text-center px-4 py-2.5 rounded-md bg-[#86d61d] text-white text-sm font-semibold mt-2"
        @click="mobileOpen = false"
      >
        Book Strategy Audit
      </NuxtLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-vue-next'

interface ServiceLink {
  label: string
  to: string
  children?: Array<{ label: string; to: string }>
}

const route = useRoute()
const mobileOpen = ref(false)
const mobileServicesOpen = ref(false)

const serviceLinks: ServiceLink[] = [
  { label: 'AIO SEO Services — USA 2026', to: '/aio-seo-services' },
  {
    label: 'Local SEO Services',
    to: '/local-seo-services',
    children: [
      { label: 'Local SEO for Coaches – USA 2025', to: '/local-seo-for-coaches' }
    ]
  },
  { label: 'SEO for Coaches in the USA', to: '/seo-for-coaches-usa' },
  { label: 'SEO Audit Services', to: '/seo-audit-services' },
  { label: 'Web Design Services', to: '/web-design-services' },
  { label: 'Web Design California', to: '/web-design-california' },
  { label: 'Web Design Chicago', to: '/web-design-chicago' },
  { label: 'Web Design Los Angeles', to: '/web-design-los-angeles' },
  { label: 'WordPress Developer New York', to: '/wordpress-developer-new-york' },
  { label: 'Web Design New York City', to: '/web-design-new-york-city' },
  { label: 'WordPress developer San Diego', to: '/wordpress-developer-san-diego' },
  { label: 'Roofing Marketing Experts', to: '/roofing-marketing-experts' },
  { label: 'Washington', to: '/wordpress-developer-washington' }
]

const mobileLinks = [
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact-me' }
]

function isItemActive(item: ServiceLink): boolean {
  if (route.path === item.to) return true
  return Boolean(item.children?.some((c) => c.to === route.path))
}

const isServicesActive = computed(
  () => route.path === '/services' || serviceLinks.some((item) => isItemActive(item))
)
</script>

<style scoped>
/* Prevent WordPress / Hello Elementor [type="button"] pink (#c36) rules from leaking into the site header */
.mobile-toggle-btn,
.mobile-toggle-btn:hover,
.mobile-toggle-btn:focus,
.mobile-toggle-btn:active,
.mobile-services-btn,
.mobile-services-btn:hover,
.mobile-services-btn:focus,
.mobile-services-btn:active {
  border: 0 !important;
  outline: none !important;
  box-shadow: none !important;
  background-color: transparent !important;
}

.mobile-toggle-btn,
.mobile-toggle-btn:focus,
.mobile-toggle-btn:active {
  color: #1a2b42 !important;
}

.mobile-toggle-btn:hover {
  background-color: #f1f5f9 !important;
  color: #1a2b42 !important;
}

.mobile-services-btn {
  display: flex !important;
  width: 100% !important;
  color: #1a2b42 !important;
}

.mobile-services-btn.is-active,
.mobile-services-btn.is-active:hover,
.mobile-services-btn.is-active:focus {
  color: #86d61d !important;
}

.mobile-services-btn:hover {
  background-color: #f1f9e6 !important;
}
</style>
