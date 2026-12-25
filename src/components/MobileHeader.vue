<template>
  <header class="fixed inset-x-0 top-0 z-10 flex h-15 items-center gap-2 bg-background px-3 shadow-[0_1px_10px_5px] shadow-brand/5 md:hidden">
    <Sheet v-model:open="isNavOpened">
      <SheetTrigger as-child>
        <Button variant="ghost" size="icon-lg" aria-label="Buka menu" class="text-brand">
          <Menu class="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" class="overflow-y-auto">
        <SheetTitle class="sr-only">Menu</SheetTitle>
        <SheetDescription class="sr-only">Navigasi situs Sadar Kawasan</SheetDescription>
        <MainNav :menus="menus" />
      </SheetContent>
    </Sheet>
    <span class="text-lg">Sadar Kawasan</span>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu } from '@lucide/vue'
import MainNav from '@/components/MainNav.vue'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

defineProps({
  menus: { type: Array, default: () => [] }
})

const route = useRoute()
const isNavOpened = ref(false)

watch(() => route.path, () => {
  isNavOpened.value = false
})
</script>
