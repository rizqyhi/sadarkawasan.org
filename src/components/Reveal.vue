<template>
  <Motion
    :as="as"
    :initial="{ opacity: 0, y: 16 }"
    :while-in-view="{ opacity: 1, y: 0 }"
    :in-view-options="{ once: true }"
    :transition="{ ...settle, delay: order * 0.05 }"
    data-reveal
  >
    <slot />
  </Motion>
</template>

<script setup>
import { Motion } from 'motion-v'
import { settle } from '@/utils/motion'

defineProps({
  as: { type: String, default: 'div' },
  // Position within its row, neighbours follow each other
  order: { type: Number, default: 0 }
})
</script>
