<template>
  <ul>
    <li v-for="area in areas" :key="area.id" class="border-b last:border-0">
      <RouterLink
        :to="getAreaPath(area)"
        class="flex min-h-14 items-center gap-3 px-4 py-2.5 hover:bg-muted focus-visible:-outline-offset-3"
        @mouseenter="$emit('highlight', area.id)"
        @mouseleave="$emit('highlight', null)"
        @focus="$emit('highlight', area.id)"
        @blur="$emit('highlight', null)"
      >
        <VisitSign :status="getVisitStatus(area.type).id" class="size-6" />
        <span class="min-w-0">
          <span class="block text-sm font-bold">{{ area.name }}</span>
          <span class="block text-xs text-muted-foreground">{{ getVisitStatus(area.type).label }}</span>
        </span>
      </RouterLink>
    </li>
  </ul>
</template>

<script setup>
import VisitSign from '@/components/VisitSign.vue'
import { getVisitStatus } from '@/services/visitStatus'
import { getAreaPath } from '@/utils'

defineProps({
  areas: { type: Array, required: true }
})

defineEmits(['highlight'])
</script>
