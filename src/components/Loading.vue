<template>
  <div role="status" aria-label="Memuat">
    <slot>
      <Skeleton v-for="n in rows" :key="n" class="mb-3 h-16" />
    </slot>
  </div>
</template>

<script setup>
import { Skeleton } from '@/components/ui/skeleton'

defineProps({
  rows: { type: Number, default: 3 }
})
</script>
