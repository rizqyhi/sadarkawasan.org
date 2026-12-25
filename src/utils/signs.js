import { h, render } from 'vue'
import { CircleMinus, SquareArrowUp, TriangleExclamationPoint } from '@lucide/vue'

// Every status has its own outline, so it is readable without its colour. They resemble road signs:
// a round red one for a ban, a yellow warning triangle and a green square that points ahead.
export const signs = {
  closed: { icon: CircleMinus, class: 'fill-sign-closed text-sign-closed-ink' },
  limited: { icon: TriangleExclamationPoint, class: 'fill-sign-limited text-sign-limited-ink' },
  open: { icon: SquareArrowUp, class: 'fill-sign-open text-sign-open-ink' }
}

// For Leaflet, which takes HTML instead of components
export function getIconHtml (icon, props) {
  const container = document.createElement('div')
  render(h(icon, props), container)

  return container.innerHTML
}
