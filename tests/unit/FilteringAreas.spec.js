import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import MapFilterControl from '@/components/MapFilterControl.vue'
import { filterAreas } from '@/utils'

const areas = [
  { type: 'tn', name: 'Taman Nasional Gunung Merapi' },
  { type: 'ca', name: 'Cagar Alam Pulau Sempu' },
  { type: 'ca', name: 'Cagar Alam Bopul' }
]
const names = options => filterAreas(areas, { types: ['ca', 'tn'], term: '', ...options }).map(area => area.name)

describe('Filtering conservation areas', () => {
  it('returns every area of the selected types', () => {
    expect(names()).toHaveLength(3)
    expect(names({ types: ['tn'] })).toEqual(['Taman Nasional Gunung Merapi'])
    expect(names({ types: [] })).toEqual([])
  })

  it('searches by name regardless of letter case and surrounding spaces', () => {
    expect(names({ term: ' MERAPI ' })).toEqual(['Taman Nasional Gunung Merapi'])
  })

  it('treats special characters as plain text', () => {
    expect(names({ term: '(' })).toEqual([])
    expect(names({ term: '.' })).toEqual([])
  })

  it('updates the selected types without closing the menu', async () => {
    const wrapper = mount(MapFilterControl, {
      props: {
        modelValue: ['ca', 'tn'],
        'onUpdate:modelValue': modelValue => wrapper.setProps({ modelValue })
      },
      attachTo: document.body
    })
    const items = () => [...document.querySelectorAll('[role="menuitemcheckbox"]')]

    await wrapper.find('button').trigger('click')
    expect(items()).toHaveLength(5)
    expect(items().filter(item => item.getAttribute('aria-checked') === 'true')).toHaveLength(2)

    items().find(item => item.textContent.includes('Cagar Alam')).click()
    await wrapper.vm.$nextTick()
    expect(wrapper.props('modelValue')).toEqual(['tn'])
    expect(items()).toHaveLength(5)
  })
})
