<template>
  <Page>
    <template #header>
      <Loading v-if="isLoading" />
      <template v-else-if="area"><span class="mr-1" aria-hidden="true">🌏</span> {{ area.name }}</template>
      <template v-else>Kawasan tidak ditemukan</template>
    </template>

    <template v-if="area">
      <div class="-mx-6 -mt-6 mb-8 h-75 md:-mx-8 md:-mt-8">
        <AreaMap :center="[area.lat, area.lng]">
          <LPolygon v-if="area.boundaries.length" :lat-lngs="area.boundaries" />
          <LMarker :lat-lng="[area.lat, area.lng]" :options="{ alt: area.name }" :icon="getMarkerIcon(area.type)" />
        </AreaMap>
      </div>

      <div class="grid gap-8 md:grid-cols-3">
        <div class="space-y-12 md:col-span-2">
          <section>
            <SectionTitle icon="💡">Detail Kawasan</SectionTitle>
            <p class="mb-4">{{ area.description }}</p>

            <Table class="text-base">
              <TableBody>
                <TableRow>
                  <TableHead class="w-1/5 align-top text-foreground">🗺 Luas</TableHead>
                  <TableCell class="whitespace-normal">{{ area.area }}</TableCell>
                </TableRow>
                <TableRow v-for="row in species" :key="row.label">
                  <TableHead class="w-1/5 pt-2 align-top">{{ row.label }}</TableHead>
                  <TableCell class="whitespace-normal">
                    <div v-for="(name, i) in row.names" :key="i">
                      <template v-for="(part, j) in name" :key="j">
                        <em v-if="part.startsWith('(')">{{ part }}</em>
                        <template v-else>{{ part }}</template>
                      </template>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </section>

          <section>
            <SectionTitle icon="📑">Sumber Data</SectionTitle>
            <ol class="list-decimal space-y-1 pl-6">
              <li v-for="(source, i) in area.dataSources" :key="i">{{ source.source }}</li>
            </ol>
          </section>
        </div>

        <div class="space-y-12">
          <section>
            <SectionTitle icon="📍">Lokasi</SectionTitle>
            <p class="mb-4">{{ area.location }}</p>
            <p>
              <code>{{ Math.abs(area.lat).toFixed(5) }}</code>° {{ area.lat > 0 ? 'LU' : 'LS' }}<br>
              <code>{{ area.lng.toFixed(5) }}</code>° BT
            </p>
          </section>

          <section v-if="area.contacts.length">
            <SectionTitle icon="☎">Narahubung</SectionTitle>
            <address v-for="(contact, i) in area.contacts" :key="i" class="mb-4 not-italic">
              <strong>{{ contact.name }}</strong><br>
              {{ contact.address }}<br>
              {{ contact.phone }}
            </address>
          </section>
        </div>
      </div>
    </template>
  </Page>
</template>

<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import { useRoute } from 'vue-router'
import { LMarker, LPolygon } from '@vue-leaflet/vue-leaflet'
import AreaMap from '@/components/AreaMap.vue'
import Loading from '@/components/Loading.vue'
import Page from '@/components/Page.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { Table, TableBody, TableCell, TableHead, TableRow } from '@/components/ui/table'
import conservationAreaService from '@/services/conservationAreaService'
import { getMarkerIcon } from '@/utils/map'

const route = useRoute()
const area = shallowRef(null)
const isLoading = ref(true)

const species = computed(() => [
  { label: '🌲 Flora', names: splitNames(area.value.flora) },
  { label: '🦏 Fauna', names: splitNames(area.value.fauna) }
])

// "Pinus (Pinus merkusii), Puspa" -> one entry per name, with the "(scientific name)" apart
function splitNames (text) {
  return text.split(',').map(name => name.split(/(\(.*?\))/).filter(Boolean))
}

onMounted(async () => {
  try {
    area.value = await conservationAreaService.get(route.params.id)
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false
  }
})
</script>
