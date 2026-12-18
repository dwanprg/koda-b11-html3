## MINITASK HTML

1. Membuat form survey perokok.
2. Tambahkan tombol untuk melakukan submit dan juga reset.
3. Tampilan dibuat serupa tanpa menggunakan css dan attribute style.

## Tag HTML yang Dipakai

- `<!doctype html>` : Menandakan dokumen HTML5.
- `<html>` : Tag utama pembungkus halaman (`lang="id"`).
- `<head>` : Bagian informasi halaman.
- `<meta>` : Pengaturan karakter (`UTF-8`) dan layar responsif (`viewport`).
- `<title>` : Judul di tab browser (`FORM`).
- `<body>` : Isi utama halaman yang tampil.
- `<form>` : Pembungkus seluruh elemen formulir.
- `<div>` : Mengelompokkan setiap pertanyaan, pilihan, dan tombol agar rapi.
- `<label>` : Teks pertanyaan dan keterangan untuk setiap input (`for` dihubungkan dengan `id`).
- `<input>` : Kolom isian dan pilihan dalam formulir:
  - `type="text"` : Input teks untuk nama.
  - `type="number"` : Input angka untuk umur.
  - `type="radio"` : Pilihan tunggal untuk jenis kelamin (`Laki-laki`/`Perempuan`) dan status perokok (`Ya`/`Tidak`).
  - `type="checkbox"` : Pilihan ganda untuk merek rokok yang pernah dicoba (`Gudang Garam Filter`, `Lucky Strike`, `Marlboro`, `Esse`).
- `<button>` : Tombol aksi di akhir form (`type="submit"` untuk mengirim dan `type="reset"` untuk mengosongkan isian).

### Hasil Tampilan Form

<p align="center">
  <img src="./images/result.jpeg" alt="Tampilan Form" width="500">
</p>
