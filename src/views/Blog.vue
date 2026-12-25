<template>
  <Page>
    <template #header>Blog dan Tulisan</template>
    <template #intro>Kumpulan tulisan dari pegiat kampanye #SadarKawasan. Tautan mengarah ke blog lain.</template>

    <LoadError v-if="hasFailed" title="Tulisan tidak dapat dimuat" @retry="load" />
    <Loading v-else-if="isLoading" :rows="4" />
    <p v-else-if="!posts.length">Belum ada tulisan.</p>
    <BlogPost v-for="post in posts" v-else :key="post.id" :post="post" />
  </Page>
</template>

<script setup>
import { onMounted, ref, shallowRef } from 'vue'
import BlogPost from '@/components/BlogPost.vue'
import LoadError from '@/components/LoadError.vue'
import Loading from '@/components/Loading.vue'
import Page from '@/components/Page.vue'
import blogService from '@/services/blogService'

const posts = shallowRef([])
const isLoading = ref(true)
const hasFailed = ref(false)

async function load () {
  isLoading.value = true
  hasFailed.value = false

  try {
    posts.value = await blogService.getAllPosts()
  } catch (err) {
    console.error(err)
    hasFailed.value = true
  } finally {
    isLoading.value = false
  }
}

onMounted(load)
</script>
