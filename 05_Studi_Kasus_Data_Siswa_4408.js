// Soal 5 - Studi Kasus Data Siswa

const namaSiswa = [
  "Andi",
  "Budi",
  "Citra",
  "Dewi",
  "Eko"
];

const nilaiSiswa = [80, 75, 90, 85, 70];

// 1. Jumlah siswa
console.log("Jumlah siswa:", namaSiswa.length);

// 2. Nama dan nilai siswa pertama
console.log("Siswa pertama:", namaSiswa[0], "- Nilai:", nilaiSiswa[0]);

// 3. Nama dan nilai siswa terakhir menggunakan length
console.log(
  "Siswa terakhir:",
  namaSiswa[namaSiswa.length - 1],
  "- Nilai:",
  nilaiSiswa[nilaiSiswa.length - 1]
);

// 4. Perbarui nilai Budi (indeks 1) dari 75 menjadi 88
nilaiSiswa[1] = 88;

// 5. Perbarui nilai Eko (indeks 4) dari 70 menjadi 82
nilaiSiswa[4] = 82;

// 6. Nama dan nilai siswa ketiga
console.log("Siswa ketiga:", namaSiswa[2], "- Nilai:", nilaiSiswa[2]);

// 7. Seluruh isi kedua Array setelah pembaruan
console.log("Nama siswa:", namaSiswa);
console.log("Nilai siswa:", nilaiSiswa);

// Tantangan tambahan (opsional): memeriksa ketersediaan indeks
const indeksDicari = 7;

if (indeksDicari >= 0 && indeksDicari < namaSiswa.length) {
  console.log("Indeks", indeksDicari, "tersedia:", namaSiswa[indeksDicari], "- Nilai:", nilaiSiswa[indeksDicari]);
} else {
  console.log("Indeks", indeksDicari, "tidak tersedia. Array hanya memiliki", namaSiswa.length, "elemen (indeks 0-" + (namaSiswa.length - 1) + ").");
}