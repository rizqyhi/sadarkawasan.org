<template>
  <div class="mb-8 grid gap-2 md:grid-cols-4 md:gap-8">
    <h4 class="font-bold">{{ area.name }}</h4>
    <div class="md:col-span-3">
      <p class="mb-4">{{ area.description }}</p>
      <ul v-if="area.activities" class="flex flex-wrap gap-2">
        <li v-for="activity in area.activities" :key="activity.name">
          <Badge variant="outline" :class="['px-4 py-1 text-sm whitespace-normal', getStyle(activity)]">
            <span aria-hidden="true">{{ icons[activity.type] }}</span>
            {{ activity.name }}
          </Badge>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { Badge } from '@/components/ui/badge'

defineProps({
  area: { type: Object, required: true }
})

const icons = { do: '✅', limited: '⚠️', dont: '🚫' }

function getStyle ({ type, highlight }) {
  if (type === 'dont') return 'border-destructive bg-destructive text-white'
  if (type === 'limited') return 'border-warning bg-warning text-neutral-900'

  return highlight ? 'border-brand bg-brand text-white' : 'border-brand text-brand'
}
</script>
