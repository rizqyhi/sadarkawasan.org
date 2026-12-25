<template>
  <article class="mb-4 rounded-md border border-primary/5 bg-primary/1 p-4">
    <h3 class="mb-2 font-medium">
      <a :href="post.url" target="_blank" rel="noopener">{{ post.title }} <span aria-hidden="true">↗</span></a>
    </h3>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div v-html="post.excerpt" />
  </article>
</template>

<script setup>
defineProps({
  post: { type: Object, required: true }
})
</script>
