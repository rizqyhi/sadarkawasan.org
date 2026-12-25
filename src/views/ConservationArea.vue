<template>
  <div class="relative h-[calc(100dvh-var(--tabbar))] overflow-hidden wide:flex wide:h-dvh">
    <h1 class="sr-only">Peta kawasan konservasi di Indonesia</h1>

    <!-- Floats over the map on small screens, sits beside it on large ones -->
    <section
      :class="[
        'absolute inset-x-0 top-0 z-10 flex flex-col wide:static wide:w-80 wide:shrink-0 wide:border-r wide:bg-card',
        { 'bottom-0 bg-card': isListShown }
      ]"
      aria-label="Cari kawasan"
    >
      <div :class="['mx-auto w-full max-w-xl p-3', { 'border-b': isListShown }, 'wide:border-b']">
        <div :class="['space-y-2 rounded-xl bg-card wide:p-0 wide:shadow-none', { 'p-2 shadow-md': !isListShown }]">
          <div class="flex rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
            <MapSearchControl v-model="searchTerm" @focusin="isListShown = true" />
            <MapFilterControl v-model="selectedTypes" />
          </div>
          <MapStatusControl v-model="selectedTypes" />
        </div>
      </div>

      <div ref="list" :class="['min-h-0 flex-1 overflow-y-auto pb-20 wide:block wide:pb-0', { hidden: !isListShown }]">
        <LoadError v-if="hasFailed" class="m-4 w-auto" title="Data kawasan tidak dapat dimuat" @retry="load" />
        <Loading v-else-if="isLoading" :rows="8" class="p-4" />
        <template v-else>
          <p class="px-4 pt-3 pb-1 text-xs text-muted-foreground" role="status">{{ filteredAreas.length }} kawasan</p>
          <AreaList v-if="filteredAreas.length" :areas="filteredAreas" @highlight="highlightedId = $event" />
          <div v-else class="px-4 py-6">
            <p class="mb-4">Tidak ada kawasan yang cocok dengan pencarian ini.</p>
            <Button variant="outline" class="h-11" @click="reset">Tampilkan semua kawasan</Button>
          </div>
        </template>
      </div>
    </section>

    <div class="relative h-full wide:flex-1" :inert="isListShown && !isWide">
      <AreaMap @ready="setUp">
        <LMarker
          v-for="area in filteredAreas"
          :key="area.id"
          :lat-lng="[area.lat, area.lng]"
          :options="{ keyboard: false }"
          :icon="getSignIcon(getVisitStatus(area.type).id, isActive(area))"
          :z-index-offset="getZIndex(area)"
          @ready="land($event, area)"
          @click="select(area)"
        >
          <LTooltip :options="{ direction: 'top' }">{{ area.name }}</LTooltip>
        </LMarker>
      </AreaMap>

      <!-- Leaves the zoom buttons and the map credits uncovered -->
      <AnimatePresence>
        <motion.div
          v-if="selectedArea"
          key="card"
          :initial="{ opacity: 0, y: 32 }"
          :animate="{ opacity: 1, y: 0 }"
          :exit="{ opacity: 0, y: 16, transition: leave }"
          :transition="settle"
          class="absolute right-18 bottom-3 left-3 z-10 max-w-80"
        >
          <AreaCard :area="selectedArea" @close="selectedArea = null" />
        </motion.div>
      </AnimatePresence>
    </div>

    <Button
      v-if="!selectedArea || isListShown"
      class="absolute bottom-4 left-1/2 z-20 h-11 -translate-x-1/2 rounded-full px-5 shadow-lg wide:hidden"
      @click="isListShown = !isListShown"
    >
      <component :is="isListShown ? Map : List" class="size-5" />
      {{ isListShown ? 'Lihat peta' : `Daftar (${filteredAreas.length})` }}
    </Button>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { List, Map } from '@lucide/vue'
import { animate, AnimatePresence, motion } from 'motion-v'
import { useMediaQuery, watchDebounced } from '@vueuse/core'
import { LMarker, LTooltip } from '@vue-leaflet/vue-leaflet'
import AreaCard from '@/components/AreaCard.vue'
import AreaList from '@/components/AreaList.vue'
import AreaMap from '@/components/AreaMap.vue'
import LoadError from '@/components/LoadError.vue'
import Loading from '@/components/Loading.vue'
import MapFilterControl from '@/components/MapFilterControl.vue'
import MapSearchControl from '@/components/MapSearchControl.vue'
import MapStatusControl from '@/components/MapStatusControl.vue'
import { Button } from '@/components/ui/button'
import conservationAreaService from '@/services/conservationAreaService'
import { allTypes, getVisitStatus } from '@/services/visitStatus'
import { filterAreas } from '@/utils'
import { getSignIcon, INDONESIA } from '@/utils/map'
import { land as landing, leave, settle, shouldAnimate } from '@/utils/motion'

const route = useRoute()
const isWide = useMediaQuery('(min-width: 56.25rem)')
const areas = shallowRef([])
const isLoading = ref(true)
const hasFailed = ref(false)
const searchTerm = ref('')
const selectedTypes = ref(allTypes)
const isListShown = ref(false)
const highlightedId = ref(null)
const selectedArea = shallowRef(null)
const list = useTemplateRef('list')
let map = null
let haveSignsLanded = false

const filteredAreas = computed(() => filterAreas(areas.value, {
  types: selectedTypes.value,
  term: searchTerm.value
}))

const isActive = ({ id }) => id === highlightedId.value || id === selectedArea.value?.id

// Where signs overlap, the strictest one has to be the one people see
const zIndexes = { open: 0, limited: 10000, closed: 20000 }
const getZIndex = area => isActive(area) ? 30000 : zIndexes[getVisitStatus(area.type).id]

// Room for the controls that float over the map
const getPadding = () => ({
  paddingTopLeft: [24, isWide.value ? 24 : 140],
  paddingBottomRight: [24, isWide.value ? 24 : 76]
})

function setUp (leafletMap) {
  map = leafletMap
  map.fitBounds(INDONESIA, { ...getPadding(), animate: false })
  map.on('click', () => {
    selectedArea.value = null
  })
}

// The first time, the signs land from west to east: "dari Sabang sampai Merauke"
function land (marker, { lng }) {
  if (haveSignsLanded || !shouldAnimate()) return

  const [west, east] = INDONESIA.map(corner => corner[1])
  const delay = Math.max(0, (lng - west) / (east - west)) * 0.7

  animate(
    marker.getElement().firstElementChild,
    { opacity: [0, 1], transform: ['translateY(-14px) scale(.3)', 'translateY(0px) scale(1)'] },
    { ...landing, delay, opacity: { duration: 0.15, delay } }
  )
}

function select (area) {
  selectedArea.value = area
  map.panInside([area.lat, area.lng], {
    paddingTopLeft: getPadding().paddingTopLeft,
    paddingBottomRight: [80, 200],
    animate: shouldAnimate()
  })
}

function reset () {
  searchTerm.value = ''
  selectedTypes.value = allTypes
}

async function load () {
  isLoading.value = true
  hasFailed.value = false

  try {
    const all = await conservationAreaService.getAll()
    areas.value = all.sort((a, b) => a.name.trim().localeCompare(b.name.trim(), 'id'))
  } catch (err) {
    console.error(err)
    hasFailed.value = true
  } finally {
    isLoading.value = false
  }
}

watch(filteredAreas, found => {
  if (selectedArea.value && !found.includes(selectedArea.value)) {
    selectedArea.value = null
  }
})

// Bring the search results into view
watchDebounced(searchTerm, term => {
  const found = term.trim() ? filteredAreas.value.map(({ lat, lng }) => [lat, lng]) : INDONESIA

  if (map && found.length) {
    map.fitBounds(found, { ...getPadding(), maxZoom: 7, animate: shouldAnimate() })
  }
}, { debounce: 300 })

// "Kenali Kawasan" links to the areas of one type: /?jenis=ca
watch(() => route.query.jenis, type => {
  if (allTypes.includes(type)) {
    searchTerm.value = ''
    selectedTypes.value = [type]
  }
}, { immediate: true })

// On small screens the list comes up over the map
watch(isListShown, isShown => {
  if (isShown && !isWide.value && shouldAnimate()) {
    animate(list.value, { opacity: [0, 1], y: [24, 0] }, settle)
  }
}, { flush: 'post' })

onMounted(async () => {
  await load()
  // Signs that come back after a search or filter should just be there
  setTimeout(() => {
    haveSignsLanded = true
  }, 500)
})
</script>
