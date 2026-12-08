<template>
  <div class="wp-cloned-wrapper">
    <div v-if="pending" class="max-w-5xl mx-auto px-4 py-24 text-center text-sm text-[#5c6b7f]">
      Loading page...
    </div>

    <div v-else-if="error || !pageData" class="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
      <h1 class="text-3xl font-bold text-[#1a2b42]">Page Not Found</h1>
      <p class="text-sm text-[#5c6b7f]">
        The page you are looking for could not be found in the site archive.
      </p>
      <NuxtLink
        to="/"
        class="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-[#86d61d] hover:bg-[#74bf14] text-white text-sm font-semibold transition-colors"
      >
        Back to Home
      </NuxtLink>
    </div>

    <!-- eslint-disable-next-line vue/no-v-html -->
    <div v-else ref="contentRef" class="wp-cloned-content" @click="handleContentClick" v-html="sanitizedHtml" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

interface WpPageData {
  route: string
  title: string
  description: string
  cssLinks: string[]
  inlineCss: string
  html: string
}

const props = defineProps<{
  slug: string
}>()

const cleanSlug = computed(() => props.slug.replace(/^\/+|\/+$/g, ''))
const contentRef = ref<HTMLElement | null>(null)

function hydrateLazyImages() {
  if (!contentRef.value) return
  const imgs = contentRef.value.querySelectorAll('img')
  imgs.forEach((img) => {
    const dataSrc = img.getAttribute('data-src') || img.getAttribute('data-lazy-src')
    if (dataSrc && (!img.getAttribute('src') || img.getAttribute('src')?.startsWith('data:image/svg+xml'))) {
      img.setAttribute('src', dataSrc)
    }
    const dataSrcset = img.getAttribute('data-srcset')
    if (dataSrcset) {
      img.setAttribute('srcset', dataSrcset)
    }
    img.classList.remove('lazyload', 'lazyloading')
  })
}

onMounted(() => hydrateLazyImages())


const requestFetch = useRequestFetch()

const { data: pageData, pending, error } = await useAsyncData<WpPageData | null>(
  () => `wp-page-${cleanSlug.value}`,
  async () => {
    const slug = cleanSlug.value
    if (!slug || /^(_wp|_blog|wp-content|images)\//.test(slug) || slug.endsWith('.json')) {
      return null
    }

    try {
      const res = await requestFetch<WpPageData>(`/_wp/${slug}.json`)
      if (!res || typeof res !== 'object' || !('html' in res)) {
        return null
      }
      return res
    } catch {
      return null
    }
  }
)

useHead(() => {
  if (!pageData.value) return {}
  return {
    title: pageData.value.title || 'RP Web Expert',
    meta: pageData.value.description
      ? [{ name: 'description', content: pageData.value.description }]
      : [],
    link: (pageData.value.cssLinks || []).map((href) => ({
      rel: 'stylesheet',
      href
    })),
    style: pageData.value.inlineCss
      ? [{ children: pageData.value.inlineCss }]
      : []
  }
})

const sanitizedHtml = computed(() => sanitizeWpHtml(pageData.value?.html))

watch(pageData, async () => {
  await nextTick()
  hydrateLazyImages()
})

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
</script>

<style scoped>
.wp-cloned-wrapper {
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
}

.wp-cloned-content :deep(img),
.wp-cloned-content :deep(video),
.wp-cloned-content :deep(iframe) {
  max-width: 100% !important;
  height: auto;
}

.wp-cloned-content :deep(table) {
  display: block;
  max-width: 100%;
  overflow-x: auto;
}
</style>

<style scoped>
.wp-cloned-wrapper {
  min-height: 60vh;
}
</style>
