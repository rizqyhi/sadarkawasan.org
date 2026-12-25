import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '@/App.vue'
import menus from '@/services/menu'

afterEach(() => vi.restoreAllMocks())

describe('Reducing motion', () => {
  it('changes pages at once for visitors who ask for less motion', async () => {
    const { matchMedia } = window
    vi.spyOn(window, 'matchMedia').mockImplementation(query => {
      return query.includes('prefers-reduced-motion') ? Object.assign(new EventTarget(), { matches: true, media: query }) : matchMedia(query)
    })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: menus.map(menu => ({ path: menu.route, component: { template: `<p class="view">${menu.name}</p>` } }))
    })
    await router.push('/tentang')
    const wrapper = mount(App, { global: { plugins: [router], stubs: { transition: false } }, attachTo: document.body })

    await router.push('/blog')
    await flushPromises()

    expect(wrapper.findAll('.view').map(view => view.text())).toEqual(['Blog'])
    expect(wrapper.find('.view').element.style.opacity).toBe('')
    wrapper.unmount()
  })
})
