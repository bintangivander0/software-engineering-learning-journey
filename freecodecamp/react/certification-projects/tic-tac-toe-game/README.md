# Build a Tic-Tac-Toe Game

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React-087EA4?labelColor=61DAFB&logo=react&logoColor=000" alt="React" />
  <img src="https://img.shields.io/badge/freeCodeCamp-Certification%20Project-0A0A23?logo=freecodecamp&logoColor=white" alt="freeCodeCamp Certification Project" />
</p>

> **Milestone:** Certification Project setelah mempelajari React State, Hooks, and Routing.

## About

Project ini merupakan permainan Tic-Tac-Toe dua pemain berbasis React. Papan permainan terdiri dari sembilan tombol yang tersusun dalam grid 3×3. Pemain X memulai giliran, kemudian permainan bergantian antara X dan O sampai ada pemenang atau seluruh kotak terisi tanpa pemenang.

Aplikasi menampilkan giliran berikutnya, hasil kemenangan atau seri, dan menyediakan tombol **Reset Game** untuk memulai permainan kembali. Project ini dikerjakan sebagai **Certification Project** pada kurikulum Front-End Development Libraries Certification freeCodeCamp.

## Preview

![Build a Tic-Tac-Toe Game Preview](./preview.jpeg)

## Konsep Utama

- React functional component `Board` dan JSX.
- `useState` untuk menyimpan isi papan dan giliran pemain.
- Array `winningPatterns` untuk menyimpan delapan kombinasi kemenangan.
- Array destructuring pada `const [a, b, c] = pattern`.
- `find()` untuk mencari kombinasi kemenangan yang cocok.
- Conditional rendering untuk status giliran, kemenangan, dan hasil seri.
- `every()` untuk memastikan seluruh kotak telah terisi.
- Spread syntax (`[...squares]`) untuk membuat array baru saat memperbarui papan.
- Event handler `onClick` untuk langkah pemain dan reset.
- `map()` untuk merender sembilan tombol dari state `squares`.
- `useRef` untuk menyimpan referensi tombol papan.
- Keyboard event `onKeyDown` dan `focus()` untuk perpindahan fokus dengan tombol panah.

## Struktur Project

```text
build-a-tic-tac-toe-game/
├── index.html
├── index.jsx
└── styles.css
```

## Source Code

- [`index.jsx`](./index.jsx)
- [`index.html`](./index.html)
- [`styles.css`](./styles.css)

## Pembahasan

### 1. Kombinasi Kemenangan dan `calculateWinner()`

`winningPatterns` berisi delapan array indeks: tiga baris, tiga kolom, dan dua diagonal. Function `calculateWinner(squares)` menggunakan `find()` untuk mengambil kombinasi pertama yang memenuhi syarat: kotak pertama tidak bernilai `null`, dan ketiga kotak dalam kombinasi tersebut memiliki nilai yang sama.

Function tersebut mengembalikan array kombinasi yang menang, atau `undefined` ketika belum ada yang cocok. Nilai ini kemudian digunakan untuk menentukan simbol pemenang sekaligus menandai kotak pada kombinasi kemenangan.

### 2. State Papan dan Giliran Pemain

`useState(Array(9).fill(null))` membuat state `squares` yang berisi sembilan kotak kosong. `isXNext` diinisialisasi dengan `true` agar pemain pertama adalah X. Nilai `currentPlayer` ditentukan melalui conditional expression berdasarkan state giliran tersebut.

`winningLine` diambil dari `calculateWinner(squares) || []`. Jika ditemukan kombinasi, `winner` mengambil simbol pada indeks pertama dari kombinasi tersebut. `isDraw` bernilai `true` ketika tidak ada pemenang dan semua kotak telah terisi.

### 3. Memproses Langkah dengan `handleClick()`

`handleClick(index)` menghentikan proses ketika kotak yang diklik sudah terisi atau permainan sudah memiliki pemenang. Jika langkah diperbolehkan, `const nextSquares = [...squares]` membuat array baru, lalu posisi sesuai `index` diisi simbol `currentPlayer`.

`setSquares(nextSquares)` memperbarui papan dan `setIsXNext(prev => !prev)` mengganti giliran. Ketika seluruh kotak terisi tanpa pemenang, tampilan menyatakan seri; tidak ada kotak kosong yang dapat dipilih lagi.

### 4. Merender Grid dan Status Permainan

`squares.map((square, index) => ...)` menghasilkan sembilan elemen `button` dengan class `square`. Setiap tombol menampilkan `square` yang sesuai dan memanggil `handleClick(index)` ketika diklik.

Bagian `game-status` menampilkan `Winner: X` atau `Winner: O` jika ada pemenang, `It's a Draw!` ketika seri, atau `Next Player:` selama permainan berlangsung. Elemen `current-player` menampilkan simbol yang relevan atau `-` saat seri.

### 5. Mengulang Permainan dengan `handleReset()`

`handleReset()` mengembalikan seluruh isi papan menjadi `null` dan mengatur giliran pertama kembali ke X. Setelah itu, `squareRefs.current[0]?.focus()` memindahkan fokus ke tombol pertama jika referensinya tersedia.

### 6. Referensi Tombol dan Navigasi Keyboard

`useRef([])` menyimpan referensi elemen tombol. Callback `ref` pada setiap `button` menempatkan referensi DOM pada posisi indeks yang sesuai di `squareRefs.current`.

`handleKeyDown(event, index)` menangani `ArrowUp`, `ArrowDown`, `ArrowLeft`, dan `ArrowRight`. Setiap tombol panah menghitung indeks tujuan sesuai posisi dalam grid 3×3, membatasi perpindahan pada tepi papan, mencegah perilaku default event, lalu menggunakan `focus()` untuk memindahkan fokus tanpa otomatis mengisi kotak.

### 7. Penanda Kombinasi Pemenang

Class tombol dibentuk dari nilai `square` dan hasil `winningLine.includes(index)`. Kotak yang termasuk kombinasi kemenangan memperoleh class `winning`. CSS kemudian membedakan tampilan `.square.X.winning` dan `.square.O.winning` menggunakan warna masing-masing simbol.

### 8. Gaya Antarmuka pada `styles.css`

CSS memakai custom properties untuk warna, font, dan lebar maksimum aplikasi. `.game-board` menggunakan CSS Grid dengan `repeat(3, minmax(0, 1fr))`; `.square` memakai `aspect-ratio: 1` agar kotak tetap persegi.

Typography dibedakan menggunakan Bodoni Moda untuk judul, Montserrat untuk teks antarmuka, dan Space Grotesk untuk simbol permainan. Media queries menyesuaikan ukuran dan jarak pada layar sempit maupun viewport dengan tinggi terbatas.

## Method yang Dipakai

- `find()` mencari kombinasi pertama yang memenuhi kondisi menang.
- `every()` memeriksa apakah seluruh kotak telah terisi.
- `map()` membuat elemen tombol dari isi array `squares`.
- `includes()` memeriksa apakah indeks kotak termasuk kombinasi pemenang.
- `fill()` menginisialisasi atau mengosongkan sembilan posisi papan dengan `null`.
- `focus()` memindahkan fokus keyboard ke tombol tertentu.
- `preventDefault()` mencegah aksi default tombol panah saat navigasi pada papan.

## Eksperimen Tambahan

Di luar user stories yang mewajibkan grid 3×3, pergantian X/O, pemeriksaan pemenang atau seri, dan tombol reset, saya menambahkan beberapa perilaku serta penyesuaian visual:

- **Navigasi keyboard:** tombol panah memindahkan fokus antar-kotak melalui `handleKeyDown()`, `useRef`, dan `focus()`.
- **Fokus setelah reset:** saat tombol reset ditekan, fokus diarahkan ke kotak pertama.
- **Penyorotan kemenangan:** kombinasi kotak pemenang diberi class `winning` dan warna yang sesuai dengan X atau O.
- **Indikator status pemain:** simbol X dan O menggunakan warna yang berbeda; kondisi seri memiliki tampilan tersendiri.
- **Desain visual pribadi:** mengatur warna biru, merah, dan permukaan paper, memakai Bodoni Moda, Montserrat, dan Space Grotesk, serta menambahkan aksen visual melalui pseudo-elements.
- **Penyesuaian layar:** menggunakan media queries untuk lebar dan tinggi viewport, `container-type: inline-size`, `cqi`, serta `clamp()` untuk mengatur ukuran tampilan.
- **Fokus dan gerakan:** menambahkan `:focus-visible` untuk navigasi keyboard dan `prefers-reduced-motion` untuk meniadakan transisi ketika pengguna memilih pengurangan gerakan.

Bagian-bagian ini didokumentasikan sebagai eksplorasi pribadi, bukan sebagai requirement tambahan freeCodeCamp.

## Ringkasan Cepat

| Konsep | Fungsi |
|---|---|
| `winningPatterns` | Menyimpan delapan kombinasi kemenangan. |
| `calculateWinner()` | Menentukan kombinasi kotak yang menang. |
| `useState` | Mengelola papan permainan dan giliran X/O. |
| `useRef` | Menyimpan referensi tombol papan. |
| `handleClick()` | Memproses langkah yang masih diperbolehkan. |
| `handleReset()` | Mengosongkan papan dan mengembalikan giliran ke X. |
| `handleKeyDown()` | Mengatur perpindahan fokus melalui tombol panah. |
| `map()` | Merender sembilan kotak berdasarkan array state. |
| `every()` | Memeriksa apakah papan sudah penuh. |
| `includes()` | Menentukan kotak yang mendapat class `winning`. |
| CSS Grid | Membuat papan 3×3. |
| Media queries | Menyesuaikan tampilan pada ukuran layar berbeda. |

## Catatan Belajar

- **State papan:** setiap perubahan langkah menghasilkan array baru sebelum dipakai oleh `setSquares()`.
- **Pergantian giliran:** `setIsXNext(prev => !prev)` membalik nilai giliran setelah langkah yang valid.
- **Pemenang:** delapan kombinasi indeks diperiksa melalui `calculateWinner()`.
- **Seri:** `squares.every()` dipadukan dengan ketiadaan pemenang untuk mendeteksi papan penuh tanpa kemenangan.
- **Render daftar:** satu array state digunakan untuk membuat sembilan tombol melalui `map()`.
- **Referensi DOM:** `useRef` memungkinkan fokus diarahkan ke tombol tanpa menyimpan referensi tersebut sebagai state.
- **CSS responsif:** grid, ukuran relatif, dan media queries membantu mempertahankan susunan papan pada berbagai ukuran layar.

## What I Practiced

```text
React Functional Components
JSX Rendering
useState Hook
useRef Hook
Array Destructuring
Array find and every Methods
Array map and includes Methods
Immutable Array Updates with Spread Syntax
Conditional Rendering
Event Handling
Keyboard Navigation and Focus Management
CSS Grid and Responsive Media Queries
CSS Custom Properties
Focus-Visible and Reduced-Motion Styles
```

---

**Platform:** freeCodeCamp  
**Certification Project:** Build a Tic-Tac-Toe Game  
**Languages:** HTML, CSS & JavaScript

---

<p align="center">
  <strong>Certification Project — Build a Tic-Tac-Toe Game Completed</strong><br>
  <sub>Next stop: continue the Front-End Development Libraries Certification journey.</sub>
</p>
