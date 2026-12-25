<template>
  <div>
    <MobileHeader :menus="menus" />
    <aside class="fixed inset-y-0 left-0 z-10 hidden w-1/4 overflow-y-auto bg-background shadow-[1px_0_50px_10px] shadow-brand/10 md:block">
      <MainNav :menus="menus" />
    </aside>
    <main class="pt-15 md:ml-[25%] md:pt-0">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<script setup>
import MainNav from '@/components/MainNav.vue'
import MobileHeader from '@/components/MobileHeader.vue'
import menus from '@/services/menu'
</script>
