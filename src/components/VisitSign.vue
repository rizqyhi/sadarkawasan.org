<template>
  <component :is="signs[status].icon" :class="['shrink-0', signs[status].class]" :stroke-width="2.5" aria-hidden="true" />
</template>

<script setup>
import { signs } from '@/utils/signs'

defineProps({
  status: { type: String, required: true }
})
</script>
