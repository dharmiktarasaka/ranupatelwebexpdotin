<template>
  <CityLandingPage :config="losAngelesConfig" />
</template>

<script setup lang="ts">
import { losAngelesConfig } from '~/data/cityPagesData'

useHead({ title: losAngelesConfig.pageTitle })
</script>
