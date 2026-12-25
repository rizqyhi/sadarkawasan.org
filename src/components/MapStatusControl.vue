<template>
  <ToggleGroup
    type="single"
    variant="segment"
    :spacing="0.5"
    :model-value="current"
    class="grid w-full grid-cols-[repeat(auto-fit,minmax(4.25rem,1fr))] rounded-lg bg-muted p-0.5"
    aria-label="Status kunjungan"
    @update:model-value="select"
  >
    <ToggleGroupItem
      v-for="option in options"
      :key="option.id"
      :value="option.id"
      :title="option.label"
      class="h-10 gap-1 px-1 text-xs"
    >
      <SlidingPill v-if="option.id === current" name="status" class="rounded-md bg-card shadow-sm dark:bg-input/45" />
      <VisitSign v-if="option.id !== 'all'" :status="option.id" class="size-4" />
      {{ option.short }}
    </ToggleGroupItem>
  </ToggleGroup>
</template>

<script setup>
import { computed } from 'vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import SlidingPill from '@/components/SlidingPill.vue'
import VisitSign from '@/components/VisitSign.vue'
import { allTypes, getTypesByStatus, visitStatuses } from '@/services/visitStatus'

// The same list of types the "jenis kawasan" menu changes
const selectedTypes = defineModel({ type: Array, required: true })

const options = [
  { id: 'all', short: 'Semua', label: 'Semua kawasan', types: allTypes },
  ...Object.values(visitStatuses).map(status => ({ ...status, types: getTypesByStatus(status.id) }))
]

const current = computed(() => options.find(({ types }) => {
  return types.length === selectedTypes.value.length && types.every(type => selectedTypes.value.includes(type))
})?.id ?? '')

function select (id) {
  const option = options.find(option => option.id === id)

  if (option) {
    selectedTypes.value = option.types
  }
}
</script>
