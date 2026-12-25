<template>
  <div>
    <ul class="grid gap-x-8 sm:grid-cols-2">
      <motion.li
        v-for="(name, i) in shownNames"
        :key="i"
        :initial="i >= limit && { opacity: 0, y: 8 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ ...settle, delay: Math.min((i - limit) * 0.02, 0.3) }"
        class="border-b py-2 text-sm first-letter:uppercase"
      >
        <template v-for="(part, j) in name" :key="j">
          <em v-if="part.startsWith('(')" class="text-muted-foreground">{{ part }}</em>
          <template v-else>{{ part }}</template>
        </template>
      </motion.li>
    </ul>
    <Button v-if="names.length > limit" variant="outline" class="mt-4 h-11" @click="isExpanded = !isExpanded">
      {{ isExpanded ? 'Tampilkan lebih sedikit' : `Tampilkan semua (${names.length})` }}
    </Button>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { motion } from 'motion-v'
import { Button } from '@/components/ui/button'
import { splitNames } from '@/utils'
import { settle } from '@/utils/motion'

const props = defineProps({
  text: { type: String, required: true }
})

const limit = 8
const isExpanded = ref(false)
const names = computed(() => splitNames(props.text))
const shownNames = computed(() => isExpanded.value ? names.value : names.value.slice(0, limit))
</script>
