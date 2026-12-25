<template>
  <Page>
    <template #before>
      <RouterLink to="/" class="-ml-1 mb-4 inline-flex min-h-11 items-center gap-1 text-sm text-primary hover:underline">
        <ChevronLeft class="size-5" aria-hidden="true" /> Peta Kawasan
      </RouterLink>
    </template>
    <template #header>
      <Loading v-if="isLoading"><Skeleton class="h-10 w-3/4" /></Loading>
      <template v-else-if="area">{{ area.name }}</template>
      <template v-else>Kawasan tidak ditemukan</template>
    </template>
    <template v-if="!isLoading && !area" #intro>Alamatnya mungkin berubah. Cari kawasan ini lewat peta.</template>

    <Loading v-if="isLoading"><Skeleton class="h-32 rounded-xl" /></Loading>

    <template v-else-if="area">
      <VisitPlate :type="area.type" />

      <div class="mt-10 grid gap-10 wide:grid-cols-3">
        <div class="space-y-10 wide:col-span-2">
          <section>
            <SectionTitle>Tentang kawasan</SectionTitle>
            <p class="max-w-prose whitespace-pre-line">{{ area.description }}</p>
          </section>

          <section v-if="splitNames(area.flora).length">
            <SectionTitle>Flora</SectionTitle>
            <SpeciesList :text="area.flora" />
          </section>

          <section v-if="splitNames(area.fauna).length">
            <SectionTitle>Fauna</SectionTitle>
            <SpeciesList :text="area.fauna" />
          </section>
        </div>

        <aside class="space-y-10" aria-label="Lokasi dan narahubung">
          <section>
            <SectionTitle>Lokasi</SectionTitle>
            <AreaMap class="h-60! rounded-xl" @ready="showArea">
              <LPolygon v-if="area.boundaries.length" :lat-lngs="area.boundaries" class-name="map-boundary" />
              <LMarker
                :lat-lng="[area.lat, area.lng]"
                :options="{ keyboard: false, interactive: false }"
                :icon="getSignIcon(getVisitStatus(area.type).id, true)"
              />
            </AreaMap>
            <p class="mt-4 text-sm whitespace-pre-line">{{ area.location }}</p>
            <dl class="mt-4 text-sm">
              <div v-for="fact in facts" :key="fact.label" class="flex justify-between gap-4 border-t py-2.5">
                <dt class="text-muted-foreground">{{ fact.label }}</dt>
                <dd class="text-right font-bold">{{ fact.value }}</dd>
              </div>
            </dl>
          </section>

          <section v-if="area.contacts.length">
            <SectionTitle>Narahubung</SectionTitle>
            <address v-for="(contact, i) in area.contacts" :key="i" class="mb-4 text-sm not-italic">
              <strong class="block">{{ contact.name }}</strong>
              <span class="block">{{ contact.address }}</span>
              <span class="block">{{ contact.phone }}</span>
            </address>
          </section>
        </aside>
      </div>

      <footer v-if="area.dataSources.length" class="mt-12 border-t pt-6 text-sm text-muted-foreground">
        <h2 class="mb-1 font-bold">Sumber data</h2>
        <ul>
          <li v-for="(source, i) in area.dataSources" :key="i" class="wrap-anywhere">{{ source.source }}</li>
        </ul>
      </footer>
    </template>
  </Page>
</template>

<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronLeft } from '@lucide/vue'
import { LMarker, LPolygon } from '@vue-leaflet/vue-leaflet'
import AreaMap from '@/components/AreaMap.vue'
import Loading from '@/components/Loading.vue'
import Page from '@/components/Page.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import SpeciesList from '@/components/SpeciesList.vue'
import VisitPlate from '@/components/VisitPlate.vue'
import { Skeleton } from '@/components/ui/skeleton'
import conservationAreaService from '@/services/conservationAreaService'
import { getType, getVisitStatus } from '@/services/visitStatus'
import { splitNames } from '@/utils'
import { getSignIcon, hasBaseMap } from '@/utils/map'

const route = useRoute()
const area = shallowRef(null)
const isLoading = ref(true)

const facts = computed(() => {
  const { type, area: size, lat, lng } = area.value

  return [
    { label: 'Jenis', value: getType(type).name },
    { label: 'Luas', value: size.trim() },
    { label: 'Lintang', value: `${formatDegrees(lat)} ${lat > 0 ? 'LU' : 'LS'}` },
    { label: 'Bujur', value: `${formatDegrees(lng)} BT` }
  ].filter(({ value }) => value)
})

const formatDegrees = value => `${Math.abs(value).toLocaleString('id', { maximumFractionDigits: 5 })}°`

function showArea (map) {
  const { lat, lng, boundaries } = area.value

  if (boundaries.length) {
    map.fitBounds(boundaries.map(point => [point.lat, point.lng]), { padding: [16, 16], animate: false })
  } else {
    // Our own outline has too little detail to zoom in further
    map.setView([lat, lng], hasBaseMap ? 9 : 6, { animate: false })
  }
}

onMounted(async () => {
  try {
    area.value = await conservationAreaService.get(route.params.id)
    document.title = `${area.value.name} – SadarKawasan`
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false
  }
})
</script>
