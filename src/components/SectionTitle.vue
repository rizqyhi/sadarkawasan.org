<template>
  <h3 class="mb-4 border-b pb-4 text-lg">
    <span v-if="icon" class="mr-1" aria-hidden="true">{{ icon }}</span>
    <slot />
  </h3>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '' }
})
</script>
