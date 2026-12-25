<template>
  <div class="flex min-h-full flex-col gap-6 p-4">
    <RouterLink to="/" class="app-title flex items-center gap-3 px-2 pt-2">
      <img src="../assets/logo.png" alt="" class="size-12">
      <span class="text-xl leading-tight font-bold">Sadar<br>Kawasan</span>
    </RouterLink>

    <nav class="app-nav" aria-label="Menu utama">
      <ul class="space-y-1">
        <li v-for="menu in menus" :key="menu.route">
          <RouterLink
            :to="menu.route"
            :class="[
              'relative isolate flex min-h-11 items-center gap-3 rounded-md px-3 text-sm hover:bg-muted',
              { 'is-active font-bold text-accent-foreground': isActive(menu.route) }
            ]"
          >
            <SlidingPill v-if="isActive(menu.route)" name="menu" class="rounded-md bg-accent" />
            <component :is="menu.icon" v-if="menu.icon" class="size-5 shrink-0" aria-hidden="true" />
            {{ menu.name }}
          </RouterLink>
        </li>
      </ul>
    </nav>

    <p class="px-3 text-xs text-muted-foreground">Mengetahui, memahami, menyadari ke mana kita akan pergi.</p>

    <ThemeSwitcher class="mt-auto" />
  </div>
</template>

<script setup>
import SlidingPill from '@/components/SlidingPill.vue'
import ThemeSwitcher from '@/components/ThemeSwitcher.vue'
import { useActiveMenu } from '@/utils/navigation'

defineProps({
  menus: { type: Array, default: () => [] }
})

const { isActive } = useActiveMenu()
</script>
