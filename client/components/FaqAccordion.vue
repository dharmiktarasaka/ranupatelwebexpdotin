<template>
  <div class="space-y-3.5">
    <div
      v-for="(item, idx) in items"
      :key="item.q"
      class="bg-white rounded-xl border border-slate-100/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] overflow-hidden transition-shadow hover:shadow-[0_4px_16px_rgba(15,23,42,0.07)]"
    >
      <button
        type="button"
        class="w-full px-7 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
        :aria-expanded="openIndex === idx"
        @click="toggle(idx)"
      >
        <span class="text-sm sm:text-[15px] font-bold text-[#1a2b42]">{{ item.q }}</span>
        <ChevronDown
          class="w-4 h-4 text-[#1a2b42] shrink-0 transition-transform duration-200 stroke-[2.25]"
          :class="{ 'rotate-180': openIndex === idx }"
        />
      </button>
      <div
        v-show="openIndex === idx"
        class="px-7 pb-5 text-sm text-[#5c6b7f] leading-relaxed border-t border-slate-100 pt-3.5"
      >
        {{ item.a }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

defineProps<{
  items: Array<{ q: string; a: string }>
}>()

const openIndex = ref<number | null>(null)

function toggle(idx: number) {
  openIndex.value = openIndex.value === idx ? null : idx
}
</script>
