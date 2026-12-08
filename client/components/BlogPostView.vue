<template>
  <div class="bg-[#f8fafc] min-h-screen">
    <!-- Top Banner / Breadcrumb -->
    <section class="bg-gradient-to-r from-[#1a2b42] to-[#0f3460] text-white py-10 sm:py-12">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-4">
          <NuxtLink to="/" class="hover:text-[#86d61d] transition-colors">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/blog" class="hover:text-[#86d61d] transition-colors">Blog</NuxtLink>
          <template v-if="post">
            <span>/</span>
            <span class="text-white/90 truncate max-w-xs sm:max-w-md">{{ post.title }}</span>
          </template>
        </nav>

        <div v-if="post" class="flex flex-wrap gap-2 mb-3">
          <NuxtLink
            v-for="cat in post.categories"
            :key="cat.slug"
            :to="`/blog?category=${cat.slug}`"
            class="px-2.5 py-0.5 rounded-full bg-[#86d61d] text-white text-[11px] font-semibold hover:bg-[#74bf14] transition-colors"
          >
            {{ cat.name }}
          </NuxtLink>
        </div>

        <h1 v-if="post" class="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight max-w-4xl">
          {{ post.title }}
        </h1>

        <div v-if="post" class="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <span class="inline-flex items-center gap-1.5">
            <User class="w-3.5 h-3.5 text-[#86d61d]" />
            {{ post.author || 'Ranu Patel' }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Calendar class="w-3.5 h-3.5 text-[#86d61d]" />
            {{ post.date }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Clock class="w-3.5 h-3.5 text-[#86d61d]" />
            {{ post.readingTime }} min read
          </span>
        </div>
      </div>
    </section>

    <!-- Main Content + Sidebar -->
    <section class="py-10 sm:py-14">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div v-if="pending" class="py-20 text-center text-sm text-[#5c6b7f]">
          Loading article...
        </div>

        <div v-else-if="error || !post" class="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
          <h2 class="text-2xl font-bold text-[#1a2b42]">Article Not Found</h2>
          <p class="mt-2 text-sm text-[#5c6b7f]">We could not load this blog post.</p>
          <NuxtLink
            to="/blog"
            class="mt-6 inline-flex items-center px-5 py-2.5 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-sm font-semibold transition-colors"
          >
            Back to Blog
          </NuxtLink>
        </div>

        <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- Article Column (Independently Scrollable on Desktop) -->
          <div class="lg:col-span-8 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2 blog-scroll-pane">
            <article class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div v-if="post.featuredImage" class="w-full bg-slate-100 overflow-hidden" style="aspect-ratio: 16 / 9;">
              <img
                :src="post.featuredImage"
                :alt="post.title"
                @error="onImgError"
                class="w-full h-full object-cover block"
              />
            </div>

            <div class="p-6 sm:p-10">
              <!-- eslint-disable-next-line vue/no-v-html -->
              <div class="wp-blog-prose" @click="handleContentClick" v-html="sanitizedContentHtml" />

              <!-- Prev / Next Navigation -->
              <div
                v-if="prevPost || nextPost"
                class="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <NuxtLink
                  v-if="prevPost"
                  :to="`/${prevPost.slug}`"
                  class="p-4 rounded-xl border border-slate-200 hover:border-[#86d61d] transition-colors group"
                >
                  <span class="text-[11px] font-semibold uppercase tracking-wide text-[#6c7a8c]">← Previous Article</span>
                  <p class="mt-1 text-sm font-bold text-[#1a2b42] group-hover:text-[#86d61d] line-clamp-2">
                    {{ prevPost.title }}
                  </p>
                </NuxtLink>
                <div v-else />

                <NuxtLink
                  v-if="nextPost"
                  :to="`/${nextPost.slug}`"
                  class="p-4 rounded-xl border border-slate-200 hover:border-[#86d61d] transition-colors text-right group"
                >
                  <span class="text-[11px] font-semibold uppercase tracking-wide text-[#6c7a8c]">Next Article →</span>
                  <p class="mt-1 text-sm font-bold text-[#1a2b42] group-hover:text-[#86d61d] line-clamp-2">
                    {{ nextPost.title }}
                  </p>
                </NuxtLink>
              </div>
            </div>
            </article>
          </div>

          <!-- Sidebar (Independently Scrollable on Desktop) -->
          <aside class="lg:col-span-4 space-y-6 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2 blog-scroll-pane">
            <!-- Search Box -->
            <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h3 class="text-sm font-bold text-[#1a2b42] mb-3">Search Articles</h3>
              <form @submit.prevent="submitSearch" class="flex gap-2">
                <input
                  v-model="sidebarQuery"
                  type="search"
                  placeholder="Search blog..."
                  class="flex-1 px-3.5 py-2 rounded-lg border border-slate-200 bg-[#f8fafc] text-xs text-[#1a2b42] focus:outline-none focus:ring-2 focus:ring-[#86d61d]/40 focus:border-[#86d61d]"
                />
                <button
                  type="submit"
                  class="px-4 py-2 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs font-semibold transition-colors"
                >
                  Go
                </button>
              </form>
            </div>

            <!-- CTA Box -->
            <div class="bg-[#1a2b42] text-white rounded-2xl p-6 shadow-sm">
              <h3 class="text-lg font-bold leading-snug">Want Better Local Rankings &amp; More Enquiries?</h3>
              <p class="mt-2 text-xs text-slate-300 leading-relaxed">
                Get a practical Website &amp; Local SEO audit tailored to your business goals.
              </p>
              <NuxtLink
                to="/contact-me"
                class="mt-4 inline-flex items-center justify-center w-full px-4 py-2.5 rounded-lg bg-[#86d61d] hover:bg-[#74bf14] text-white text-xs font-bold transition-colors"
              >
                Book a Strategy Call
              </NuxtLink>
            </div>

            <!-- Recent Posts -->
            <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h3 class="text-sm font-bold text-[#1a2b42] mb-4 pb-2 border-b border-slate-100">Recent Articles</h3>
              <div class="space-y-4">
                <NuxtLink
                  v-for="recent in recentPosts"
                  :key="recent.slug"
                  :to="`/${recent.slug}`"
                  class="flex items-start gap-3 group"
                >
                  <img
                    :src="recent.featuredImage || '/images/blog-1.jpg'"
                    :alt="recent.title"
                    loading="lazy"
                    @error="onImgError"
                    class="w-16 h-12 rounded-lg object-cover shrink-0 bg-slate-100"
                  />
                  <div class="min-w-0">
                    <p class="text-xs font-semibold text-[#1a2b42] group-hover:text-[#86d61d] transition-colors line-clamp-2 leading-snug">
                      {{ recent.title }}
                    </p>
                    <span class="text-[10px] text-[#6c7a8c] mt-1 block">{{ recent.date }}</span>
                  </div>
                </NuxtLink>
              </div>
              <NuxtLink
                to="/blog"
                class="mt-5 block text-center text-xs font-bold text-[#86d61d] hover:underline"
              >
                View All {{ allPosts.length }} Articles →
              </NuxtLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Calendar, Clock, User } from 'lucide-vue-next'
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

interface BlogPostFull extends BlogPostMeta {
  contentHtml: string
}

const props = defineProps<{
  slug: string
}>()

const router = useRouter()
const sidebarQuery = ref('')
const allPosts = blogIndexData as BlogPostMeta[]
const requestFetch = useRequestFetch()

const { data: post, pending, error } = await useAsyncData<BlogPostFull | null>(
  () => `blog-post-${props.slug}`,
  async () => {
    if (!props.slug || /^(_wp|_blog)\//.test(props.slug) || props.slug.endsWith('.json')) {
      return null
    }

    try {
      const res = await requestFetch<BlogPostFull>(`/_blog/${props.slug}.json`)
      if (!res || typeof res !== 'object' || !('contentHtml' in res)) {
        return null
      }
      return res
    } catch {
      return null
    }
  }
)

useHead(() => {
  if (!post.value) return {}
  return {
    title: `${post.value.title} | RP Web Expert`,
    meta: post.value.description
      ? [{ name: 'description', content: post.value.description }]
      : []
  }
})

const sanitizedContentHtml = computed(() => sanitizeWpHtml(post.value?.contentHtml))

const currentIndex = computed(() => allPosts.findIndex((p) => p.slug === props.slug))
const prevPost = computed(() => (currentIndex.value > 0 ? allPosts[currentIndex.value - 1] : null))
const nextPost = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < allPosts.length - 1 ? allPosts[currentIndex.value + 1] : null
)
const recentPosts = computed(() => allPosts.filter((p) => p.slug !== props.slug).slice(0, 5))

function submitSearch() {
  const q = sidebarQuery.value.trim()
  router.push({ path: '/blog', query: q ? { q } : {} })
}

function handleContentClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  const anchor = target?.closest('a') as HTMLAnchorElement | null
  if (!anchor) return
  const href = anchor.getAttribute('href')
  if (!href) return
  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#') ||
    anchor.target === '_blank'
  ) {
    return
  }
  if (href.startsWith('/')) {
    event.preventDefault()
    navigateTo(href)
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

<style scoped>
.blog-scroll-pane {
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
}
.blog-scroll-pane::-webkit-scrollbar {
  width: 6px;
}
.blog-scroll-pane::-webkit-scrollbar-track {
  background: transparent;
}
.blog-scroll-pane::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 9999px;
}
.blog-scroll-pane::-webkit-scrollbar-thumb:hover {
  background-color: #94a3b8;
}
.wp-blog-prose {
  color: #334155;
  font-size: 1rem;
  line-height: 1.75;
  overflow-wrap: break-word;
  word-wrap: break-word;
}
.wp-blog-prose :deep(h1),
.wp-blog-prose :deep(h2) {
  color: #1a2b42;
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 1.3;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}
.wp-blog-prose :deep(h3) {
  color: #1a2b42;
  font-weight: 700;
  font-size: 1.25rem;
  line-height: 1.35;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}
.wp-blog-prose :deep(h4) {
  color: #1a2b42;
  font-weight: 600;
  font-size: 1.1rem;
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
}
.wp-blog-prose :deep(p) {
  margin-bottom: 1.15rem;
}
.wp-blog-prose :deep(ul),
.wp-blog-prose :deep(ol) {
  margin-bottom: 1.25rem;
  padding-left: 1.5rem;
}
.wp-blog-prose :deep(ul) {
  list-style-type: disc;
}
.wp-blog-prose :deep(ol) {
  list-style-type: decimal;
}
.wp-blog-prose :deep(li) {
  margin-bottom: 0.45rem;
}
.wp-blog-prose :deep(a) {
  color: #66a80f;
  text-decoration: underline;
  font-weight: 500;
}
.wp-blog-prose :deep(a:hover) {
  color: #1a2b42;
}
.wp-blog-prose :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 0.75rem;
  margin: 1.5rem 0;
}
.wp-blog-prose :deep(blockquote) {
  border-left: 4px solid #86d61d;
  background: #f8fafc;
  padding: 1rem 1.25rem;
  margin: 1.5rem 0;
  border-radius: 0 0.5rem 0.5rem 0;
  font-style: italic;
  color: #475569;
}
.wp-blog-prose :deep(table) {
  display: block;
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
  margin: 1.5rem 0;
  font-size: 0.875rem;
}
.wp-blog-prose :deep(th),
.wp-blog-prose :deep(td) {
  border: 1px solid #e2e8f0;
  padding: 0.65rem 0.75rem;
  text-align: left;
}
.wp-blog-prose :deep(th) {
  background: #f8fafc;
  font-weight: 600;
  color: #1a2b42;
}
.wp-blog-prose :deep(pre),
.wp-blog-prose :deep(code) {
  background: #f1f5f9;
  border-radius: 0.375rem;
  font-size: 0.875rem;
}
.wp-blog-prose :deep(code) {
  padding: 0.15rem 0.35rem;
}
.wp-blog-prose :deep(pre) {
  padding: 1rem;
  overflow-x: auto;
  margin: 1.25rem 0;
}
</style>
