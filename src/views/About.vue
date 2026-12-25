<template>
  <Page>
    <template #header>Tentang #SadarKawasan</template>

    <div class="max-w-prose space-y-12">
      <Reveal as="section">
        <SectionTitle>Kampanye</SectionTitle>
        <p>Sadar kawasan merupakan media kampanye di sosial media untuk menghimbau masyarakat tidak mendatangi kawasan Cagar Alam untuk kepentingan pariwisata dan mengembalikan Cagar Alam ke fungsi awalnya yang hanya boleh didatangi untuk kepentingan penelitian.</p>
      </Reveal>

      <Reveal as="section" :order="1">
        <SectionTitle>Situs ini</SectionTitle>
        <p class="mb-4">Situs ini dibangun sebagai media pelengkap kampanye #SadarKawasan, sekaligus sebagai referensi data status kawasan konservasi di Indonesia. Harapan kami, dengan situs ini masyarakat dapat mengetahui status dari suatu kawasan sebelum mengunjungi kawasan tersebut. Dan pada akhirnya turut berkontribusi dalam menjaga keseimbangan ekosistem kawasan konservasi di Indonesia.</p>
        <p>Kode sumber dan data pada situs ini bersifat terbuka. Siapa saja bisa berkontribusi untuk turut mengembangkan atau memperkaya data kawasan. Data yang dimasukkan tentu saja harus berasal dari sumber yang valid.</p>
      </Reveal>

      <Reveal as="section" :order="2">
        <SectionTitle>Tautan</SectionTitle>
        <ul>
          <li v-for="link in links" :key="link.url" class="border-t last:border-b">
            <a :href="link.url" target="_blank" rel="noopener" class="flex min-h-14 items-center justify-between gap-4 py-2 hover:text-primary">
              <span>
                <span class="block text-sm text-muted-foreground">{{ link.label }}</span>
                <span class="block font-bold wrap-anywhere">{{ link.name }}</span>
              </span>
              <ExternalLink class="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </Reveal>
    </div>
  </Page>
</template>

<script setup>
import { ExternalLink } from '@lucide/vue'
import Page from '@/components/Page.vue'
import Reveal from '@/components/Reveal.vue'
import SectionTitle from '@/components/SectionTitle.vue'

const links = [
  { label: 'Instagram', name: '@sadarkawasan', url: 'https://www.instagram.com/sadarkawasan' },
  { label: 'Blog', name: 'sadarkawasan.wordpress.com', url: 'https://sadarkawasan.wordpress.com' },
  { label: 'Repositori GitHub', name: 'rizqyhi/sadarkawasan.org', url: 'https://github.com/rizqyhi/sadarkawasan.org' }
]
</script>
