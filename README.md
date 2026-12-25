# sadarkawasan

SadarKawasan.org bermula dari gerakan kampanye Sadar Kawasan di Instagram. Kampanye ini mengajak para penggiat kegiatan luar ruang untuk lebih peduli dan menyadari status kawasan yang akan dikunjungi. Terlebih kawasan Cagar Alam yang seharusnya hanya boleh dikunjungi untuk penelitian dan pengembangan, bukan untuk kegiatan wisata.

Situs ini dibuat untuk menjadi referensi kawasan konservasi di Indonesia, sehingga memudahkan orang-orang untuk mencari tahu profil tentang kawasan yang akan mereka kunjungi. Yang pada akhirnya dapat menjadi salah satu pertimbangan dalam merencanakan dan melakukan kegiatan luar ruang.

Data-data di situs ini berasal dari berbagai sumber yang tercantum untuk tiap profil kawasan. Data diolah dan disunting oleh relawan.

## Menjalankan secara lokal

Proyek ini membutuhkan Node.js 10.

```sh
npm ci
npm run serve
```

Latar peta memakai Google Maps. Isi `VUE_APP_GMAPS_KEY` di `.env.local` untuk menghilangkan tanda air "For development purposes only".

## Basis data

Data kawasan, video, dan feed Instagram dibaca langsung di browser dari berkas SQLite `public/data/sadarkawasan.sqlite` melalui [sql.js](https://sql.js.org).

- `database/schema.sql` — struktur tabel
- `database/snapshot.json` — salinan data dari situs sadarkawasan.org
- `npm run db:build` — membuat ulang berkas SQLite dari kedua berkas di atas
- `npm run db:scrape` — mengambil ulang data dari situs (menimpa `snapshot.json`)
