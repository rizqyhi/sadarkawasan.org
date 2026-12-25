import { computed } from 'vue'
import { Monitor, Moon, Sun } from '@lucide/vue'
import { useColorMode } from '@vueuse/core'

export const themes = [
  { id: 'auto', name: 'Sistem', icon: Monitor },
  { id: 'light', name: 'Terang', icon: Sun },
  { id: 'dark', name: 'Gelap', icon: Moon }
]

// The visitor's choice, kept in their browser. index.html reads the same key before the first paint
export const theme = useColorMode({
  storageKey: 'theme',
  emitAuto: true,
  onChanged (mode, setClass) {
    setClass(mode)
    updateBrowserBar(mode)
  }
})

// What is on screen: also changes when the system does, if that is what the visitor follows
export const isDark = computed(() => theme.state.value === 'dark')

function updateBrowserBar (mode) {
  document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
    meta.media = meta.dataset.theme === mode ? 'all' : 'not all'
  })
}
