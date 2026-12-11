# Build a Currency Converter

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React-087EA4?labelColor=61DAFB&logo=react&logoColor=000" alt="React" />
  <img src="https://img.shields.io/badge/freeCodeCamp-Certification%20Project-0A0A23?logo=freecodecamp&logoColor=white" alt="freeCodeCamp Certification Project" />
</p>

> **Milestone:** Certification Project setelah mempelajari React State, Hooks, and Routing.

## About

Build a Currency Converter adalah Certification Project dari freeCodeCamp pada kurikulum Front-End Development Libraries. Project ini membuat aplikasi konversi mata uang menggunakan React. Pengguna dapat memasukkan jumlah uang, menentukan mata uang asal dan tujuan, lalu melihat hasil konversi dengan dua angka desimal.

Aplikasi menggunakan empat kurs yang ditetapkan langsung di `exchangeRates`, yaitu USD, EUR, GBP, dan JPY. Nilai kurs tersebut **statis**, bukan hasil pengambilan data kurs secara langsung dari API. Komponen memakai `useState` untuk menyimpan pilihan pengguna dan `useMemo` untuk menghitung nilai konversi berdasarkan jumlah serta mata uang asal.

## Preview

![Build a Currency Converter Preview](./preview.jpeg)

## Konsep Utama

- React component `CurrencyConverter` dan JSX.
- Object `exchangeRates` untuk menyimpan nilai kurs tetap.
- `useState` untuk `amount`, `options`, dan `target`.
- Controlled input dan controlled select menggunakan `value` serta `onChange`.
- `Number()` untuk mengubah nilai input menjadi angka.
- `useMemo` untuk menyimpan hasil perhitungan berdasarkan dependency.
- Akses property object menggunakan bracket notation, misalnya `exchangeRates[options]` dan `convertedAmount[target]`.
- `toFixed(2)` untuk menampilkan hasil dengan dua angka desimal.

## Struktur Project

```text
project/
├── index.html
├── index.jsx
└── styles.css
```

## Source Code

- [`index.html`](./index.html)
- [`index.jsx`](./index.jsx)
- [`styles.css`](./styles.css)

## Pembahasan

### 1. Object `exchangeRates`

`exchangeRates` menyimpan kurs tetap untuk empat mata uang: `USD: 1`, `EUR: 0.92`, `GBP: 0.78`, dan `JPY: 156.7`. Nilai USD digunakan sebagai dasar perhitungan. Object ini tidak diperbarui melalui permintaan jaringan, sehingga hasil konversi mengikuti nilai yang sudah ditulis dalam source code.

### 2. Komponen `CurrencyConverter` dan state

Komponen `CurrencyConverter` diekspor dari `index.jsx` dan dirender melalui `ReactDOM.createRoot(...).render(<CurrencyConverter />)` di `index.html`. Tiga state yang dipakai adalah `amount` dengan nilai awal `1`, `options` dengan nilai awal `'USD'`, dan `target` dengan nilai awal `'EUR'`.

`amount` menentukan nominal yang dikonversi, `options` menentukan mata uang asal, sedangkan `target` menentukan mata uang tujuan. Ketiganya digunakan untuk memperbarui teks dan nilai yang ditampilkan pada komponen.

### 3. Perhitungan dengan `useMemo`

`convertedAmount` dihasilkan melalui `useMemo`. Pertama, `amount / exchangeRates[options]` menghitung nominal berdasarkan nilai kurs mata uang asal relatif terhadap USD. Nilai tersebut kemudian dikalikan dengan masing-masing property `exchangeRates` sehingga menghasilkan object dengan hasil konversi untuk `USD`, `EUR`, `GBP`, dan `JPY`.

Dependency `useMemo` adalah `[amount, options]`. Artinya, penghitungan ulang diperlukan ketika nominal atau mata uang asal berubah. `target` tidak dimasukkan ke dependency karena seluruh hasil mata uang tujuan sudah dihitung dan disimpan dalam object yang sama; perubahan `target` hanya memilih property hasil yang ditampilkan.

### 4. Controlled input untuk jumlah uang

Input `type='number'` memiliki `value={amount}`. Saat pengguna mengubah angka, `onChange` memanggil `setAmount(Number(e.target.value))`. `Number()` digunakan supaya nilai dari input diproses sebagai angka pada perhitungan.

### 5. Pemilihan mata uang asal dan tujuan

Dua elemen `select` menggunakan `value` yang berasal dari state masing-masing: `options` untuk mata uang asal dan `target` untuk mata uang tujuan. Keduanya menyediakan pilihan `USD`, `EUR`, `GBP`, dan `JPY`. Setiap perubahan pilihan memanggil setter state terkait.

Subjudul `{options} to {target} Conversion` juga mengikuti pilihan yang sedang tersimpan pada state, sehingga teks pasangan mata uang ikut berubah.

### 6. Menampilkan hasil konversi

Bagian `.result` membaca `convertedAmount[target]` untuk memilih hasil mata uang tujuan. Pemanggilan `.toFixed(2)` mengatur tampilan menjadi dua angka di belakang desimal, lalu `{target}` menambahkan kode mata uang di sebelah hasil.

Dengan nilai awal `amount = 1`, `options = 'USD'`, dan `target = 'EUR'`, hasil yang ditampilkan adalah `0.92 EUR` berdasarkan kurs statis pada object.

### 7. Peran `index.html`

File `index.html` memuat React 18.3.1, ReactDOM 18.3.1, dan Babel Standalone 7.26.5 dari CDN, menghubungkan `styles.css`, serta menyediakan elemen `#root` tempat komponen `CurrencyConverter` dirender. File ini disediakan oleh freeCodeCamp dan tidak termasuk eksperimen desain CSS.

## Method yang Dipakai

- `Number()` mengubah nilai string dari input menjadi nilai bertipe number.
- `toFixed(2)` menghasilkan representasi angka dengan dua digit desimal untuk tampilan hasil konversi.
- `ReactDOM.createRoot()` membuat root React pada elemen `#root`.
- `render()` menampilkan komponen `CurrencyConverter` pada root React.

## Eksperimen Tambahan

Saya mendesain sendiri `styles.css` karena file CSS awal pada project disediakan dalam keadaan kosong. Eksperimen ini berfokus pada tampilan, sedangkan logika konversi tetap berasal dari implementasi React pada `index.jsx`.

- Menggunakan font **Fraunces** untuk heading dan angka hasil konversi, serta **Montserrat** untuk teks antarmuka.
- Menetapkan CSS custom properties `--paper`, `--green`, `--ink`, `--font-heading`, dan `--font-body` agar warna serta tipografi konsisten.
- Membuat tampilan bergaya editorial dengan background krem `#f8f7f3`, warna hijau `#376047`, dan teks gelap `#282522`.
- Menyusun tiga field form menggunakan CSS Grid dengan `grid-template-columns: 1fr 1fr 1fr`.
- Menggunakan `clamp()` untuk mengatur ukuran judul, subjudul, dan nominal hasil berdasarkan lebar tampilan.
- Membuat elemen aksen serta panah dropdown menggunakan pseudo-element `::before` dan `::after`.
- Mempertahankan sudut tegas pada field melalui `border-radius: 0`, serta menambahkan outline saat input atau select memperoleh fokus.
- Menampilkan hasil konversi di bagian `.result` menggunakan border hijau dan angka berukuran besar.

## Ringkasan Cepat

| Konsep | Fungsi |
|---|---|
| `exchangeRates` | Menyimpan kurs statis untuk empat mata uang. |
| `useState` | Menyimpan nominal serta mata uang asal dan tujuan. |
| `value` dan `onChange` | Menghubungkan input dan select dengan state React. |
| `Number()` | Mengubah input nominal menjadi angka. |
| `useMemo` | Menghitung ulang object konversi ketika `amount` atau `options` berubah. |
| `exchangeRates[options]` | Mengakses kurs mata uang asal yang dipilih. |
| `convertedAmount[target]` | Mengambil hasil konversi untuk mata uang tujuan. |
| `toFixed(2)` | Menampilkan hasil dengan dua angka desimal. |
| CSS Grid dan `clamp()` | Mengatur tata letak serta ukuran tipografi pada desain tambahan. |

## Catatan Belajar

- **State React** menyimpan angka yang dimasukkan dan kedua pilihan mata uang sehingga UI mengikuti perubahan pengguna.
- **`useMemo`** memakai dependency `[amount, options]` karena object hasil menghitung semua mata uang tujuan sekaligus.
- **Bracket notation** memungkinkan program membaca property object berdasarkan kode mata uang yang tersimpan pada state.
- **Kurs statis** berarti nilai konversi berasal dari `exchangeRates` dalam kode dan tidak otomatis mengikuti perubahan pasar.
- **Eksperimen CSS** menambahkan rancangan visual sendiri tanpa mengubah file HTML yang disediakan freeCodeCamp.

## What I Practiced

```text
React Functional Components
JSX
React useState
Controlled Form Inputs
React useMemo
Dependency Arrays
JavaScript Objects
Bracket Notation
Numeric Input Conversion
Number Formatting with toFixed()
CSS Custom Properties
CSS Grid
Responsive Typography with clamp()
CSS Pseudo-elements
```

---

**Platform:** freeCodeCamp  
**Certification Project:** Build a Currency Converter  
**Languages:** HTML, CSS & JavaScript

---

<p align="center">
  <strong>Certification Project — Build a Currency Converter Completed</strong><br>
  <sub>Next stop: continue the Front-End Development Libraries Certification (v9) journey.</sub>
</p>
