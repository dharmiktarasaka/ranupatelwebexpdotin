<template>
  <div class="max-w-3xl mx-auto px-4 py-24 text-center text-sm text-[#5c6b7f]">
    Redirecting to portfolio...
  </div>
</template>

<script setup lang="ts">
await navigateTo('https://portfolio.tarasaka.com/', { external: true })
</script>
