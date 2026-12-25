import conservationAreaTypes from '@/services/conservationAreaTypes'

// Whether people may visit an area as a tourist, which follows from its type
export const visitStatuses = {
  closed: { id: 'closed', short: 'Tutup', label: 'Tutup untuk wisata' },
  limited: { id: 'limited', short: 'Terbatas', label: 'Wisata terbatas' },
  open: { id: 'open', short: 'Boleh', label: 'Boleh untuk wisata' }
}

const typesByShortname = Object.fromEntries(conservationAreaTypes.map(type => [type.shortname, type]))

export const getType = shortname => typesByShortname[shortname]
export const getVisitStatus = shortname => visitStatuses[getType(shortname).visit]
export const allTypes = conservationAreaTypes.map(type => type.shortname)

export function getTypesByStatus (status) {
  return conservationAreaTypes.filter(type => type.visit === status).map(type => type.shortname)
}
