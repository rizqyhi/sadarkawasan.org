import { BookOpen, Info, Map, Megaphone, Newspaper } from '@lucide/vue'

// "short" is for the tab bar on small screens
export default [
  { route: '/', name: 'Peta Kawasan', short: 'Peta', icon: Map },
  { route: '/jenis-kawasan', name: 'Kenali Kawasan', short: 'Kenali', icon: BookOpen },
  { route: '/kampanye', name: 'Kampanye', short: 'Kampanye', icon: Megaphone },
  { route: '/blog', name: 'Blog', short: 'Blog', icon: Newspaper },
  { route: '/tentang', name: 'Tentang', short: 'Tentang', icon: Info }
]
