// Soal 4 - Properti length

const daftarProduk = [
  "Keyboard",
  "Mouse",
  "Monitor",
  "Flashdisk",
  "Headset",
  "Webcam"
];

// 1. Jumlah seluruh produk
console.log("Jumlah seluruh produk:", daftarProduk.length);

// 2. Indeks produk terakhir
console.log("Indeks produk terakhir:", daftarProduk.length - 1);

// 3. Nama produk terakhir menggunakan length
console.log("Nama produk terakhir:", daftarProduk[daftarProduk.length - 1]);

// 4. Nama produk pada indeks tengah sebelah kiri (jika jumlah elemen genap)
if (daftarProduk.length % 2 === 0) {
  const indeksTengah = Math.floor((daftarProduk.length - 1) / 2);
  console.log("Indeks tengah sebelah kiri:", indeksTengah);
  console.log("Nama produk pada indeks tengah sebelah kiri:", daftarProduk[indeksTengah]);
} else {
  console.log("Jumlah elemen ganjil, tidak ada indeks tengah sebelah kiri.");
}