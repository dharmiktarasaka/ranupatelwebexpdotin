<template>
  <section id="insights" class="py-20 bg-[#f8fafc]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1a2b42] tracking-tight">
          <slot name="title">{{ title }}</slot>
        </h2>
        <p class="mt-3 text-xs sm:text-sm text-[#5c6b7f] leading-relaxed" :class="{ italic: italicSubtitle }">
          {{ subtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
        <article
          v-for="post in blogPosts"
          :key="post.title"
          class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
        >
          <!-- Natural 396:262 aspect ratio with shrink-0 so flexbox never squishes or crops the thumbnail -->
          <NuxtLink :to="`/${post.slug}`" class="relative shrink-0 w-full overflow-hidden bg-slate-100 block" style="aspect-ratio: 396 / 262;">
            <img :src="post.image" :alt="post.title" class="w-full h-full object-cover block" />
            <span
              class="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#86d61d] text-white text-[10px] font-bold tracking-wide uppercase shadow-sm"
            >
              {{ post.category }}
            </span>
          </NuxtLink>

          <!-- Card Content -->
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-base font-bold text-[#1a2b42] leading-snug mb-3">
                <NuxtLink :to="`/${post.slug}`" class="hover:text-[#86d61d] transition-colors">
                  {{ post.title }}
                </NuxtLink>
              </h3>
              <p class="text-xs text-[#5c6b7f] leading-relaxed mb-5">
                {{ post.excerpt }}
              </p>
            </div>

            <div>
              <NuxtLink :to="`/${post.slug}`" class="text-[11px] font-bold text-[#86d61d] hover:underline uppercase">
                READ MORE »
              </NuxtLink>
            </div>
          </div>

          <!-- Footer Meta -->
          <div class="px-6 py-3.5 border-t border-slate-100 text-[11px] text-[#6c7a8c] flex items-center gap-2">
            <span>{{ post.date }}</span>
            <span>•</span>
            <span>{{ post.comments }}</span>
          </div>
        </article>
      </div>

      <div class="flex justify-center mt-10">
        <NuxtLink
          to="/blog"
          class="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#86d61d] text-[#86d61d] hover:bg-[#f1f9e6] text-xs sm:text-sm font-semibold transition-colors"
        >
          <span>View All Articles</span>
          <ArrowRight class="w-4 h-4" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { blogPosts } from '~/data/homeData'

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    italicSubtitle?: boolean
  }>(),
  {
    title: 'Research, Guides & Practical Insights',
    subtitle:
      'Educational articles based on real-world observations, website reviews, Local SEO research, and AI Search developments.',
    italicSubtitle: false
  }
)
</script>
