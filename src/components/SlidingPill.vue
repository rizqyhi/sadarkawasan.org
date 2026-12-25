<template>
  <!-- Marks the current choice. Pills with the same name slide from one choice to the next -->
  <motion.span :layout-id="layoutId" :transition="slide" class="absolute inset-0 -z-10" aria-hidden="true" />
</template>

<script setup>
import { motion } from 'motion-v'
import { shouldAnimate, slide } from '@/utils/motion'

const props = defineProps({
  name: { type: String, required: true }
})

// Without a name there is nothing to slide from, the pill is simply there
const layoutId = shouldAnimate() ? props.name : undefined
</script>
