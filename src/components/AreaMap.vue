<template>
  <LMap
    :zoom="5"
    :min-zoom="5"
    :center="center"
    :max-bounds="maxBounds"
    :options="{ zoomSnap: 0.5, zoomControl: false }"
    @ready="addGoogleLayer"
  >
    <LControlZoom position="bottomright" />
    <LGeoJson v-if="outline" :geojson="outline" :options-style="outlineStyle" />
    <slot />
  </LMap>
</template>

<script setup>
import { onBeforeUnmount, onMounted, shallowRef } from 'vue'
import 'leaflet'
import GoogleMutant from 'leaflet.gridlayer.googlemutant/src/Leaflet.GoogleMutant.mjs'
import { LControlZoom, LGeoJson, LMap } from '@vue-leaflet/vue-leaflet'
import { fetchOutline, loadGoogleMaps } from '@/utils/map'

defineProps({
  center: { type: Array, default: () => [-2.5, 118] },
  maxBounds: { type: Array, default: undefined }
})

const outline = shallowRef(null)
const outlineStyle = () => ({ weight: 1, color: '#28a745' })
let isUnmounted = false

async function addGoogleLayer (map) {
  try {
    await loadGoogleMaps()
    if (!isUnmounted) {
      map.addLayer(new GoogleMutant({ type: 'terrain', maxZoom: 21, maxNativeZoom: 21 }))
    }
  } catch (err) {
    console.warn(err.message)
  }
}

onMounted(async () => {
  try {
    outline.value = await fetchOutline()
  } catch (err) {
    console.error(err)
  }
})

onBeforeUnmount(() => {
  isUnmounted = true
})
</script>
