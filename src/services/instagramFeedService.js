import { query } from '@/utils/database'

export default {
  getAll () {
    return query('SELECT shortcode AS id, shortcode, type, timestamp, image_url, caption FROM media_feeds ORDER BY shortcode')
  }
}
