<template>
  <a
    :href="`https://www.instagram.com/p/${feed.shortcode}`"
    target="_blank"
    rel="noopener"
    class="group block overflow-hidden rounded-xl bg-card hover:bg-muted"
  >
    <!-- Links to Instagram images expire, the caption stays readable without them -->
    <img
      v-if="!hasFailed"
      :src="feed.image_url"
      alt=""
      loading="lazy"
      class="aspect-square w-full object-cover"
      @error="hasFailed = true"
    >
    <span class="block p-4">
      <span class="line-clamp-5 text-sm">{{ caption }}</span>
      <span class="mt-3 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        {{ formatDate(feed.timestamp * 1000) }}
        <ExternalLink class="size-4" aria-label="Buka di Instagram" />
      </span>
    </span>
  </a>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ExternalLink } from '@lucide/vue'
import { formatDate } from '@/utils'

const props = defineProps({
  feed: { type: Object, required: true }
})

const hasFailed = ref(false)
// Captions use lines with a single dot as white space
const caption = computed(() => props.feed.caption.split('\n').filter(line => line.trim().length > 1).join(' '))
</script>
