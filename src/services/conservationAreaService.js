import { query } from '@/utils/database'

export default {
  getAll () {
    return query('SELECT id, type, name, lat, lng FROM kawasan ORDER BY id')
  },

  async get (id) {
    const [[area], boundaries, contacts, dataSources] = await Promise.all([
      query('SELECT * FROM kawasan WHERE id = ?', [id]),
      query('SELECT lat, lng FROM kawasan_boundaries WHERE kawasan_id = ? ORDER BY position', [id]),
      query('SELECT name, address, phone FROM kawasan_contacts WHERE kawasan_id = ? ORDER BY position', [id]),
      query('SELECT source FROM kawasan_sources WHERE kawasan_id = ? ORDER BY position', [id])
    ])

    if (!area) {
      throw new Error(`Conservation area "${id}" not found`)
    }

    return { ...area, boundaries, contacts, dataSources }
  }
}
