import L from 'leaflet'
import { checkFetchStatus } from '@/utils'
import { getIconHtml, signs } from '@/utils/signs'

export const INDONESIA = [[-11, 95], [6, 141]]

// Free to use while the credits stay visible and tiles are not saved for offline use:
// https://operations.osmfoundation.org/policies/tiles/
export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
export const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">Kontributor OpenStreetMap</a>'

const icons = {}
let outline = null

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

// Outline of Indonesia, so the map is still usable without OpenStreetMap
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
