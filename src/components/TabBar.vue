<template>
  <motion.nav
    layout-root
    class="tab-bar fixed inset-x-0 bottom-0 z-20 h-(--tabbar) border-t bg-card pb-[env(safe-area-inset-bottom)] wide:hidden"
    aria-label="Menu utama"
  >
    <ul class="mx-auto flex h-full max-w-xl">
      <li v-for="menu in menus" :key="menu.route" class="min-w-0 flex-1">
        <RouterLink
          :to="menu.route"
          :class="[
            'flex h-full flex-col items-center justify-center gap-0.5 text-[min(0.6875rem,3.5vw)] leading-[1.4] focus-visible:-outline-offset-3',
            isActive(menu.route) ? 'is-active font-bold text-primary' : 'text-muted-foreground'
          ]"
        >
          <span class="relative isolate px-3.5 py-1">
            <SlidingPill v-if="isActive(menu.route)" name="tab" class="rounded-full bg-accent" />
            <component :is="menu.icon" class="size-5" aria-hidden="true" />
          </span>
          {{ menu.short }}
        </RouterLink>
      </li>
    </ul>
  </motion.nav>
</template>

<script setup>
import { motion } from 'motion-v'
import SlidingPill from '@/components/SlidingPill.vue'
import { useActiveMenu } from '@/utils/navigation'

defineProps({
  menus: { type: Array, default: () => [] }
})

const { isActive } = useActiveMenu()
</script>
