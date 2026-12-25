<template>
  <DropdownMenu :modal="false">
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" class="relative size-11" :aria-label="label">
        <SlidersHorizontal class="size-5" />
        <span v-if="isFiltered" class="absolute top-2 right-2 size-2 rounded-full bg-primary" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-64">
      <template v-for="(group, index) in groups" :key="group.label">
        <DropdownMenuSeparator v-if="index" />
        <DropdownMenuGroup>
          <DropdownMenuLabel class="text-xs text-muted-foreground">{{ group.label }}</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            v-for="areaType in group.types"
            :key="areaType.shortname"
            :model-value="selectedTypes.includes(areaType.shortname)"
            class="min-h-11"
            @update:model-value="toggle(areaType.shortname, $event)"
            @select.prevent
          >
            {{ areaType.name }}
            <VisitSign :status="areaType.visit" class="ml-auto size-5!" />
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </template>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup>
import { computed } from 'vue'
import { SlidersHorizontal } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import VisitSign from '@/components/VisitSign.vue'
import conservationAreaTypes from '@/services/conservationAreaTypes'

const selectedTypes = defineModel({ type: Array, required: true })

const groups = [
  { label: 'Kawasan Suaka Alam', types: conservationAreaTypes.filter(area => area.type === 'ksa') },
  { label: 'Kawasan Pelestarian Alam', types: conservationAreaTypes.filter(area => area.type === 'kpa') }
]
const isFiltered = computed(() => selectedTypes.value.length < conservationAreaTypes.length)
const label = computed(() => isFiltered.value
  ? `Pilih jenis kawasan, ${selectedTypes.value.length} dari ${conservationAreaTypes.length} dipilih`
  : 'Pilih jenis kawasan'
)

function toggle (type, isSelected) {
  const others = selectedTypes.value.filter(selected => selected !== type)
  selectedTypes.value = isSelected ? [...others, type] : others
}
</script>
