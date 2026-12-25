<template>
  <div class="relative flex-1">
    <Search class="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
    <Input
      v-model="term"
      type="search"
      placeholder="Cari nama kawasan"
      aria-label="Cari nama kawasan"
      autocomplete="off"
      class="h-11 border-0 bg-transparent pl-10 text-base shadow-none focus-visible:ring-0 md:text-base dark:bg-transparent"
    />
  </div>
</template>

<script setup>
import { Search } from '@lucide/vue'
import { Input } from '@/components/ui/input'

const term = defineModel({ type: String, default: '' })
</script>
