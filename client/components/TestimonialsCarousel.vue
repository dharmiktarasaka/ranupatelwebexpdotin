<template>
  <div class="relative">
    <!-- Carousel row -->
    <div class="flex items-center gap-4">
      <button
        type="button"
        aria-label="Previous testimonials"
        class="flex w-8 h-8 sm:w-9 sm:h-9 rounded-full items-center justify-center text-slate-400 sm:text-slate-300 hover:text-[#86d61d] hover:bg-slate-50 transition-colors shrink-0"
        @click="prev"
      >
        <ChevronLeft class="w-5 h-5" />
      </button>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1">
        <div
          v-for="(item, idx) in visibleItems"
          :key="`${currentPage}-${idx}`"
          class="flex flex-col items-center text-center px-4 py-2"
        >
          <div class="w-11 h-11 rounded-full bg-[#86d61d] text-white flex items-center justify-center mb-5 shadow-sm">
            <Quote class="w-5 h-5 fill-current" />
          </div>
          <p class="text-sm italic text-[#475569] leading-relaxed">
            {{ item.quote }}
          </p>
          <p v-if="item.author" class="mt-4 text-sm font-bold text-[#1a2b42]">
            {{ item.author }}
          </p>
        </div>
      </div>

      <button
        type="button"
        aria-label="Next testimonials"
        class="flex w-8 h-8 sm:w-9 sm:h-9 rounded-full items-center justify-center text-slate-400 sm:text-slate-300 hover:text-[#86d61d] hover:bg-slate-50 transition-colors shrink-0"
        @click="next"
      >
        <ChevronRight class="w-5 h-5" />
      </button>
    </div>

    <!-- Pagination dots -->
    <div class="flex items-center justify-center gap-2.5 mt-10">
      <button
        v-for="dot in totalPages"
        :key="dot"
        type="button"
        :aria-label="`Page ${dot}`"
        class="transition-all rounded-full"
        :class="
          currentPage === dot - 1
            ? 'w-3 h-3 border-2 border-[#86d61d] bg-white ring-2 ring-[#86d61d]/20'
            : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400'
        "
        @click="currentPage = dot - 1"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-vue-next'
import { testimonials as defaultTestimonials } from '~/data/homeData'

const props = defineProps<{
  items?: Array<{ quote: string; author: string }>
}>()

const list = computed(() => props.items ?? defaultTestimonials)

const pageSize = 3
const currentPage = ref(0)
const totalPages = computed(() => Math.ceil(list.value.length / pageSize))

const visibleItems = computed(() => {
  const start = currentPage.value * pageSize
  return list.value.slice(start, start + pageSize)
})

function prev() {
  currentPage.value = (currentPage.value - 1 + totalPages.value) % totalPages.value
}

function next() {
  currentPage.value = (currentPage.value + 1) % totalPages.value
}
</script>
