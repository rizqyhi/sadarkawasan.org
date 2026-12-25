<template>
  <aside class="fixed inset-y-0 left-0 z-10 hidden w-58 overflow-y-auto border-r bg-card wide:block">
    <MainNav :menus="menus" />
  </aside>
  <main class="pb-(--tabbar) wide:ml-58 wide:pb-0">
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <!-- Keeps the search, filter and position of the map while reading about an area -->
        <KeepAlive include="ConservationArea">
          <component :is="Component" :key="$route.path" />
        </KeepAlive>
      </Transition>
    </RouterView>
  </main>
  <TabBar :menus="menus" />
</template>

<script setup>
import MainNav from '@/components/MainNav.vue'
import TabBar from '@/components/TabBar.vue'
import menus from '@/services/menu'
</script>
