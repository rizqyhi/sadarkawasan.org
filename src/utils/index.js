export function checkFetchStatus (response) {
  if (response.status >= 200 && response.status < 300) {
    return response
  }

  const error = new Error(response.statusText)
  error.response = response
  throw error
}

export function filterAreas (areas, { types, term }) {
  const keyword = term.trim().toLowerCase()

  return areas.filter(area => types.includes(area.type) && area.name.toLowerCase().includes(keyword))
}

export function getAreaPath ({ id, name }) {
  const slug = name.toLowerCase().trim().replace(/[\s\W-]+/g, '-')

  return `/kawasan/${id}/${slug}`
}

export function formatDate (date) {
  return new Intl.DateTimeFormat('id', { dateStyle: 'long' }).format(date)
}

// "Pinus (Pinus merkusii), Puspa" -> one entry per name, with the "(scientific name)" apart.
// Commas between brackets belong to the name.
export function splitNames (text) {
  return text
    .split(/,(?![^(]*\))/)
    .map(name => name.trim())
    .filter(name => name && name !== '-')
    .map(name => name.split(/(\(.*?\))/).filter(Boolean))
}

export function htmlToText (html) {
  return new window.DOMParser().parseFromString(html, 'text/html').body.textContent.trim()
}
