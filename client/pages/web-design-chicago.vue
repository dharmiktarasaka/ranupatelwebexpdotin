<template>
  <CityLandingPage :config="chicagoConfig" />
</template>

<script setup lang="ts">
import { chicagoConfig } from '~/data/cityPagesData'

useHead({ title: chicagoConfig.pageTitle })
</script>
