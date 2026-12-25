import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import VisitSign from '@/components/VisitSign.vue'
import { visitStatuses } from '@/services/visitStatus'
import { getSignIcon } from '@/utils/map'

const shapeOf = html => html.replace(/^<svg[^>]*>/, '')

describe('Showing signs', () => {
  it('draws the same sign on the map as in the page, with its own shape for every status', () => {
    const shapes = Object.keys(visitStatuses).map(status => {
      const onPage = mount(VisitSign, { props: { status } }).element.outerHTML
      const onMap = getSignIcon(status).options.html

      expect(onMap).toMatch(/^<svg/)
      expect(shapeOf(onMap)).toBe(shapeOf(onPage))
      return shapeOf(onMap)
    })

    expect(new Set(shapes).size).toBe(3)
  })
})
