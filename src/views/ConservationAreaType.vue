<template>
  <Page>
    <template #header>
      <span class="mr-1" aria-hidden="true">📖</span>
      Kenali Jenis Kawasan Konservasi di Indonesia
    </template>

    <p>Berdasarkan <a href="http://peraturan.go.id/inc/view/11e44c4e5319d2e0a5e0313231333231.html" target="_blank" rel="noopener">Undang-Undang No. 5 Tahun 1990</a>, kawasan konservasi di Indonesia dibagi menjadi kawasan suaka alam dan kawasan pelestarian alam.</p>

    <SectionTitle icon="🙅‍♂️🙅‍♀️" class="mt-12">Kawasan Suaka Alam</SectionTitle>
    <ConservationType v-for="item in ksaAreas" :key="item.name" :area="item" />

    <SectionTitle icon="🙆‍♂️🙆‍♀️" class="mt-12">Kawasan Pelestarian Alam</SectionTitle>
    <ConservationType v-for="item in kpaAreas" :key="item.name" :area="item" />
  </Page>
</template>

<script setup>
import ConservationType from '@/components/ConservationType.vue'
import Page from '@/components/Page.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import conservationAreaTypes from '@/services/conservationAreaTypes'

const ksaAreas = conservationAreaTypes.filter(area => area.type === 'ksa')
const kpaAreas = conservationAreaTypes.filter(area => area.type === 'kpa')
</script>
