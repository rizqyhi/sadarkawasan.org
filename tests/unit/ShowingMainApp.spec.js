import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '@/App.vue'
import MainNav from '@/components/MainNav.vue'
import menus from '@/services/menu'

let wrapper

beforeEach(async () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: menus.map(menu => ({ path: menu.route, component: { template: `<p class="view">${menu.name}</p>` } }))
  })
  await router.push('/tentang')

  wrapper = mount(App, { global: { plugins: [router] }, attachTo: document.body })
})

describe('Showing main app', () => {
  it('render main navigation component with every menu', () => {
    const nav = wrapper.findComponent(MainNav)

    expect(nav.exists()).toBe(true)
    expect(nav.findAll('.app-nav a')).toHaveLength(menus.length)
  })

  it('render the current view', () => {
    expect(wrapper.find('.view').text()).toBe('Tentang')
  })

  it('opens the mobile menu, and closes it after navigating', async () => {
    await wrapper.find('header button').trigger('click')
    await flushPromises()
    const sheet = document.querySelector('[data-slot="sheet-content"]')
    expect(sheet.querySelectorAll('.app-nav a')).toHaveLength(menus.length)

    sheet.querySelector('.app-nav a[href="/blog"]').click()
    await flushPromises()
    expect(document.querySelector('[data-slot="sheet-content"][data-state="open"]')).toBe(null)
  })
})
