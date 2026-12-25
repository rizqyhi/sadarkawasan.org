<template>
  <div class="flex flex-wrap items-center justify-between gap-2 pl-3">
    <p id="theme-label" class="text-xs text-muted-foreground">Tampilan</p>
    <ToggleGroup
      type="single"
      variant="segment"
      :spacing="0.5"
      :model-value="theme"
      class="rounded-lg bg-muted p-0.5"
      aria-labelledby="theme-label"
      @update:model-value="select"
    >
      <ToggleGroupItem
        v-for="{ id, name, icon } in themes"
        :key="id"
        :value="id"
        :aria-label="name"
        :title="name"
        class="h-8 w-9 px-0"
      >
        <SlidingPill v-if="id === theme" name="theme" class="rounded-md bg-card shadow-sm dark:bg-input/45" />
        <component :is="icon" aria-hidden="true" />
      </ToggleGroupItem>
    </ToggleGroup>
  </div>
</template>

<script setup>
import SlidingPill from '@/components/SlidingPill.vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { theme, themes } from '@/utils/theme'

function select (id) {
  // Pressing the current choice again would otherwise clear it
  if (id) {
    theme.value = id
  }
}
</script>
