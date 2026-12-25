<template>
  <AreaMap :max-bounds="[[-11, 95], [6, 141]]" class="h-[calc(100dvh-60px)]! md:h-dvh!">
    <LControl position="topleft">
      <MapSearchControl v-model="searchTerm" />
    </LControl>

    <LControl position="topleft">
      <MapFilterControl v-model="typeFilters" />
    </LControl>

    <LMarker
      v-for="area in filteredAreas"
      :key="area.id"
      :lat-lng="[area.lat, area.lng]"
      :options="{ alt: area.name }"
      :icon="getMarkerIcon(area.type)"
      @click="showAreaDetail(area)"
    >
      <LTooltip>{{ area.name }}</LTooltip>
    </LMarker>
  </AreaMap>
</template>

<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import { LControl, LMarker, LTooltip } from '@vue-leaflet/vue-leaflet'
import AreaMap from '@/components/AreaMap.vue'
import MapFilterControl from '@/components/MapFilterControl.vue'
import MapSearchControl from '@/components/MapSearchControl.vue'
import conservationAreaService from '@/services/conservationAreaService'
import { filterAreas } from '@/utils'
import { getMarkerIcon } from '@/utils/map'

const router = useRouter()
const areas = shallowRef([])
const searchTerm = ref('')
const typeFilters = ref(['ca', 'sm', 'tn', 'thr', 'twa'])

const filteredAreas = computed(() => filterAreas(areas.value, {
  types: typeFilters.value,
  term: searchTerm.value
}))

function showAreaDetail (area) {
  const slug = area.name.toLowerCase().trim().replace(/[\s\W-]+/g, '-')
  router.push(`/kawasan/${area.id}/${slug}`)
}

onMounted(async () => {
  try {
    areas.value = await conservationAreaService.getAll()
  } catch (err) {
    console.error(err)
  }
})
</script>
