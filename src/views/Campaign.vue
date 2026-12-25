<template>
  <Page>
    <template #header>
      <span class="mr-1" aria-hidden="true">📣</span>
      Media &amp; Kampanye
    </template>

    <SectionTitle icon="💁‍♂️">Video Edukasi</SectionTitle>
    <Loading v-if="isLoadingVideos" />
    <div class="grid grid-cols-2 gap-6 lg:grid-cols-4">
      <button v-for="video in videos" :key="video.id" type="button" :class="tileClass" @click="play(video)">
        <img :src="getVideoThumbnail(video.url)" alt="" class="w-full">
        <span class="block p-3 text-left text-sm text-primary">{{ video.title }}</span>
      </button>
    </div>

    <SectionTitle icon="💁‍♀️" class="mt-12">Feed Instagram</SectionTitle>
    <Loading v-if="isLoadingInstagramFeeds" />
    <div class="grid grid-cols-2 gap-6 lg:grid-cols-4">
      <a
        v-for="feed in instagramFeeds"
        :key="feed.id"
        :href="`https://www.instagram.com/p/${feed.shortcode}`"
        target="_blank"
        rel="noopener"
        :class="[tileClass, 'aspect-square text-xs']"
      >
        <img :src="feed.image_url" :alt="feed.caption" class="size-full object-cover">
      </a>
    </div>

    <Dialog v-model:open="isPlaying">
      <DialogContent class="p-4 sm:max-w-4xl">
        <DialogTitle class="pr-8 text-base">{{ currentVideo.title }}</DialogTitle>
        <DialogDescription class="sr-only">Pemutar video</DialogDescription>
        <iframe
          class="aspect-video w-full"
          :src="`${currentVideo.url}?autoplay=1`"
          :title="currentVideo.title"
          allow="autoplay; encrypted-media; fullscreen"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        />
      </DialogContent>
    </Dialog>
  </Page>
</template>

<script setup>
import { onMounted, ref, shallowRef } from 'vue'
import Loading from '@/components/Loading.vue'
import Page from '@/components/Page.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import instagramFeedService from '@/services/instagramFeedService'
import videoService from '@/services/videoService'

const tileClass = 'block overflow-hidden rounded-xl shadow-[0_2px_20px_2px] shadow-primary/10 transition hover:-translate-y-1 hover:shadow-primary/20'

const videos = shallowRef([])
const isLoadingVideos = ref(true)
const instagramFeeds = shallowRef([])
const isLoadingInstagramFeeds = ref(true)
const currentVideo = shallowRef({})
const isPlaying = ref(false)

function getVideoThumbnail (videoUrl) {
  const videoId = videoUrl.match(/embed\/(.*)/)[1]
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
}

function play (video) {
  currentVideo.value = video
  isPlaying.value = true
}

async function load (service, items, isLoading) {
  try {
    items.value = await service.getAll()
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  load(videoService, videos, isLoadingVideos)
  load(instagramFeedService, instagramFeeds, isLoadingInstagramFeeds)
})
</script>
