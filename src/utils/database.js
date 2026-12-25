import initSqlJs from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import { checkFetchStatus } from '@/utils'

const DATABASE_URL = `${import.meta.env.BASE_URL}data/sadarkawasan.sqlite`

let connection = null

async function open () {
  const [SQL, file] = await Promise.all([
    initSqlJs({ locateFile: () => wasmUrl }),
    fetch(DATABASE_URL)
      .then(checkFetchStatus)
      .then(response => response.arrayBuffer())
  ])

  return new SQL.Database(new Uint8Array(file))
}

// The database is downloaded once, on the first query
function connect () {
  if (!connection) {
    connection = open().catch(err => {
      connection = null
      throw err
    })
  }

  return connection
}

export async function query (sql, params = []) {
  const db = await connect()
  const statement = db.prepare(sql)
  const rows = []

  try {
    statement.bind(params)
    while (statement.step()) {
      rows.push(statement.getAsObject())
    }
  } finally {
    statement.free()
  }

  return rows
}
