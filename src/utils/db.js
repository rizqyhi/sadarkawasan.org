import { openDB } from 'idb'

const dbConnection = openDB('sadarkawasan', 1, {
  upgrade (db) {
    const blogStore = db.createObjectStore('blogPosts', {
      keyPath: 'id',
      autoIncrement: false
    })
    blogStore.createIndex('publishedAt', 'publishedAt')
  }
})

export default dbConnection
