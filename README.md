# sadarkawasan

SadarKawasan.org bermula dari gerakan kampanye Sadar Kawasan di Instagram. Kampanye ini mengajak para penggiat kegiatan luar ruang untuk lebih peduli dan menyadari status kawasan yang akan dikunjungi. Terlebih kawasan Cagar Alam yang seharusnya hanya boleh dikunjungi untuk penelitian dan pengembangan, bukan untuk kegiatan wisata.

Situs ini dibuat untuk menjadi referensi kawasan konservasi di Indonesia, sehingga memudahkan orang-orang untuk mencari tahu profil tentang kawasan yang akan mereka kunjungi. Yang pada akhirnya dapat menjadi salah satu pertimbangan dalam merencanakan dan melakukan kegiatan luar ruang.

Data-data di situs ini berasal dari berbagai sumber yang tercantum untuk tiap profil kawasan. Data diolah dan disunting oleh relawan.

## Menjalankan secara lokal

Proyek ini memakai Vue 3, Vite, Tailwind CSS, dan [shadcn-vue](https://www.shadcn-vue.com). Dibutuhkan Node.js 26 (atau 24.15+ / 22.22.2+).

```sh
npm ci
npm run serve
```

- `npm run build` — membuat versi produksi di `dist`
- `npm run preview` — menjalankan versi produksi secara lokal
- `npm run test:unit` — menjalankan pengujian
- `npm run lint` — memeriksa gaya penulisan kode

Komponen shadcn-vue ada di `src/components/ui`. Untuk menambah komponen baru: `npx shadcn-vue@latest add <nama>`.

Animasi memakai [Motion for Vue](https://motion.dev/docs/vue). Durasi dan gerakannya diatur di `src/utils/motion.js`; pengunjung yang memilih "kurangi gerakan" di perangkatnya hanya melihat perubahan halus tanpa pergeseran.

Status kunjungan tiap kawasan mengikuti jenisnya, dan diatur lewat `visit` di `src/services/conservationAreaTypes.js`.

Latar peta memakai [OpenStreetMap](https://www.openstreetmap.org) dan tidak memerlukan kunci. Jika petanya tidak dapat dimuat, misalnya saat luring, peta memakai garis batas Indonesia dari `public/data`. Alamat petanya ada di `TILE_URL` di `src/utils/map.js`; perhatikan [aturan pemakaiannya](https://operations.osmfoundation.org/policies/tiles/).

## Basis data

Data kawasan, video, dan feed Instagram dibaca langsung di browser dari berkas SQLite `public/data/sadarkawasan.sqlite` melalui [sql.js](https://sql.js.org).

- `database/schema.sql` — struktur tabel
- `database/snapshot.json` — salinan data dari situs sadarkawasan.org
- `npm run db:build` — membuat ulang berkas SQLite dari kedua berkas di atas
- `npm run db:scrape` — mengambil ulang data dari situs (menimpa `snapshot.json`)
