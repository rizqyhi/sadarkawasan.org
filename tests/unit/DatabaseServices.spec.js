// @vitest-environment node
import fs from 'fs'
import { createRequire } from 'node:module'
import path from 'path'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import conservationAreaService from '@/services/conservationAreaService'
import videoService from '@/services/videoService'
import instagramFeedService from '@/services/instagramFeedService'
import snapshot from '../../database/snapshot.json'

vi.mock('sql.js/dist/sql-wasm.wasm?url', () => ({
  default: createRequire(import.meta.url).resolve('sql.js/dist/sql-wasm.wasm')
}))

const databaseFile = path.join(import.meta.dirname, '../../public/data/sadarkawasan.sqlite')
let downloads = 0

beforeAll(() => {
  global.fetch = async () => {
    downloads++
    return { status: 200, arrayBuffer: async () => fs.readFileSync(databaseFile) }
  }
})

describe('Reading data from the SQLite database', () => {
  it('returns every conservation area for the map', async () => {
    const areas = await conservationAreaService.getAll()
    const expected = snapshot.kawasan.map(({ docId, data: { type, name, lat, lng } }) => ({ id: docId, type, name, lat, lng }))
    const byId = (a, b) => (a.id < b.id ? -1 : 1)

    expect(areas.sort(byId)).toEqual(expected.sort(byId))
  })

  it('returns the complete detail of every conservation area', async () => {
    for (const { docId, data } of snapshot.kawasan) {
      const area = await conservationAreaService.get(docId)

      expect(area).toMatchObject({
        id: docId,
        name: data.name,
        description: data.description,
        area: data.area,
        flora: data.flora,
        fauna: data.fauna,
        location: data.location,
        boundaries: data.boundaries
      })
      expect(area.contacts).toEqual(data.contacts.filter(({ name, address, phone }) => (name + address + phone).trim()))
      expect(area.dataSources).toEqual(
        data.dataSources
          .map(({ source, sources }) => ({ source: source || sources }))
          .filter(({ source }) => source.trim())
      )
    }
  })

  it('rejects when a conservation area does not exist', async () => {
    await expect(conservationAreaService.get('unknown')).rejects.toThrow('not found')
  })

  it('returns videos with an embeddable url', async () => {
    const videos = await videoService.getAll()

    expect(videos).toHaveLength(snapshot.videos.length)
    videos.forEach(video => {
      expect(video.url).toMatch(/^https:\/\/www\.youtube\.com\/embed\/[\w-]{11}$/)
    })
  })

  it('returns the instagram feed', async () => {
    const feeds = await instagramFeedService.getAll()

    expect(feeds.map(feed => feed.shortcode).sort()).toEqual(snapshot['media-feeds'].map(feed => feed.docId).sort())
  })

  it('downloads the database only once', () => {
    expect(downloads).toBe(1)
  })
})
