import { query } from '@/utils/database'

// Videos are stored with their regular YouTube URL, but shown in an iframe
function toEmbedUrl (url) {
  return url.replace(/\/watch\?v=([\w-]+).*$/, '/embed/$1')
}

export default {
  async getAll () {
    const videos = await query('SELECT id, title, url FROM videos ORDER BY id')
    return videos.map(video => ({ ...video, url: toEmbedUrl(video.url) }))
  }
}
