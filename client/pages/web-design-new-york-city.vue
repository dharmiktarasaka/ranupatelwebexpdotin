<template>
  <CityLandingPage :config="webDesignNycConfig" />
</template>

<script setup lang="ts">
import { webDesignNycConfig } from '~/data/cityPagesData'

useHead({ title: webDesignNycConfig.pageTitle })
</script>
