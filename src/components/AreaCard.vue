<template>
  <Card class="gap-3 border-0 p-4 shadow-lg" role="region" aria-label="Kawasan terpilih">
    <div class="flex items-start gap-3">
      <VisitSign :status="status.id" class="mt-0.5 size-9" />
      <div class="min-w-0 flex-1">
        <h2 class="text-base leading-snug font-bold">{{ area.name }}</h2>
        <p class="text-sm text-muted-foreground">{{ status.label }}</p>
      </div>
      <Button variant="ghost" size="icon" class="-mt-2 -mr-2 size-11" aria-label="Tutup" @click="$emit('close')">
        <X class="size-5" />
      </Button>
    </div>
    <Button as-child class="h-11">
      <RouterLink :to="getAreaPath(area)">Lihat detail</RouterLink>
    </Button>
  </Card>
</template>

<script setup>
import { computed } from 'vue'
import { X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import VisitSign from '@/components/VisitSign.vue'
import { getVisitStatus } from '@/services/visitStatus'
import { getAreaPath } from '@/utils'

const props = defineProps({
  area: { type: Object, required: true }
})

defineEmits(['close'])

const status = computed(() => getVisitStatus(props.area.type))
</script>
