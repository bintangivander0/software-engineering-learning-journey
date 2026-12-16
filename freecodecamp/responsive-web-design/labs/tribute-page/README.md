# Build a Tribute Page

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Accessibility-555555?labelColor=1572B6&logo=css&logoColor=white" alt="CSS3 Accessibility" />
  <img src="https://img.shields.io/badge/freeCodeCamp-Lab-0A0A23?logo=freecodecamp&logoColor=white" alt="freeCodeCamp Lab" />
  <img src="https://img.shields.io/badge/Topic-Accessibility-4B5563" alt="Accessibility" />
</p>

> **Milestone:** Lab setelah mempelajari Accessibility.

## About

Pada lab ini, saya membuat halaman penghormatan untuk Dr. Norman Borlaug menggunakan HTML dan CSS. Halaman tersebut menampilkan judul, foto dokumenter beserta keterangannya, lima peristiwa dalam perjalanan hidupnya, kutipan, serta tautan menuju Wikipedia untuk informasi lebih lanjut.

Project ini merupakan bagian dari pembelajaran Accessibility pada Responsive Web Design Certification. Fokus requirement freeCodeCamp adalah menyusun struktur halaman yang tepat, menyediakan informasi gambar, membuat gambar responsif, dan menyediakan tautan eksternal. Di luar requirement tersebut, saya mengembangkan tampilan bergaya historical editorial.

## Preview

![Build a Tribute Page Preview](./preview.jpeg)

## Konsep Utama

- Semantic HTML
- HTML document structure dan metadata viewport
- ID dan CSS class
- Heading hierarchy
- `<figure>`, `<img>`, `alt`, dan `<figcaption>`
- `<section>`, unordered list, dan `<time>` dengan `datetime`
- `<blockquote>` dan atribusi kutipan
- External link dengan `href`, `target`, dan `rel`
- External stylesheet dan Google Fonts
- CSS custom properties dan logical properties
- Responsive image sizing
- Flexbox dan CSS Grid
- Pseudo-elements dan absolute positioning
- `clamp()`, `calc()`, dan `minmax()`
- SVG Data URL dan external background images
- `clip-path: polygon()`
- Media queries, keyboard focus, dan reduced motion

## Struktur Project

```text
tribute-page/
├── index.html
├── styles.css
├── preview.jpeg
├── wheat.png
└── field.png
```

## Source Code

- [`index.html`](./index.html)
- [`styles.css`](./styles.css)

## Pembahasan

### 1. Struktur dokumen dan `main#main`

Dokumen menggunakan `<!DOCTYPE html>`, `lang="en"`, UTF-8, metadata viewport, dan external stylesheet. Seluruh konten utama dibungkus oleh `<main id="main">`, termasuk gambar, informasi biografi, kutipan, dan tautan eksternal.

Elemen `<header>` berisi label penghormatan, rentang tahun kehidupan, `h1#title`, dan subtitle. Penggunaan `h1` sebagai judul utama dan `h2` sebagai judul timeline membentuk hierarki heading yang jelas.

### 2. Gambar dan keterangan gambar

Elemen `<figure id="img-div">` mengelompokkan `img#image` dengan `figcaption#img-caption`. Foto diambil dari aset contoh freeCodeCamp, sedangkan atribut `alt` memberikan deskripsi tekstual gambar. Caption menambahkan konteks mengenai kegiatan penelitian yang ditampilkan pada foto.

Atribut `alt` dan `<figcaption>` mempunyai fungsi berbeda. `alt` menyediakan alternatif tekstual untuk gambar, sedangkan caption memberikan keterangan yang dapat dibaca bersama gambar tersebut.

### 3. Informasi biografi dan timeline

`section#tribute-info` berisi heading serta `<ul class="timeline">` dengan lima item. Setiap `<li>` mempunyai elemen `<time>` untuk tahun dan `<p>` untuk deskripsi peristiwa. Atribut `datetime` menyediakan nilai tahun yang dapat dibaca mesin.

### 4. Kutipan dan tautan eksternal

`<blockquote class="tribute-quote">` memuat kutipan yang dalam HTML disertai atribusi menggunakan `<cite>`. Footer berisi `a#tribute-link` dengan `href` menuju Wikipedia dan `target="_blank"` untuk membuka tautan pada konteks penjelajahan baru, biasanya tab baru.

`rel="noopener noreferrer"` mencegah halaman tujuan mengakses `window.opener` dan mengirimkan informasi referrer saat navigasi melalui tautan tersebut.

### 5. CSS foundation dan typography

`@import` memuat DM Serif Display, Montserrat, dan Libre Baskerville dari Google Fonts. Custom properties di `:root` menyimpan warna, font, ukuran maksimum halaman, spacing, serta URL aset dekorasi.

`#main` menggunakan `max-width: 1200px` dan `margin-inline: auto` untuk membatasi lebar halaman dan memusatkannya. `padding-inline: var(--page-padding)` menggunakan nilai `clamp()` agar jarak horizontal menyesuaikan viewport.

### 6. Responsive image

Requirement ukuran dan posisi gambar diterapkan melalui selector berikut:

```css
#image {
  display: block;
  max-width: 100%;
  height: auto;
  margin-inline: auto;
}
```

`max-width: 100%` membatasi gambar agar tidak melebihi lebar parent tanpa memaksanya membesar. `height: auto` mempertahankan rasio gambar, sedangkan `display: block` dan `margin-inline: auto` memusatkannya.

`#img-div` menggunakan `width: fit-content`, `max-width: 100%`, dan margin horizontal otomatis untuk menyesuaikan area figure dengan kontennya.

### 7. Layout header, caption, dan timeline

Flexbox mengatur label header, garis dekorasi, subtitle, caption, dan label section. Pseudo-element pada `.header-meta` menggunakan `flex-grow` untuk mengisi ruang kosong dan `order` untuk menempatkan garis di antara kedua label.

Timeline menggunakan CSS Grid dengan kolom tahun dan deskripsi. `minmax(0, 1fr)` memungkinkan kolom deskripsi menyusut mengikuti ruang yang tersedia. `::before` pada setiap item membuat square marker, sedangkan `::after` pada item selain item terakhir menghubungkan marker dengan garis vertikal.

Posisi marker dihitung menggunakan `calc()` berdasarkan custom properties `--indent`, `--line-width`, dan `--marker-size`. Cara ini menjaga posisi marker ketika ukuran timeline berubah.

### 8. Dekorasi dan bentuk kutipan

Tekstur kertas menggunakan SVG Data URL dengan filter `feTurbulence` sebagai background berulang. Ilustrasi gandum dan lanskap pertanian menggunakan URL gambar PNG dari GitHub yang disimpan dalam `--wheat-art` dan `--field-art`.

Ilustrasi gandum ditempatkan melalui `#tribute-info::before` pada viewport minimal 1100px. Panel kutipan menggunakan `clip-path: polygon()` dengan custom property `--quote-cut` untuk membentuk sisi kiri miring. Posisi simbol kutipan dan padding teks dihitung berdasarkan nilai tersebut.

Ilustrasi lanskap menggunakan `.tribute-footer::after` dengan `aspect-ratio: 3 / 1` dan `background-size: contain` agar proporsinya tetap terjaga.

### 9. Responsive layout dan accessibility styling

Media queries pada 768px, 600px, 480px, dan 360px menyesuaikan spacing, typography, ukuran dekorasi, dan layout. Pada viewport maksimal 480px, timeline berubah menjadi satu kolom. Pada viewport maksimal 600px, bentuk miring blockquote dihilangkan dan tautan memiliki tinggi minimum 44px.

`:focus-visible` memberikan indikator fokus pada tautan ketika dinavigasi menggunakan keyboard. `@media (hover: hover)` membatasi styling hover pada perangkat yang mendukungnya. `@media (prefers-reduced-motion: reduce)` menonaktifkan transition warna tautan ketika pengguna memilih pengurangan gerakan.

## Eksperimen Tambahan

Selain requirement freeCodeCamp, saya melakukan eksperimen desain dan layout berikut:

- Mengembangkan desain historical editorial dengan palet burgundy, archival paper, charcoal ink, dan aged sand serta tiga font dari Google Fonts.
- Membuat garis dekorasi header dan caption menggunakan Flexbox serta pseudo-elements tanpa menambahkan elemen HTML kosong.
- Mengubah daftar biografi menjadi vertical timeline dengan CSS Grid, square markers, garis penghubung, dan perhitungan posisi menggunakan `calc()`.
- Membuat tekstur kertas melalui SVG Data URL dan panel kutipan dengan sisi miring menggunakan `clip-path: polygon()`.
- Mengganti ilustrasi gandum dan lanskap SVG manual dengan aset engraving PNG yang dihosting di GitHub. CSS mengatur penempatan, ukuran, dan visibilitas kedua aset tersebut.
- Menyesuaikan layout pada beberapa breakpoint, termasuk menyembunyikan ilustrasi gandum pada layar yang lebih kecil dan mengubah timeline menjadi satu kolom.
- Menambahkan styling fokus keyboard, indikator tautan eksternal, target sentuh minimum 44px pada layar kecil, dan dukungan preferensi reduced motion.
- Menggunakan `text-wrap: balance` pada paragraf footer dan `display: inline-block` pada tautan agar pemenggalan teks lebih terkontrol.

## Ringkasan Cepat

| Konsep | Fungsi |
|---|---|
| `<main>` | Membungkus konten utama dan seluruh elemen wajib lab. |
| `<figure>` dan `<figcaption>` | Mengelompokkan gambar dengan keterangannya. |
| `alt` | Menyediakan alternatif tekstual gambar. |
| `<time>` dan `datetime` | Memberikan makna semantik dan nilai tahun yang dapat dibaca mesin. |
| `<a>` | Menyediakan tautan menuju informasi tambahan. |
| `target="_blank"` | Membuka tautan pada konteks penjelajahan baru. |
| `max-width: 100%` dan `height: auto` | Membatasi ukuran gambar dan menjaga rasionya. |
| `margin-inline: auto` | Memusatkan elemen secara horizontal pada arah penulisan halaman ini. |
| `var()` | Menggunakan nilai dari CSS custom properties. |
| Flexbox | Mengatur label, teks, dan garis dekorasi dalam satu arah. |
| CSS Grid | Mengatur kolom tahun dan deskripsi timeline. |
| `::before` dan `::after` | Membuat dekorasi tanpa markup HTML tambahan. |
| `clamp()` | Menyesuaikan ukuran font dan spacing dalam batas tertentu. |
| `calc()` | Menghitung ukuran dan posisi berdasarkan nilai CSS. |
| `clip-path: polygon()` | Membentuk panel kutipan dengan sisi miring. |
| `background-size: contain` | Menampilkan seluruh gambar background tanpa mengubah proporsinya. |
| Media queries | Menyesuaikan layout berdasarkan kondisi viewport dan perangkat. |
| `:focus-visible` | Memberikan indikator fokus saat browser menentukan fokus perlu terlihat. |
| `prefers-reduced-motion` | Menyesuaikan transition dengan preferensi pengurangan gerakan. |

## Catatan Belajar

- **Semantic HTML** membantu memberikan struktur dan makna pada konten, bukan hanya mengatur tampilannya.
- **Responsive image** membutuhkan pembatasan lebar dan pemeliharaan rasio gambar. `max-width: 100%` berbeda dengan `width: 100%` karena tidak memaksa gambar membesar.
- **Alternative text dan caption** saling melengkapi, tetapi tidak mempunyai fungsi yang sama.
- **CSS custom properties** memusatkan pengaturan warna, font, spacing, dan aset agar perubahan lebih mudah dilakukan.
- **Pseudo-elements** dapat digunakan untuk dekorasi seperti garis dan marker tanpa menambah elemen HTML yang tidak diperlukan.
- **Responsive layout** tidak hanya mengecilkan ukuran desktop. Susunan kolom dan dekorasi juga dapat diubah berdasarkan ruang yang tersedia.
- **Keyboard accessibility** membutuhkan indikator fokus yang terlihat. Styling fokus tidak perlu dihilangkan demi tampilan visual.
- **External image assets** memerlukan URL file gambar yang dapat diakses browser. URL raw GitHub digunakan sebagai sumber background image.

## What I Practiced

```text
Semantic HTML
Accessible Image Markup
Heading Hierarchy
External Links
Responsive Images
CSS Custom Properties
CSS Logical Properties
Responsive Typography
CSS Flexbox
CSS Grid
CSS Pseudo-elements
CSS Positioning
CSS Background Images
SVG Data URLs
CSS Clip Path
Responsive Media Queries
Keyboard Focus Styling
Reduced Motion Preferences
```

---

**Platform:** freeCodeCamp  
**Lab:** Build a Tribute Page  
**Languages:** HTML & CSS  
**Focus:** Accessibility

---

<p align="center">
  <strong>Accessibility Section — Build a Tribute Page Completed</strong><br>
  <sub>Next stop: continue the Responsive Web Design Certification journey.</sub>
</p>
