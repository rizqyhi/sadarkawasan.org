import L from 'leaflet'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { checkFetchStatus } from '@/utils'

const markerImages = import.meta.glob('../assets/marker-*.svg', { eager: true, query: '?url', import: 'default' })
const icons = {}
let outline = null
let googleMaps = null

export function getMarkerIcon (type) {
  if (!icons[type]) {
    icons[type] = L.icon({
      iconUrl: markerImages[`../assets/marker-${type}.svg`] || markerImages['../assets/marker-default.svg'],
      shadowUrl: markerShadow,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      tooltipAnchor: [16, -28],
      shadowSize: [41, 41]
    })
  }

  return icons[type]
}

// Outline of Indonesia, so the map is still usable without Google Maps
export function fetchOutline () {
  if (!outline) {
    outline = fetch(`${import.meta.env.BASE_URL}data/indonesia.min.geojson`)
      .then(checkFetchStatus)
      .then(response => response.json())
      .catch(err => {
        outline = null
        throw err
      })
  }

  return outline
}

export function loadGoogleMaps () {
  if (!googleMaps) {
    googleMaps = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      const params = new URLSearchParams({
        key: import.meta.env.VUE_APP_GMAPS_KEY || '',
        language: 'id',
        region: 'ID'
      })

      script.src = `https://maps.googleapis.com/maps/api/js?${params}`
      script.onload = resolve
      script.onerror = () => {
        googleMaps = null
        script.remove()
        reject(new Error('Google Maps could not be loaded'))
      }
      document.head.appendChild(script)
    })
  }

  return googleMaps
}
