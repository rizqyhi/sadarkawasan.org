import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ThemeSwitcher from '@/components/ThemeSwitcher.vue'
import { isDark, theme } from '@/utils/theme'

const root = document.documentElement
let wrapper

async function choose (name) {
  await wrapper.findAll('button').find(button => button.attributes('aria-label') === name).trigger('click')
  await nextTick()
}

const chosen = () => wrapper.findAll('[data-state="on"]').map(button => button.attributes('aria-label'))

beforeEach(async () => {
  theme.value = 'auto'
  await nextTick()
  wrapper = mount(ThemeSwitcher)
})

describe('Switching theme', () => {
  it('follows the system until the visitor chooses', () => {
    expect(wrapper.findAll('button').map(button => button.attributes('aria-label'))).toEqual(['Sistem', 'Terang', 'Gelap'])
    expect(chosen()).toEqual(['Sistem'])
  })

  it('applies and remembers the choice', async () => {
    await choose('Gelap')
    expect(chosen()).toEqual(['Gelap'])
    expect(isDark.value).toBe(true)
    expect(root.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('theme')).toBe('dark')

    await choose('Terang')
    expect(isDark.value).toBe(false)
    expect(root.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('theme')).toBe('light')

    await choose('Sistem')
    expect(localStorage.getItem('theme')).toBe('auto')
  })

  it('keeps the choice when it is pressed again', async () => {
    await choose('Gelap')
    await choose('Gelap')
    expect(chosen()).toEqual(['Gelap'])
  })
})
