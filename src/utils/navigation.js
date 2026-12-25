import { useRoute } from 'vue-router'

// The page of a single area belongs to the map
export function useActiveMenu () {
  const route = useRoute()

  return {
    isActive: path => route.path === path || (path === '/' && route.name === 'conservation.detail')
  }
}
