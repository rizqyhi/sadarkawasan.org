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
