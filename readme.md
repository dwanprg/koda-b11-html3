## MINITASK HTML

1. Membuat form survey perokok.
2. Tambahkan tombol untuk melakukan submit dan juga reset.
3. Tampilan dibuat serupa tanpa menggunakan css dan attribute style.

## MINITASK HTML

1. Membuat tabel di halaman baru pada project sebelumnya.
2. Tabel dibuat untuk menghimpun data dari form survey dalam format yang baik dan benar.
3. Buatkan hyperlink menuju halaman hasil data survey.
4. Isikan data survey pada tabel dengan isian yang memungkinkan jika form survey berhasil di submit (buatkan min. 10 data).

## MINITASK CSS

1. Membuat styling untuk form survey menggunakan external css dengan inspirasi google forms.
2. Tidak menggunakan property display (mengubah behavior rendering)

## MINITASK JS DOM

1. membuat halaman dengan form menyerupai google form.
2. simpan data yang di submit ke dalam local storage.
3. tampilkan setiap data yang disimpan ke halama baru (halaman submission).
4. ketika broser di tutup, dan membuka kembali situs, tampilkan nama pada halaman submission data diambil dari form yang disubmit sebelumnya.



## Tag HTML yang Dipakai

- `<!doctype html>` : Menandakan file ini adalah HTML5.
- `<html>` : Pembungkus utama semua isi halaman (`lang="id"`).
- `<head>` : Bagian pengaturan halaman (tidak tampil di layar).
- `<meta>` : Mengatur huruf dan agar tampilan pas di layar HP.
- `<link>` : Menghubungkan HTML ke file CSS (`style/style.css`).
- `<title>` : Judul yang muncul di tab browser.
- `<body>` : Isi utama yang tampil di layar.
- `<form>` : Pembungkus semua isian formulir.
- `<div>` : Kotak pembungkus untuk mengelompokkan judul, pertanyaan, tombol, dan tabel.
- `<h1>` : Judul besar halaman.
- `<p>` : Paragraf keterangan di bawah judul.
- `<label>` : Teks pertanyaan dan nama pilihan pada isian.
- `<input>` : Tempat mengisi atau memilih jawaban:
  - `type="text"` : Kotak ketik nama.
  - `type="number"` : Kotak ketik umur (angka).
  - `type="radio"` : Pilihan satu jawaban saja (jenis kelamin dan status perokok).
  - `type="checkbox"` : Pilihan boleh lebih dari satu (merek rokok).
- `<button>` : Tombol kirim (`Submit`) dan hapus isian (`Reset`).
- `<a>` : Link untuk pindah ke halaman hasil survei atau kembali ke form.
- `<table>` : Membuat tabel hasil survei.
- `<caption>` : Judul di atas tabel.
- `<thead>` & `<tbody>` : Memisahkan judul kolom dan isi data tabel.
- `<tr>` : Membuat baris tabel.
- `<th>` : Kotak judul kolom (bisa digabung ke bawah dan ke samping).
- `<td>` : Kotak isi data tabel.

## CSS yang Dipakai (`style/style.css`)

- `*` : Merapikan hitungan ukuran elemen saat diberi jarak dalam.
- `body` : Mengatur jenis huruf, warna latar, warna teks, dan jarak pinggir halaman.
- `form` : Membatasi lebar form dan menaruhnya di tengah layar.
- `.top` : Membuat kotak judul putih dengan garis ungu di atas dan sudut melengkung.
- `.top h1` & `.top p` : Mengatur ukuran dan jarak teks judul serta keterangan.
- `form > div:nth-child(2) > div` : Membuat kotak putih terpisah untuk setiap pertanyaan.
- `input[type="text"]` & `input[type="number"]` : Membuat garis bawah tipis pada isian yang berubah jadi ungu tebal saat diklik.
- `input[type="radio"]` & `input[type="checkbox"]` : Mengatur ukuran, jarak, dan warna ungu saat dipilih.
- `button[type="submit"]` & `button[type="reset"]` : Mengatur tampilan tombol kirim (ungu) dan tombol reset (polos di kanan), termasuk perubahan warna saat disentuh kursor.
- `table` & `body > div` : Membuat kotak putih di tengah untuk tabel dan menyatukan garis-garis tabel.
- `table caption h1` : Mengatur ukuran dan posisi judul tabel.
- `thead th` & `tbody td` : Mengatur warna, garis kotak, jarak dalam, dan posisi teks di dalam tabel.
- `tbody td:nth-child(2)` : Membuat kolom nama rata kiri dan huruf pertamanya otomatis besar.
- `tbody tr:nth-child(even)` & `:hover` : Memberi warna selang-seling pada baris tabel dan berubah abu-abu saat disentuh kursor.
- `body > div > div` & `a` : Mengubah link `Kembali` menjadi tampilan tombol ungu di bawah tabel.

### Hasil Tampilan Form

<p align="center">
  <img src="./images/result.jpeg" alt="Tampilan Form" width="500">
</p>


### Hasil Tampilan Table Survey Smoker

<p align="center">
  <img src="./images/survey-smoker.jpeg" alt="Tampilan Table" width="500">
</p>
