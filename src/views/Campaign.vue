<template>
  <Page>
    <template #header>Media dan Kampanye</template>

    <section>
      <SectionTitle>Video edukasi</SectionTitle>
      <LoadError v-if="videos.hasFailed" title="Video tidak dapat dimuat" @retry="load(videos)" />
      <Loading v-else-if="videos.isLoading"><Skeleton class="aspect-video max-w-md rounded-xl" /></Loading>
      <ul v-else class="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        <li v-for="video in videos.items" :key="video.id">
          <button
            type="button"
            class="group block w-full rounded-xl text-left outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            @click="play(video)"
          >
            <span class="relative block overflow-hidden rounded-xl bg-black">
              <img :src="getVideoThumbnail(video.url)" alt="" class="aspect-video w-full object-cover">
              <span class="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-black/75 text-white group-hover:bg-black">
                <Play class="size-5 fill-current" aria-hidden="true" />
              </span>
            </span>
            <span class="mt-3 block font-bold"><span class="sr-only">Putar video: </span>{{ video.title }}</span>
          </button>
        </li>
      </ul>
    </section>

    <section class="mt-14">
      <SectionTitle>Dari Instagram</SectionTitle>
      <LoadError v-if="feeds.hasFailed" title="Kiriman Instagram tidak dapat dimuat" @retry="load(feeds)" />
      <Loading v-else-if="feeds.isLoading" />
      <ul v-else class="grid items-start gap-4 sm:grid-cols-2 wide:grid-cols-3">
        <li v-for="feed in feeds.items" :key="feed.id"><InstagramPost :feed="feed" /></li>
      </ul>
    </section>

    <Dialog v-model:open="isPlaying">
      <DialogContent class="p-4 sm:max-w-4xl">
        <DialogTitle class="pr-8 text-base">{{ currentVideo.title }}</DialogTitle>
        <DialogDescription class="sr-only">Pemutar video</DialogDescription>
        <iframe
          class="aspect-video w-full rounded-md"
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
import { onMounted, reactive, ref, shallowRef } from 'vue'
import { Play } from '@lucide/vue'
import InstagramPost from '@/components/InstagramPost.vue'
import LoadError from '@/components/LoadError.vue'
import Loading from '@/components/Loading.vue'
import Page from '@/components/Page.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import instagramFeedService from '@/services/instagramFeedService'
import videoService from '@/services/videoService'

const videos = reactive({ service: videoService, items: [], isLoading: true, hasFailed: false })
const feeds = reactive({ service: instagramFeedService, items: [], isLoading: true, hasFailed: false })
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

async function load (list) {
  list.isLoading = true
  list.hasFailed = false

  try {
    list.items = await list.service.getAll()
  } catch (err) {
    console.error(err)
    list.hasFailed = true
  } finally {
    list.isLoading = false
  }
}

onMounted(() => {
  load(videos)
  load(feeds)
})
</script>
