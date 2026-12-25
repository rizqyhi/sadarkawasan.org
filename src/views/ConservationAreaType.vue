<template>
  <Page>
    <template #header>Kenali Jenis Kawasan Konservasi</template>
    <template #intro>
      Berdasarkan <a class="text-link" href="http://peraturan.go.id/inc/view/11e44c4e5319d2e0a5e0313231333231.html" target="_blank" rel="noopener">Undang-Undang No. 5 Tahun 1990</a>, kawasan konservasi di Indonesia dibagi menjadi kawasan suaka alam (KSA) dan kawasan pelestarian alam (KPA).
    </template>

    <section v-for="group in groups" :key="group.name" class="mb-8">
      <SectionTitle>{{ group.name }}</SectionTitle>
      <Reveal v-for="item in group.areas" :key="item.name"><ConservationType :area="item" /></Reveal>
    </section>
  </Page>
</template>

<script setup>
import ConservationType from '@/components/ConservationType.vue'
import Page from '@/components/Page.vue'
import Reveal from '@/components/Reveal.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import conservationAreaTypes from '@/services/conservationAreaTypes'

const groups = [
  { name: 'Kawasan Suaka Alam', areas: conservationAreaTypes.filter(area => area.type === 'ksa') },
  { name: 'Kawasan Pelestarian Alam', areas: conservationAreaTypes.filter(area => area.type === 'kpa') }
]
</script>
