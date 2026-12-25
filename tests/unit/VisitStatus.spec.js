import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import MapStatusControl from '@/components/MapStatusControl.vue'
import VisitPlate from '@/components/VisitPlate.vue'
import conservationAreaTypes from '@/services/conservationAreaTypes'
import { allTypes, getVisitStatus } from '@/services/visitStatus'
import { htmlToText, splitNames } from '@/utils'

describe('Visiting status', () => {
  it('agrees with the activities listed for every type of area', () => {
    const statusByActivity = { dont: 'closed', limited: 'limited', do: 'open' }

    conservationAreaTypes.forEach(({ shortname, activities }) => {
      const tourism = activities.find(({ name }) => name.startsWith('Wisata'))
      expect(getVisitStatus(shortname).id).toBe(statusByActivity[tourism.type])
    })
  })

  it('tells what a closed area may be visited for', () => {
    const text = mount(VisitPlate, { props: { type: 'ca' } }).text()

    expect(text).toContain('Tutup untuk wisata')
    expect(text).toContain('penelitian & pengembangan')
    expect(text).not.toMatch(/untuk .*, dan wisata/)
  })

  it('selects the types that belong to a status', async () => {
    const wrapper = mount(MapStatusControl, {
      props: {
        modelValue: allTypes,
        'onUpdate:modelValue': modelValue => wrapper.setProps({ modelValue })
      }
    })
    const pressed = () => wrapper.findAll('[data-state="on"]').map(item => item.text())
    const choose = name => wrapper.findAll('button').find(item => item.text() === name).trigger('click')

    expect(pressed()).toEqual(['Semua'])
    await choose('Tutup')
    expect(wrapper.props('modelValue')).toEqual(['ca'])
    await choose('Boleh')
    expect(wrapper.props('modelValue')).toEqual(['tn', 'thr', 'twa'])
    expect(pressed()).toEqual(['Boleh'])

    // Choosing the current status again keeps it
    await choose('Boleh')
    expect(pressed()).toEqual(['Boleh'])

    // A mix made in the "jenis kawasan" menu matches no status
    await wrapper.setProps({ modelValue: ['ca', 'tn'] })
    expect(pressed()).toEqual([])
  })
})

describe('Preparing texts', () => {
  it('splits species, keeping scientific names apart and commas between brackets', () => {
    expect(splitNames('Pinus (Pinus merkusii), Puspa')).toEqual([['Pinus ', '(Pinus merkusii)'], ['Puspa']])
    expect(splitNames('Rusa (jantan, betina), -')).toEqual([['Rusa ', '(jantan, betina)']])
    expect(splitNames('-')).toEqual([])
    expect(splitNames('')).toEqual([])
  })

  it('turns blog excerpts into plain text', () => {
    expect(htmlToText('<p>Cagar &amp; alam <b>[&hellip;]</b></p>\n')).toBe('Cagar & alam […]')
  })
})
