## MINITASK HTML

1. Membuat form survey perokok.
2. Tambahkan tombol untuk melakukan submit dan juga reset.
3. Tampilan dibuat serupa tanpa menggunakan css dan attribute style.

## MINITASK HTML

1. Membuat tabel di halaman baru pada project sebelumnya.
2. Tabel dibuat untuk menghimpun data dari form survey dalam format yang baik dan benar.
3. Buatkan hyperlink menuju halaman hasil data survey.
4. Isikan data survey pada tabel dengan isian yang memungkinkan jika form survey berhasil di submit (buatkan min. 10 data).

## Tag HTML yang Dipakai

- `<!doctype html>` : Menandakan dokumen HTML5.
- `<html>` : Tag utama pembungkus halaman (`lang="id"`).
- `<head>` : Bagian informasi halaman.
- `<meta>` : Pengaturan karakter (`UTF-8`) dan layar responsif (`viewport`).
- `<title>` : Judul di tab browser (`FORM` dan `Survey Results on Smokers`).
- `<body>` : Isi utama halaman yang tampil.
- `<div>` : Mengelompokkan elemen form dan meratakan posisi tabel ke tengah (`align="center"`).
- `<form>` : Pembungkus seluruh elemen formulir di `index.html`.
- `<label>` : Teks pertanyaan dan keterangan untuk setiap input (`for` terhubung ke `id`).
- `<input>` : Kolom isian dan pilihan dalam formulir:
  - `type="text"` : Input teks untuk nama.
  - `type="number"` : Input angka untuk umur.
  - `type="radio"` : Pilihan tunggal untuk jenis kelamin (`Laki-laki`/`Perempuan`) dan status perokok (`Ya`/`Tidak`).
  - `type="checkbox"` : Pilihan ganda untuk merek rokok (`Gudang Garam Filter`, `Lucky Strike`, `Marlboro`, `Esse`).
- `<button>` : Tombol aksi di akhir form (`type="submit"` dan `type="reset"`).
- `<a>` : Tautan perpindahan antar halaman (`Lihat Hasil Survey` ke `result.html` dan `Kembali` ke `index.html`).
- `<table>` : Menampilkan data hasil survei dalam bentuk tabel (`border="1"`, `width="50%"`).
- `<caption>` & `<h1>` : Judul utama pada bagian atas tabel.
- `<thead>` & `<tbody>` : Memisahkan bagian header (judul kolom) dan isi data tabel.
- `<tr>` : Baris pada tabel (`align="center"`).
- `<th>` : Sel header tabel dengan penggabungan baris (`rowspan="2"`) dan kolom (`colspan="4"` untuk merek rokok).
- `<td>` : Sel data hasil survei (`align="left"` pada kolom nama).

### Hasil Tampilan Form

<p align="center">
  <img src="./images/result.jpeg" alt="Tampilan Form" width="300">
</p>

### Hasil Tampilan Table Survey Smoker

<p align="center">
  <img src="./images/survey-smoker.jpeg" alt="Tampilan Table" width="300">
</p>
