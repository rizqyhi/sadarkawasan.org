<template>
  <Page>
    <template #header>
      <span class="mr-1" aria-hidden="true">👋</span>
      Tentang #SadarKawasan
    </template>

    <SectionTitle>#SadarKawasan</SectionTitle>
    <div class="grid gap-8 md:grid-cols-6">
      <img src="https://pbs.twimg.com/profile_images/836488213099249664/ICOHUFSw_400x400.jpg" alt="" class="w-32 md:w-full">
      <div class="md:col-span-5">
        <p class="mb-4">Sadar kawasan merupakan media kampanye di sosial media untuk menghimbau masyarakat tidak mendatangi kawasan Cagar Alam untuk kepentingan pariwisata dan mengembalikan Cagar Alam ke fungsi awalnya yang hanya boleh didatangi untuk kepentingan penelitian.</p>
        <ul class="list-disc pl-10">
          <li>Instagram: <a href="https://www.instagram.com/sadarkawasan" target="_blank" rel="noopener">@sadarkawasan</a></li>
          <li>Blog: <a href="https://sadarkawasan.wordpress.com" target="_blank" rel="noopener">sadarkawasan.wordpress.com</a></li>
        </ul>
      </div>
    </div>

    <SectionTitle class="mt-12">SadarKawasan.org</SectionTitle>
    <p class="mb-4">Situs ini dibangun sebagai media pelengkap kampanye #SadarKawasan, sekaligus sebagai referensi data status kawasan konservasi di Indonesia. Harapan kami, dengan situs ini masyarakat dapat mengetahui status dari suatu kawasan sebelum mengunjungi kawasan tersebut. Dan pada akhirnya turut berkontribusi dalam menjaga keseimbangan ekosistem kawasan konservasi di Indonesia.</p>
    <p class="mb-4">Kode sumber dan data pada situs ini bersifat terbuka. Siapa saja bisa berkontribusi untuk turut mengembangkan atau memperkaya data kawasan. Data yang dimasukkan tentu saja harus berasal dari sumber yang valid.</p>
    <ul class="list-disc pl-10">
      <li>Repositori GitHub: <a href="https://github.com/rizqyhi/sadarkawasan.org">rizqyhi/sadarkawasan.org</a></li>
    </ul>
  </Page>
</template>

<script setup>
import Page from '@/components/Page.vue'
import SectionTitle from '@/components/SectionTitle.vue'
</script>
