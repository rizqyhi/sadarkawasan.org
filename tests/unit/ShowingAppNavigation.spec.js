import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import { createRouter, createWebHashHistory } from 'vue-router'
import MainNav from '@/components/MainNav.vue'

const menus = [
  { route: '/home', name: 'Peta Kawasan' },
  { route: '/about', name: 'Tentang' }
]
let wrapper
let router

beforeEach(async () => {
  const component = { template: '<div />' }

  router = createRouter({
    history: createWebHashHistory(),
    routes: [
      { path: '/', component },
      ...menus.map(menu => ({ path: menu.route, component }))
    ]
  })
  await router.push('/')

  wrapper = mount(MainNav, {
    props: { menus },
    global: { plugins: [router] }
  })
})

describe('Showing app navigation', () => {
  it('render app name', () => {
    expect(wrapper.find('.app-title').exists()).toBe(true)
  })

  it('render menu items from props', () => {
    expect(wrapper.findAll('.app-nav a')).toHaveLength(2)
  })

  it('render the link to the menu item correctly', () => {
    expect(wrapper.find('.app-nav a').attributes('href')).toBe('#/home')
  })

  describe('when a menu item is clicked', () => {
    it('should update current route', async () => {
      await wrapper.find('.app-nav a').trigger('click')
      await flushPromises()

      expect(router.currentRoute.value.path).toBe(menus[0].route)
    })

    it('should add active class to the clicked menu', async () => {
      await wrapper.find('.app-nav a').trigger('click')
      await flushPromises()

      expect(wrapper.find('.app-nav a').classes()).toContain('is-active')
    })

    it('should remove active class from other menu items', async () => {
      await wrapper.find('.app-nav a').trigger('click')
      await flushPromises()
      await wrapper.find('.app-nav li:nth-child(2) a').trigger('click')
      await flushPromises()

      expect(wrapper.find('.app-nav a').classes()).not.toContain('is-active')
    })
  })
})
