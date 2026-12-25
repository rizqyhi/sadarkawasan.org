<template>
  <div class="relative w-[min(400px,calc(100vw-20px))] rounded-md bg-background px-2 py-1 shadow-lg">
    <Search class="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" aria-hidden="true" />
    <Input
      v-model="term"
      type="search"
      placeholder="Cari kawasan..."
      aria-label="Cari kawasan"
      class="border-0 pl-9 text-base shadow-none md:text-base"
    />
  </div>
</template>

<script setup>
import { Search } from '@lucide/vue'
import { Input } from '@/components/ui/input'

const term = defineModel({ type: String, default: '' })
</script>
