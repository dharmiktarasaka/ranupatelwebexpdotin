<template>
  <BlogPostView v-if="isBlogPost" :slug="normalizedSlug" />
  <WpClonedPage v-else :slug="normalizedSlug" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import blogIndexData from '~/data/blogIndex.json'

const route = useRoute()

const normalizedSlug = computed(() => {
  const raw = Array.isArray(route.params.slug) ? route.params.slug.join('/') : String(route.params.slug || '')
  return raw.replace(/^\/+|\/+$/g, '')
})

// Never let static asset or internal JSON paths recurse through the catch-all page
if (
  /^(_wp|_blog|wp-content|images|_nuxt)\//.test(normalizedSlug.value) ||
  /\.(json|css|js|map|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot)$/i.test(normalizedSlug.value)
) {
  throw createError({ statusCode: 404, statusMessage: 'Page Not Found', fatal: false })
}

// Redirect legacy WordPress slugs that have dedicated Nuxt pages
if (normalizedSlug.value === 'about-me') {
  await navigateTo('/about', { replace: true })
} else if (normalizedSlug.value === 'contact') {
  await navigateTo('/contact-me', { replace: true })
} else if (normalizedSlug.value === 'aio-seo-services-usa-2026') {
  await navigateTo('/aio-seo-services', { replace: true })
} else if (normalizedSlug.value === 'local-seo-for-coaches-usa-2026') {
  await navigateTo('/local-seo-for-coaches', { replace: true })
} else if (/^blog\/page\/(\d+)$/.test(normalizedSlug.value)) {
  const pageNum = normalizedSlug.value.match(/^blog\/page\/(\d+)$/)?.[1]
  await navigateTo(`/blog?page=${pageNum}`, { replace: true })
} else if (/^category\/([^/]+)(?:\/page\/\d+)?$/.test(normalizedSlug.value)) {
  const catSlug = normalizedSlug.value.match(/^category\/([^/]+)/)?.[1]
  await navigateTo(`/blog?category=${catSlug}`, { replace: true })
}

const blogSlugs = new Set((blogIndexData as Array<{ slug: string }>).map((p) => p.slug))
const isBlogPost = computed(() => blogSlugs.has(normalizedSlug.value))
</script>
