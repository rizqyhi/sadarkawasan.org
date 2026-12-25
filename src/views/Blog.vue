<template>
  <Page>
    <template #header>
      <span class="mr-1" aria-hidden="true">📰</span>
      Blog dan tulisan
    </template>

    <p class="mb-6">Kumpulan tulisan dan artikel blog dari pegiat kampanye #SadarKawasan. Tautan mengarah ke blog/situs lain.</p>

    <BlogPost v-for="post in posts" :key="post.id" :post="post" />
  </Page>
</template>

<script setup>
import { onMounted, shallowRef } from 'vue'
import BlogPost from '@/components/BlogPost.vue'
import Page from '@/components/Page.vue'
import blogService from '@/services/blogService'

const posts = shallowRef([])

onMounted(async () => {
  posts.value = await blogService.getAllPosts()
})
</script>
