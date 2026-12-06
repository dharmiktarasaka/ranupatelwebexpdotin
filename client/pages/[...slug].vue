<template>
  <WpClonedPage :slug="normalizedSlug" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const route = useRoute()

const normalizedSlug = computed(() => {
  const raw = Array.isArray(route.params.slug) ? route.params.slug.join('/') : String(route.params.slug || '')
  return raw.replace(/^\/+|\/+$/g, '')
})

// Redirect legacy WordPress slugs that have dedicated Nuxt pages
if (normalizedSlug.value === 'about-me') {
  await navigateTo('/about', { replace: true })
} else if (normalizedSlug.value === 'aio-seo-services-usa-2026') {
  await navigateTo('/aio-seo-services', { replace: true })
} else if (normalizedSlug.value === 'local-seo-for-coaches-usa-2026') {
  await navigateTo('/local-seo-for-coaches', { replace: true })
}
</script>
