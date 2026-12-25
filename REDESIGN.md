# Desain ulang SadarKawasan.org

Catatan untuk pemilik repositori [rizqyhi/sadarkawasan.org](https://github.com/rizqyhi/sadarkawasan.org), sebagai pendamping PR dari branch `redesign` ke `dev`.

**Fokus PR ini adalah perbaikan tampilan.** Tujuannya supaya pengunjung langsung tahu apakah suatu kawasan boleh dikunjungi untuk wisata. Alamat halaman, isi profil kawasan, dan pesan kampanyenya tetap sama.

Meski begitu, ada tiga perubahan teknis yang ikut terbawa dan perlu Anda ketahui sebelum menyetujui:

1. **Data dibaca dari berkas SQLite, bukan lagi langsung dari Firestore.** Perubahan di Firestore tidak otomatis tampil di situs. Ini bisa dikembalikan, lihat [Kembali ke Firebase](#kembali-ke-firebase).
2. **Kerangka kerjanya diganti** dari Vue 2 dan Vue CLI ke Vue 3 dan Vite.
3. **Google Analytics dilepas**, dan belum ada penggantinya.

Daftar yang perlu Anda kerjakan ada di [Sebelum menyetujui PR](#sebelum-menyetujui-pr).

## Perubahan tampilan

| Bagian | Sebelumnya | Sekarang |
| --- | --- | --- |
| Status kunjungan | Hanya dijelaskan di halaman jenis kawasan | Tampil di peta, daftar, dan halaman kawasan: **Tutup** (merah), **Terbatas** (kuning), **Boleh** (hijau). Bentuk tandanya juga berbeda, jadi tidak bergantung pada warna |
| Peta utama | Penanda berwarna per jenis kawasan | Penanda status, daftar kawasan yang bisa dicari, serta saringan status dan jenis |
| Klik penanda | Langsung membuka halaman kawasan | Menampilkan kartu ringkas dulu, dengan tombol "Lihat detail" |
| Halaman kawasan | Peta di atas, lalu tabel | Status kunjungan di paling atas, daftar flora dan fauna, serta peta lokasi |
| Jenis kawasan | Emoji ✅ ⚠ 🚫 | Ikon dan teks hijau, kuning, dan merah |
| Menu di ponsel | Tersembunyi di balik tombol | Bilah menu yang selalu terlihat di bawah |
| Tema | Terang saja | Terang, gelap, atau mengikuti sistem |
| Warna dan ikon | Bawaan Bootstrap, emoji, ikon Vue CLI | Warna diambil dari logo kampanye, ikon Lucide, favicon dan ikon aplikasi dari logo |
| Latar peta | Google Maps (perlu kunci API) | OpenStreetMap (tanpa kunci) |
| Gerakan | Transisi sederhana | Animasi singkat pada penanda, menu, kartu, dan perpindahan halaman, yang dikurangi jika pengunjung memilih "kurangi gerakan" di perangkatnya |
| Saat gagal memuat | Halaman kosong | Pesan kesalahan dengan tombol "Coba lagi" |

Status kunjungan ditentukan dari **jenis** kawasan, lewat `visit` di [conservationAreaTypes.js](src/services/conservationAreaTypes.js):

- Cagar Alam: tutup untuk wisata
- Suaka Margasatwa: wisata terbatas
- Taman Nasional, Taman Hutan Raya, dan Taman Wisata Alam: boleh untuk wisata

## Perubahan teknis

- **Vue 3, Vite, Tailwind CSS 4, dan shadcn-vue** menggantikan Vue 2, Vue CLI 3, Bootstrap, dan Sass.
- **Node.js** yang dibutuhkan: 26, 24.15+, atau 22.22.2+.
- **Peta** memakai OpenStreetMap. `VUE_APP_GMAPS_KEY` tidak dipakai lagi. Jika peta gagal dimuat, garis batas Indonesia dari `public/data` tetap tampil.
- **Pengujian** dipindah ke Vitest (29 pengujian). Templat Cypress bawaan dihapus karena belum pernah diisi.
- **Cloud Functions** (`fetchIgFeed`) diperbarui ke `firebase-functions` 7, `firebase-admin` 14, dan Node 22. Fungsinya masih generasi pertama. Pembaruan ini lolos lint dan bisa dimuat, tetapi **belum pernah di-deploy**.
- **Dihapus karena tidak dipakai lagi:** store Vuex yang masih kosong, klien Firebase, dan `vue-analytics`.
- **Tidak berubah:** tulisan blog tetap diambil dari WordPress.com, dan `firebase.json`, `firestore.rules`, serta `firestore.indexes.json` sama seperti sebelumnya.

## Data dari SQLite

### Cara kerjanya

```text
Firestore ──db:scrape──▶ database/snapshot.json ──db:build──▶ public/data/sadarkawasan.sqlite ──▶ browser
```

Browser mengunduh berkas SQLite (sekitar 300 KB) satu kali, lalu membacanya langsung dengan [sql.js](https://sql.js.org). Tidak ada server basis data, dan pengunjung tidak bisa mengubah datanya.

| Berkas | Isi |
| --- | --- |
| [database/schema.sql](database/schema.sql) | Struktur tabel |
| [database/snapshot.json](database/snapshot.json) | Salinan data publik dari Firestore, diambil 25 Desember 2026 |
| [database/scrape.js](database/scrape.js) | Mengambil data dari Firestore. Hanya membaca, tanpa login |
| [database/build.js](database/build.js) | Membuat berkas SQLite dari dua berkas pertama |
| [src/utils/database.js](src/utils/database.js) | Membuka berkas SQLite di browser |

Isinya 158 kawasan, 4 video, dan 12 kiriman Instagram.

### Memperbarui data

Jika data diubah di Firestore, ambil ulang lalu bangun ulang:

```sh
npm run db:scrape
npm run db:build
npm run test:unit
```

Untuk perbaikan kecil, sunting `database/snapshot.json` lalu jalankan `npm run db:build`. Setelah itu commit `snapshot.json` **dan** `sadarkawasan.sqlite`, kemudian deploy.

Jangan menyunting berkas `.sqlite` secara langsung, karena akan tertimpa saat `db:build` dijalankan.

> **Perhatian:** `db:scrape` menimpa seluruh `snapshot.json`, termasuk perbaikan yang hanya dibuat di sana. Saat ini ada satu perbaikan seperti itu, yaitu batas Gunung Merapi (lihat [Data yang perlu diperbaiki](#3-data-yang-perlu-diperbaiki)).

### Kelebihan dan kekurangannya

- **Kelebihan:** tidak perlu kunci Firebase untuk menjalankan situs, tidak ada kuota baca Firestore (sebelumnya membuka peta membaca seluruh koleksi kawasan), dan riwayat perubahan data tercatat di Git.
- **Kekurangan:** data tidak langsung diperbarui. Setiap perubahan perlu dibangun ulang dan di-deploy.

## Kembali ke Firebase

Tampilan baru tidak bergantung pada SQLite. Hanya tiga berkas di `src/services` yang mengambil data, jadi ada dua pilihan:

- **Pilihan A: tetap memakai SQLite.** Firestore tetap menjadi tempat menyunting data, dan `db:scrape` serta `db:build` dijalankan sebelum deploy. Tidak ada kode yang perlu diubah.
- **Pilihan B: membaca langsung dari Firestore seperti dulu.** Ikuti langkah di bawah. Cocok jika perubahan data harus segera tampil.

Langkah pilihan B sudah dicoba di salinan terpisah dengan `firebase` 13.5: lint, pengujian, dan build berhasil, dan peta, halaman kawasan, serta halaman kampanye menampilkan data dari Firestore.

### 1. Ganti paketnya

```sh
npm install firebase
npm uninstall sql.js
```

### 2. Isi `.env.local`

Nama variabelnya sama seperti dulu. `VUE_APP_DATABASE_URL` tidak diperlukan untuk Firestore.

```sh
VUE_APP_API_KEY=
VUE_APP_AUTH_DOMAIN=
VUE_APP_PROJECT_ID=
VUE_APP_STORAGE_BUCKET=
VUE_APP_MESSAGING_SENDER_ID=
```

### 3. Buat `src/utils/firebase.js`

```js
import { initializeApp } from 'firebase/app'
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore'

const app = initializeApp({
  apiKey: import.meta.env.VUE_APP_API_KEY,
  authDomain: import.meta.env.VUE_APP_AUTH_DOMAIN,
  projectId: import.meta.env.VUE_APP_PROJECT_ID,
  storageBucket: import.meta.env.VUE_APP_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VUE_APP_MESSAGING_SENDER_ID
})

// Data yang pernah dibuka tetap bisa dibaca saat luring
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
})
```

### 4. Ganti isi tiga berkas di `src/services`

`src/services/conservationAreaService.js`:

```js
import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { db } from '@/utils/firebase'

export default {
  async getAll () {
    const areas = await getDocs(collection(db, 'kawasan'))

    return areas.docs.map(area => {
      const { type, name, lat, lng } = area.data()
      return { id: area.id, type, name, lat, lng }
    })
  },

  async get (id) {
    const area = await getDoc(doc(db, 'kawasan', id))

    if (!area.exists()) {
      throw new Error(`Conservation area "${id}" not found`)
    }

    const { boundaries = [], contacts = [], dataSources = [], ...data } = area.data()

    return {
      ...data,
      id: area.id,
      boundaries,
      // Sebagian kawasan hanya punya narahubung kosong
      contacts: contacts.filter(({ name, address, phone }) => (name + address + phone).trim()),
      // Satu dokumen memakai "sources", bukan "source"
      dataSources: dataSources
        .map(({ source, sources }) => ({ source: source || sources || '' }))
        .filter(({ source }) => source.trim())
    }
  }
}
```

`src/services/videoService.js`:

```js
import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/utils/firebase'

// Videos are stored with their regular YouTube URL, but shown in an iframe
function toEmbedUrl (url) {
  return url.replace(/\/watch\?v=([\w-]+).*$/, '/embed/$1')
}

export default {
  async getAll () {
    const videos = await getDocs(collection(db, 'videos'))
    return videos.docs.map(video => ({ ...video.data(), id: video.id, url: toEmbedUrl(video.data().url) }))
  }
}
```

`src/services/instagramFeedService.js`:

```js
import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/utils/firebase'

export default {
  async getAll () {
    const feeds = await getDocs(collection(db, 'media-feeds'))
    return feeds.docs.map(feed => ({ ...feed.data(), id: feed.id }))
  }
}
```

### 5. Bersihkan sisa SQLite

- Hapus `src/utils/database.js`, `public/data/sadarkawasan.sqlite`, dan `tests/unit/DatabaseServices.spec.js`.
- Hapus folder `database` beserta skrip `db:scrape` dan `db:build` di `package.json`. Simpan `snapshot.json` jika ingin punya cadangan data.
- Di `vite.config.mjs`, hapus `wasm` dan `sqlite` dari `globPatterns`.
- Sesuaikan bagian "Basis data" di `README.md`.

### 6. Periksa hasilnya

```sh
npm run lint
npm run test:unit
npm run build
npm run preview
```

Batas Gunung Merapi yang salah akan muncul lagi, kecuali sudah diperbaiki di Firestore.

## Sebelum menyetujui PR

### 1. Coba di komputer sendiri

- [ ] Pasang Node.js 26 (atau 24.15+ / 22.22.2+), lalu jalankan `npm ci` dan `npm run serve`. Tidak perlu `.env.local`.
- [ ] Jalankan `npm run lint`, `npm run test:unit`, dan `npm run build`.
- [ ] Buka semua halaman di komputer dan ponsel, dengan tema terang dan gelap.
- [ ] Jalankan `npm run build` dan `npm run preview`, buka situsnya, matikan internet, lalu muat ulang. Situs seharusnya tetap terbuka. **Mode luring ini belum diuji di browser.**

### 2. Putuskan hal-hal berikut

- [ ] **Sumber data:** tetap memakai SQLite (pilihan A) atau kembali ke Firestore (pilihan B).
- [ ] **Status kunjungan:** apakah pembagian tutup, terbatas, dan boleh sudah tepat? Statusnya hanya mengikuti jenis kawasan, jadi penutupan sementara dan zonasi taman nasional tidak terlihat. Pengunjung diminta mengecek informasi terbaru dari pengelola.
- [ ] **Kalimat baru:** periksa anjuran di halaman kawasan, yang ada di [VisitPlate.vue](src/components/VisitPlate.vue).
- [ ] **Analytics:** kode lama memakai Universal Analytics (`UA-100268600-1`), yang sudah dihentikan Google. Jika statistik pengunjung masih diperlukan, siapkan properti Google Analytics 4 atau layanan lain.
- [ ] **Latar peta:** server OpenStreetMap gratis, tetapi tidak menjamin ketersediaan dan bisa membatasi pemakaian yang berat. Baca [aturan pemakaiannya](https://operations.osmfoundation.org/policies/tiles/). Penyedianya bisa diganti lewat `TILE_URL` di [map.js](src/utils/map.js).

### 3. Data yang perlu diperbaiki

Masalah ini sudah ada di data asal. Sebaiknya diperbaiki di Firestore supaya tidak terbawa lagi oleh `db:scrape`.

- [ ] **Cagar Alam Balai Raja** (`MRvZbXVN1bMwGpahhPiQ`) tercatat berjenis `sm`, sehingga tampil sebagai "Wisata terbatas". Pastikan mana yang benar, nama atau jenisnya. Jika memang cagar alam, statusnya seharusnya "Tutup untuk wisata".
- [ ] **Suaka Margasatwa Pulau Rambut** tercatat dua kali (`Orm9mCIIFfgkSTP7D2vG` dan `VDUz1UwNfqtZQmwzXKRs`).
- [ ] **Taman Nasional Gunung Merapi** (`nseGBUPwjNhdUDd4LP7z`) punya batas yang mencakup sebagian besar Jawa hingga laut di selatannya. Di PR ini batas tersebut sudah dihapus dari `snapshot.json`, tetapi di Firestore masih ada.
- [ ] **Catatan penyunting** "tambahan" masih terbaca di deskripsi Cagar Alam Gunung Papandayan (`3AGnEt7gGs48JNhH7AdS`).
- [ ] **Kiriman Instagram** terakhir berasal dari Maret 2019. Gambar yang tautannya sudah kedaluwarsa tidak ditampilkan, hanya teksnya.

### 4. Deploy dengan aman

Perintah di bawah memakai target `app` dari `firebase.json`. Target itu harus sudah terdaftar di `.firebaserc` Anda, yang tidak ikut disimpan di Git.

- [ ] Coba dulu di saluran pratinjau:

  ```sh
  firebase hosting:channel:deploy redesign --only app
  ```

- [ ] Setelah PR digabung, deploy **hosting saja**:

  ```sh
  firebase deploy --only hosting:app
  ```

- [ ] Jangan menjalankan `firebase deploy` tanpa `--only`. Perintah itu juga mengirim aturan Firestore dan Cloud Functions:
  - `firebase/firestore.rules` di repositori ini mengatur koleksi `ig-feeds`, padahal situs membaca `media-feeds`. Samakan dulu dengan aturan yang aktif di Firebase Console.
  - `fetchIgFeed` membaca halaman Instagram dengan cara dari tahun 2019. Uji dulu apakah masih berfungsi sebelum di-deploy.
- [ ] Buka situsnya dengan browser yang pernah mengunjungi versi lama. Versi lama bisa masih tampil pada kunjungan pertama. Versi baru muncul setelah semua tab situs ditutup lalu dibuka lagi.
- [ ] Jika kunci Google Maps lama tidak dipakai di tempat lain, nonaktifkan di Google Cloud Console.

### Jika ada masalah setelah deploy

Kembalikan rilis sebelumnya lewat Firebase Console, di riwayat rilis Hosting. Data di Firestore tidak tersentuh oleh PR ini, jadi versi lama tetap bisa berjalan seperti biasa.
