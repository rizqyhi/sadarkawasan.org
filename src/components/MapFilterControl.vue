<template>
  <DropdownMenu :modal="false">
    <DropdownMenuTrigger as-child>
      <Button variant="link" class="bg-background text-base shadow-lg hover:no-underline">
        <span aria-hidden="true">🌲</span> Jenis Kawasan <ChevronDown />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" class="w-56">
      <template v-for="(group, index) in groups" :key="group.label">
        <DropdownMenuSeparator v-if="index" />
        <DropdownMenuGroup>
          <DropdownMenuLabel>{{ group.label }}</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            v-for="areaType in group.types"
            :key="areaType.shortname"
            :model-value="selectedTypes.includes(areaType.shortname)"
            @update:model-value="toggle(areaType.shortname, $event)"
            @select.prevent
          >
            {{ areaType.name }}
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </template>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup>
import { ChevronDown } from '@lucide/vue'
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
import conservationAreaTypes from '@/services/conservationAreaTypes'

const selectedTypes = defineModel({ type: Array, required: true })

const groups = [
  { label: 'Kawasan Suaka Alam', types: conservationAreaTypes.filter(area => area.type === 'ksa') },
  { label: 'Kawasan Pelestarian Alam', types: conservationAreaTypes.filter(area => area.type === 'kpa') }
]

function toggle (type, isSelected) {
  const others = selectedTypes.value.filter(selected => selected !== type)
  selectedTypes.value = isSelected ? [...others, type] : others
}
</script>
