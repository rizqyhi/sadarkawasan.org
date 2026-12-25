<template>
  <article class="border-t py-6">
    <h2 class="text-xl font-bold">
      <a :href="post.url" target="_blank" rel="noopener" class="hover:text-primary hover:underline">
        {{ title }}<ExternalLink class="ml-2 inline size-4 text-muted-foreground" aria-label="(situs lain)" />
      </a>
    </h2>
    <p class="mt-1 text-sm text-muted-foreground">
      <time :datetime="post.publishedAt">{{ formatDate(new Date(post.publishedAt)) }}</time>
    </p>
    <p class="mt-3 line-clamp-4 max-w-prose">{{ excerpt }}</p>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { ExternalLink } from '@lucide/vue'
import { formatDate, htmlToText } from '@/utils'

const props = defineProps({
  post: { type: Object, required: true }
})

const title = computed(() => htmlToText(props.post.title))
const excerpt = computed(() => htmlToText(props.post.excerpt))
</script>
