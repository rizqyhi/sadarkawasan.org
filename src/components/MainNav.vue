<template>
  <div class="px-8 pb-8">
    <h1 class="app-title my-4">
      <img src="../assets/logo.png" alt="Logo Sadarkawasan" width="140" class="mx-auto">
    </h1>

    <p class="mb-6 italic">Mengetahui, memahami, menyadari ke mana kita akan pergi.</p>

    <nav class="app-nav" aria-label="Menu utama">
      <ul>
        <li v-for="menu in menus" :key="menu.route" class="py-2">
          <RouterLink
            :to="menu.route"
            class="border-b-3 border-transparent pb-0.5 whitespace-nowrap"
            exact-active-class="is-active border-primary/30!"
          >
            <span class="mr-3" aria-hidden="true">{{ menu.icon }}</span>
            {{ menu.name }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
defineProps({
  menus: { type: Array, default: () => [] }
})
</script>
