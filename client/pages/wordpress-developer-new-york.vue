<template>
  <CityLandingPage :config="wpNewYorkConfig" />
</template>

<script setup lang="ts">
import { wpNewYorkConfig } from '~/data/cityPagesData'

useHead({ title: wpNewYorkConfig.pageTitle })
</script>
