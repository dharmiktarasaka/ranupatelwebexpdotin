<template>
  <div class="bg-[#f8fafc] min-h-screen">
    <!-- Hero Header -->
    <section class="bg-white border-b border-slate-100 py-14 sm:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span
          class="inline-flex items-center px-3.5 py-1 rounded-full bg-[#f1f9e6] text-[#66a80f] text-xs font-semibold tracking-wide uppercase mb-4"
        >
          Blog &amp; Resources
        </span>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1a2b42] tracking-tight">
          Latest <span class="text-[#86d61d]">Insights &amp; Guides</span>
        </h1>
        <p class="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#5c6b7f] leading-relaxed">
          Practical guides on Local SEO, Website Strategy, Google Business Profile optimisation, WordPress development, and AI Search Visibility.
        </p>

        <!-- Search Bar -->
        <div class="mt-8 max-w-xl mx-auto">
          <div class="relative flex items-center">
            <Search class="w-4 h-4 text-[#6c7a8c] absolute left-4 pointer-events-none" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search 127+ articles (e.g. Local SEO, WordPress, Ahmedabad, Dental...)"
              class="w-full pl-11 pr-24 py-3 rounded-xl border border-slate-200 bg-[#f8fafc] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#86d61d]/40 focus:border-[#86d61d] text-sm text-[#1a2b42] transition-all"
            />
            <button
              v-if="searchQuery"
              type="button"
              @click="searchQuery = ''"
              class="absolute right-3 px-2.5 py-1 text-xs font-medium text-[#5c6b7f] hover:text-[#1a2b42]"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Category Filters + Grid -->
    <section class="py-12 sm:py-14">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Category Pills -->
        <div class="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            @click="selectCategory('')"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border"
            :class="
              selectedCategory === ''
                ? 'bg-[#86d61d] text-white border-[#86d61d]'
                : 'bg-white text-[#475569] border-slate-200 hover:border-[#86d61d] hover:text-[#1a2b42]'
            "
          >
            All Articles ({{ allPosts.length }})
          </button>
          <button
            v-for="cat in topCategories"
            :key="cat.slug"
            type="button"
            @click="selectCategory(cat.slug)"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border"
            :class="
              selectedCategory === cat.slug
                ? 'bg-[#86d61d] text-white border-[#86d61d]'
                : 'bg-white text-[#475569] border-slate-200 hover:border-[#86d61d] hover:text-[#1a2b42]'
            "
          >
            {{ cat.name }} ({{ cat.count }})
          </button>
        </div>

        <!-- Result Count -->
        <div class="flex items-center justify-between text-xs text-[#6c7a8c] mb-6">
          <span>
            Showing {{ paginatedPosts.length }} of {{ filteredPosts.length }} articles
            <template v-if="selectedCategoryName"> in <strong class="text-[#1a2b42]">{{ selectedCategoryName }}</strong></template>
            <template v-if="searchQuery.trim()"> matching "<strong class="text-[#1a2b42]">{{ searchQuery.trim() }}</strong>"</template>
          </span>
          <span v-if="totalPages > 1">Page {{ currentPage }} of {{ totalPages }}</span>
        </div>

        <!-- Empty State -->
        <div
          v-if="filteredPosts.length === 0"
          class="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm"
        >
          <p class="text-base font-semibold text-[#1a2b42]">No articles matched your search.</p>
          <p class="mt-2 text-sm text-[#5c6b7f]">Try clearing your search or selecting another category.</p>
          <button
            type="button"
            @click="resetFilters"
            class="mt-5 inline-flex items-center px-5 py-2.5 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs font-semibold transition-colors"
          >
            Show All Articles
          </button>
        </div>

        <!-- Posts Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <article
            v-for="post in paginatedPosts"
            :key="post.slug"
            class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
          >
            <NuxtLink
              :to="`/${post.slug}`"
              class="relative shrink-0 w-full overflow-hidden bg-slate-100 block group"
              style="aspect-ratio: 16 / 9;"
            >
              <img
                :src="post.featuredImage || '/images/blog-1.jpg'"
                :alt="post.title"
                loading="lazy"
                @error="onImgError"
                class="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
              />
              <span
                v-if="post.categories && post.categories.length"
                class="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#86d61d] text-white text-[10px] font-bold tracking-wide uppercase shadow-sm"
              >
                {{ post.categories[0].name }}
              </span>
            </NuxtLink>

            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h2 class="text-base font-bold text-[#1a2b42] leading-snug mb-3 line-clamp-2">
                  <NuxtLink :to="`/${post.slug}`" class="hover:text-[#86d61d] transition-colors">
                    {{ post.title }}
                  </NuxtLink>
                </h2>
                <p class="text-xs text-[#5c6b7f] leading-relaxed mb-5 line-clamp-3">
                  {{ post.excerpt }}
                </p>
              </div>

              <div>
                <NuxtLink
                  :to="`/${post.slug}`"
                  class="inline-flex items-center gap-1 text-[11px] font-bold text-[#86d61d] hover:underline uppercase"
                >
                  READ MORE »
                </NuxtLink>
              </div>
            </div>

            <div class="px-6 py-3.5 border-t border-slate-100 text-[11px] text-[#6c7a8c] flex items-center justify-between gap-2">
              <span>{{ post.date }}</span>
              <span>{{ post.readingTime }} min read</span>
            </div>
          </article>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="mt-12 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            :disabled="currentPage <= 1"
            @click="goToPage(currentPage - 1)"
            class="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#1a2b42] hover:border-[#86d61d] disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            Previous
          </button>

          <button
            v-for="p in visiblePages"
            :key="p"
            type="button"
            @click="goToPage(p)"
            class="w-9 h-9 rounded-lg border text-xs font-semibold transition-colors"
            :class="
              p === currentPage
                ? 'bg-[#86d61d] text-white border-[#86d61d]'
                : 'bg-white text-[#475569] border-slate-200 hover:border-[#86d61d] hover:text-[#1a2b42]'
            "
          >
            {{ p }}
          </button>

          <button
            type="button"
            :disabled="currentPage >= totalPages"
            @click="goToPage(currentPage + 1)"
            class="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#1a2b42] hover:border-[#86d61d] disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Search } from 'lucide-vue-next'
import blogIndexData from '~/data/blogIndex.json'

interface BlogCategory {
  name: string
  slug: string
}

interface BlogPostMeta {
  slug: string
  title: string
  description: string
  excerpt: string
  date: string
  publishedTime: string
  author: string
  categories: BlogCategory[]
  featuredImage: string
  readingTime: number
}

const route = useRoute()
const router = useRouter()

useHead({
  title: 'Web Design & SEO Blog | Ranu Patel Web Expert Tips',
  meta: [
    {
      name: 'description',
      content:
        "Explore Ranu Patel's blog for expert tips on local SEO, web design, Google AI Overviews & digital strategy. Actionable guides for US and global service businesses."
    }
  ]
})

const allPosts = blogIndexData as BlogPostMeta[]
const PAGE_SIZE = 12

const searchQuery = ref(typeof route.query.q === 'string' ? route.query.q : '')
const selectedCategory = ref(typeof route.query.category === 'string' ? route.query.category : '')
const currentPage = ref(Math.max(1, Number(route.query.page) || 1))

const topCategories = computed(() => {
  const counts = new Map<string, { name: string; slug: string; count: number }>()
  for (const post of allPosts) {
    for (const cat of post.categories || []) {
      const existing = counts.get(cat.slug)
      if (existing) {
        existing.count++
      } else {
        counts.set(cat.slug, { name: cat.name, slug: cat.slug, count: 1 })
      }
    }
  }
  return Array.from(counts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)
})

const selectedCategoryName = computed(() => {
  if (!selectedCategory.value) return ''
  const match = topCategories.value.find((c) => c.slug === selectedCategory.value)
  if (match) return match.name
  for (const post of allPosts) {
    const found = post.categories?.find((c) => c.slug === selectedCategory.value)
    if (found) return found.name
  }
  return selectedCategory.value.replace(/-/g, ' ')
})

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const cat = selectedCategory.value
  return allPosts.filter((post) => {
    if (cat && !post.categories?.some((c) => c.slug === cat)) {
      return false
    }
    if (q) {
      const haystack = `${post.title} ${post.excerpt} ${(post.categories || []).map((c) => c.name).join(' ')}`.toLowerCase()
      return haystack.includes(q)
    }
    return true
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / PAGE_SIZE)))

const paginatedPosts = computed(() => {
  const page = Math.min(currentPage.value, totalPages.value)
  const start = (page - 1) * PAGE_SIZE
  return filteredPosts.value.slice(start, start + PAGE_SIZE)
})

const visiblePages = computed(() => {
  const total = totalPages.value
  const cur = Math.min(currentPage.value, total)
  const pages: number[] = []
  const start = Math.max(1, cur - 2)
  const end = Math.min(total, cur + 2)
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

watch([searchQuery, selectedCategory], () => {
  currentPage.value = 1
})

function selectCategory(slug: string) {
  selectedCategory.value = slug
  router.replace({ query: { ...route.query, category: slug || undefined, page: undefined } })
}

function resetFilters() {
  searchQuery.value = ''
  selectedCategory.value = ''
  currentPage.value = 1
  router.replace({ query: {} })
}

function goToPage(page: number) {
  currentPage.value = Math.min(Math.max(1, page), totalPages.value)
  router.replace({ query: { ...route.query, page: currentPage.value > 1 ? String(currentPage.value) : undefined } })
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function onImgError(e: Event) {
  const img = e.target as HTMLImageElement
  if (img && !img.dataset.fallbackApplied) {
    img.dataset.fallbackApplied = '1'
    img.src = '/images/blog-1.jpg'
  }
}
</script>
