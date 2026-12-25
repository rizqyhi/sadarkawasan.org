import L from 'leaflet'
import { checkFetchStatus } from '@/utils'
import { getIconHtml, signs } from '@/utils/signs'

export const INDONESIA = [[-11, 95], [6, 141]]
export const hasBaseMap = Boolean(import.meta.env.VUE_APP_GMAPS_KEY)

const icons = {}
let outline = null
let googleMaps = null

export function getSignIcon (status, isActive = false) {
  const key = `${status}-${isActive}`

  if (!icons[key]) {
    icons[key] = L.divIcon({
      html: getIconHtml(signs[status].icon, { class: signs[status].class, strokeWidth: 2.5 }),
      className: `map-sign${isActive ? ' is-active' : ''}`,
      iconSize: [32, 32],
      tooltipAnchor: [0, -12]
    })
  }

  return icons[key]
}

// Small signs keep the whole country readable, larger ones are easier to hit up close
export function getSignSize (zoom) {
  if (zoom < 5) return '0.875rem'
  if (zoom < 7) return '1.125rem'
  if (zoom < 9) return '1.5rem'

  return '2rem'
}

export const shouldAnimate = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The same colours as --sea and --land in app.css, quiet enough for the signs to stand out
export function getBaseMapStyles () {
  if (!window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return [
      { stylers: [{ saturation: -45 }, { lightness: 10 }] },
      { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#b0e4f7' }] }
    ]
  }

  return [
    { elementType: 'geometry', stylers: [{ color: '#23503b' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#b0cdc6' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#102a25' }] },
    { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#346b50' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d3a4a' }] }
  ]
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
