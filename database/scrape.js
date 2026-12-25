/**
 * Takes a read-only snapshot of the public data shown on https://sadarkawasan.org
 * and stores it in database/snapshot.json.
 *
 * The site has no server-rendered pages: every page reads these collections from
 * a public Firestore. This script performs the same unauthenticated reads (GET only).
 *
 * Usage: npm run db:scrape
 */
const fs = require('fs')
const https = require('https')
const path = require('path')

const BASE_URL = 'https://firestore.googleapis.com/v1/projects/sadar-kawasan/databases/(default)/documents'
const COLLECTIONS = ['kawasan', 'videos', 'media-feeds']
const OUTPUT = path.join(__dirname, 'snapshot.json')

function getJson (url) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, response => {
      let body = ''
      response.setEncoding('utf8')
      response.on('data', chunk => { body += chunk })
      response.on('end', () => {
        if (response.statusCode !== 200) {
          return reject(new Error(`GET ${url} failed with ${response.statusCode}: ${body.slice(0, 300)}`))
        }
        resolve(JSON.parse(body))
      })
      response.on('error', reject)
    })
    request.setTimeout(30000, () => request.abort())
    request.on('error', reject)
  })
}

// Convert Firestore's typed values to plain JSON
function decode (value) {
  const type = Object.keys(value)[0]

  switch (type) {
    case 'integerValue':
      return Number(value.integerValue)
    case 'arrayValue':
      return (value.arrayValue.values || []).map(decode)
    case 'mapValue':
      return decodeFields(value.mapValue.fields)
    case 'geoPointValue':
      return { lat: value.geoPointValue.latitude, lng: value.geoPointValue.longitude }
    default:
      return value[type]
  }
}

function decodeFields (fields = {}) {
  return Object.keys(fields).sort().reduce((result, key) => {
    result[key] = decode(fields[key])
    return result
  }, {})
}

async function fetchCollection (name) {
  const documents = []
  let pageToken = ''

  do {
    const page = await getJson(`${BASE_URL}/${name}?pageSize=300&pageToken=${encodeURIComponent(pageToken)}`)
    documents.push(...(page.documents || []))
    pageToken = page.nextPageToken
  } while (pageToken)

  if (!documents.length) {
    throw new Error(`Collection "${name}" came back empty, keeping the existing snapshot`)
  }

  return documents.map(doc => ({
    docId: doc.name.split('/').pop(),
    data: decodeFields(doc.fields)
  }))
}

async function main () {
  const results = await Promise.all(COLLECTIONS.map(fetchCollection))
  const snapshot = { source: 'https://sadarkawasan.org', scrapedAt: new Date().toISOString() }

  COLLECTIONS.forEach((name, i) => {
    snapshot[name] = results[i]
    console.log(`${name}: ${results[i].length} documents`)
  })

  fs.writeFileSync(OUTPUT, JSON.stringify(snapshot, null, 2) + '\n')
}

main().catch(err => {
  console.error(err.message)
  process.exit(1)
})
