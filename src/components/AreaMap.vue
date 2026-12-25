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
    <LGeoJson v-if="outline" :geojson="outline" :options-style="outlineStyle" :options="{ interactive: false }" />
    <slot />
  </LMap>
</template>

<script setup>
import { onActivated, onBeforeUnmount, onMounted, shallowRef, watch } from 'vue'
import 'leaflet'
import { Minus, Plus } from '@lucide/vue'
import GoogleMutant from 'leaflet.gridlayer.googlemutant/src/Leaflet.GoogleMutant.mjs'
import { LControlZoom, LGeoJson, LMap } from '@vue-leaflet/vue-leaflet'
import { fetchOutline, getBaseMapStyles, getSignSize, hasBaseMap, loadGoogleMaps } from '@/utils/map'
import { getIconHtml } from '@/utils/signs'
import { isDark } from '@/utils/theme'

const emit = defineEmits(['ready'])

// Google's tiles show seams in between whole zoom levels
const mapOptions = { zoomSnap: hasBaseMap ? 1 : 0.25, zoomControl: false }

const zoomInIcon = getIconHtml(Plus)
const zoomOutIcon = getIconHtml(Minus)

const outline = shallowRef(null)
const outlineStyle = () => ({ className: 'map-land' })
let map = null
let googleLayer = null
let isUnmounted = false

function setUp (leafletMap) {
  map = leafletMap
  const resizeSigns = () => map.getContainer().style.setProperty('--sign-size', getSignSize(map.getZoom()))

  map.on('zoomend', resizeSigns)
  emit('ready', map)
  resizeSigns()

  if (hasBaseMap) {
    showGoogleMaps()
  }
}

async function showGoogleMaps () {
  try {
    await loadGoogleMaps()
    if (!isUnmounted) {
      addGoogleLayer()
      map.getContainer().classList.add('has-base-map')
    }
  } catch (err) {
    console.warn(err.message)
  }
}

function addGoogleLayer () {
  googleLayer?.remove()
  googleLayer = new GoogleMutant({
    type: 'terrain',
    maxZoom: 21,
    maxNativeZoom: 21,
    styles: getBaseMapStyles(isDark.value)
  }).addTo(map)
}

// Google draws its own colours, so the layer has to be made again
watch(isDark, () => googleLayer && addGoogleLayer())

onMounted(async () => {
  try {
    outline.value = await fetchOutline()
  } catch (err) {
    console.error(err)
  }
})

onActivated(() => map?.invalidateSize())

onBeforeUnmount(() => {
  isUnmounted = true
})
</script>
