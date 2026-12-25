<template>
  <LMap
    :zoom="5"
    :min-zoom="3"
    :center="[-2.5, 118]"
    :max-bounds="[[-28, 80], [23, 156]]"
    :options="mapOptions"
    aria-label="Peta kawasan konservasi"
    @ready="setUp"
  >
    <LControlZoom
      position="bottomright"
      :zoom-in-text="zoomInIcon"
      zoom-in-title="Perbesar"
      :zoom-out-text="zoomOutIcon"
      zoom-out-title="Perkecil"
    />
    <LTileLayer :url="TILE_URL" :attribution="TILE_ATTRIBUTION" :max-zoom="19" @tileload="hideOutline" />
    <LGeoJson v-if="outline" :geojson="outline" :options-style="outlineStyle" :options="{ interactive: false }" />
    <slot />
  </LMap>
</template>

<script setup>
import { onActivated, onMounted, shallowRef } from 'vue'
import 'leaflet'
import { Minus, Plus } from '@lucide/vue'
import { LControlZoom, LGeoJson, LMap, LTileLayer } from '@vue-leaflet/vue-leaflet'
import { fetchOutline, getSignSize, TILE_ATTRIBUTION, TILE_URL } from '@/utils/map'
import { getIconHtml } from '@/utils/signs'

const emit = defineEmits(['ready'])

// Small zoom steps, so Indonesia fills the map on every screen
const mapOptions = { zoomSnap: 0.25, zoomControl: false }

const zoomInIcon = getIconHtml(Plus)
const zoomOutIcon = getIconHtml(Minus)

const outline = shallowRef(null)
const outlineStyle = () => ({ className: 'map-land' })
let map = null

function setUp (leafletMap) {
  map = leafletMap
  const resizeSigns = () => map.getContainer().style.setProperty('--sign-size', getSignSize(map.getZoom()))

  // Leaves room to credit OpenStreetMap on a single line, also on small maps
  map.attributionControl.setPrefix(false)
  map.on('zoomend', resizeSigns)
  emit('ready', map)
  resizeSigns()
}

// Our own drawing stays until there is a tile to show, so the map also works without a connection
function hideOutline () {
  map?.getContainer().classList.add('has-base-map')
}

onMounted(async () => {
  try {
    outline.value = await fetchOutline()
  } catch (err) {
    console.error(err)
  }
})

onActivated(() => map?.invalidateSize())
</script>
