/**
 * Builds public/data/sadarkawasan.sqlite from database/schema.sql and
 * database/snapshot.json.
 *
 * Usage: npm run db:build
 */
const fs = require('fs')
const path = require('path')
const initSqlJs = require('sql.js')

const SCHEMA = path.join(__dirname, 'schema.sql')
const SNAPSHOT = path.join(__dirname, 'snapshot.json')
const OUTPUT = path.join(__dirname, '../public/data/sadarkawasan.sqlite')

function insert (db, table, rows) {
  if (!rows.length) return

  const columns = Object.keys(rows[0])
  const statement = db.prepare(
    `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`
  )
  rows.forEach(row => statement.run(columns.map(column => row[column])))
  statement.free()

  console.log(`${table}: ${rows.length} rows`)
}

// Flatten a nested list of every area into rows for its own table
function childRows (areas, key, toRow) {
  return areas.reduce((rows, { docId, data }) => rows.concat(
    data[key].map(toRow).filter(Boolean).map((row, position) => ({ kawasan_id: docId, position, ...row }))
  ), [])
}

async function main () {
  const snapshot = JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8'))
  const areas = snapshot.kawasan
  const SQL = await initSqlJs()
  const db = new SQL.Database()

  db.run('PRAGMA foreign_keys = ON')
  db.run(fs.readFileSync(SCHEMA, 'utf8'))
  db.run('BEGIN')

  insert(db, 'kawasan', areas.map(({ docId, data }) => ({
    id: docId,
    type: data.type,
    name: data.name,
    description: data.description,
    area: data.area,
    flora: data.flora,
    fauna: data.fauna,
    location: data.location,
    lat: data.lat,
    lng: data.lng,
    created_at: data.createdAt || null,
    updated_at: data.updatedAt || null
  })))

  insert(db, 'kawasan_boundaries', childRows(areas, 'boundaries', ({ lat, lng }) => ({ lat, lng })))

  // Some areas only have a blank placeholder contact, skip those
  insert(db, 'kawasan_contacts', childRows(areas, 'contacts', ({ name, address, phone }) => (
    (name + address + phone).trim() ? { name, address, phone } : null
  )))

  // One record uses the key "sources" instead of "source"
  insert(db, 'kawasan_sources', childRows(areas, 'dataSources', ({ source, sources }) => (
    (source || sources || '').trim() ? { source: source || sources } : null
  )))

  insert(db, 'videos', snapshot.videos.map(({ docId, data }) => ({
    id: docId,
    title: data.title,
    url: data.url,
    created_at: data.createdAt || null,
    updated_at: data.updatedAt || null
  })))

  insert(db, 'media_feeds', snapshot['media-feeds'].map(({ data }) => ({
    shortcode: data.shortcode,
    instagram_id: data.id,
    type: data.type,
    timestamp: data.timestamp,
    image_url: data.image_url,
    caption: data.caption
  })))

  db.run('COMMIT')
  fs.writeFileSync(OUTPUT, Buffer.from(db.export()))
  db.close()

  console.log(`Written to ${path.relative(process.cwd(), OUTPUT)}`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
