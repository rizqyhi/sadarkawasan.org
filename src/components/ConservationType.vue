<template>
  <article class="grid gap-x-8 gap-y-4 border-t py-8 wide:grid-cols-3">
    <div>
      <div class="flex items-center gap-3">
        <VisitSign :status="status.id" class="size-10" />
        <div>
          <h3 class="text-xl font-bold">{{ area.name }}</h3>
          <p class="text-sm text-muted-foreground">{{ status.label }}</p>
        </div>
      </div>
    </div>
    <div class="wide:col-span-2">
      <p class="max-w-prose">{{ area.description }}</p>
      <ul class="mt-4 space-y-1.5">
        <li v-for="activity in area.activities" :key="activity.name" :class="['flex items-start gap-2.5 text-sm', marks[activity.type].class]">
          <component :is="marks[activity.type].icon" :class="['size-5 shrink-0', marks[activity.type].iconClass]" aria-hidden="true" />
          <span>
            <span class="sr-only">{{ marks[activity.type].label }}: </span>
            <strong v-if="activity.type !== 'do'">{{ activity.type === 'dont' ? `Tidak untuk ${activity.name.toLowerCase()}` : activity.name }}</strong>
            <template v-else>{{ activity.name }}</template>
          </span>
        </li>
      </ul>
      <Button as-child variant="outline" class="mt-5 h-11">
        <RouterLink :to="{ path: '/', query: { jenis: area.shortname } }">
          <Map aria-hidden="true" /> Lihat {{ area.name }} di peta
        </RouterLink>
      </Button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { Ban, Check, Map } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import VisitSign from '@/components/VisitSign.vue'
import { getVisitStatus } from '@/services/visitStatus'
import { signs } from '@/utils/signs'

const props = defineProps({
  area: { type: Object, required: true }
})

const marks = {
  do: { icon: Check, label: 'Boleh', class: 'text-sign-open-text' },
  limited: { icon: signs.limited.icon, label: 'Dibatasi', class: 'text-sign-limited-text', iconClass: signs.limited.class },
  dont: { icon: Ban, label: 'Dilarang', class: 'text-sign-closed-text' }
}
const status = computed(() => getVisitStatus(props.area.shortname))
</script>
