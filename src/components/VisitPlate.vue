<template>
  <motion.section
    :initial="{ opacity: 0, y: 12 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="settle"
    :class="['rounded-xl p-1.5', plates[status.id]]"
    aria-labelledby="visit-status"
  >
    <!-- With large text the sign moves above the words -->
    <div class="flex flex-wrap items-center gap-4 rounded-lg border-2 border-current px-4 py-4 sm:gap-6 sm:px-6">
      <!-- The answer people came for: the sign is put up last, and stands out by it -->
      <motion.span
        :initial="{ opacity: 0, scale: 0.4, rotate: -20 }"
        :animate="{ opacity: 1, scale: 1, rotate: 0 }"
        :transition="{ ...land, delay: 0.15 }"
      >
        <VisitSign :status="status.id" class="size-14 sm:size-18" />
      </motion.span>
      <div class="min-w-0 flex-1 basis-48">
        <h2 id="visit-status" class="text-2xl font-bold sm:text-3xl">{{ status.label }}</h2>
        <p class="mt-1 text-sm sm:text-base">{{ advice }}</p>
      </div>
    </div>
  </motion.section>
</template>

<script setup>
import { computed } from 'vue'
import { motion } from 'motion-v'
import VisitSign from '@/components/VisitSign.vue'
import { getType, getVisitStatus } from '@/services/visitStatus'
import { land, settle } from '@/utils/motion'

const props = defineProps({
  type: { type: String, required: true }
})

const plates = {
  closed: 'bg-sign-closed text-sign-closed-ink',
  limited: 'bg-sign-limited text-sign-limited-ink',
  open: 'bg-sign-open text-sign-open-ink'
}
const status = computed(() => getVisitStatus(props.type))

const advice = computed(() => {
  const { name, activities } = getType(props.type)

  if (status.value.id === 'closed') {
    const allowed = activities.filter(({ type }) => type === 'do').map(activity => activity.name.toLowerCase())
    return `${name} hanya boleh didatangi untuk ${new Intl.ListFormat('id').format(allowed)}.`
  }
  if (status.value.id === 'limited') {
    return `Kunjungan wisata ke ${name.toLowerCase()} dibatasi. Hubungi pengelola sebelum berangkat.`
  }
  return 'Cek informasi terbaru dari pengelola sebelum berangkat.'
})
</script>
