// Soal 2 - Mengakses Elemen Array

const bahasaPemrograman = [
  "JavaScript",
  "PHP",
  "Python",
  "Java",
  "C#"
];

console.log("Bahasa pemrograman pertama:", bahasaPemrograman[0]);
console.log("Bahasa pemrograman ketiga:", bahasaPemrograman[2]);
console.log("Bahasa pemrograman terakhir:", bahasaPemrograman[4]);
console.log("Elemen pada indeks 7:", bahasaPemrograman[7]);

// Penjelasan:
// Hasilnya undefined karena Array bahasaPemrograman hanya memiliki 5 elemen
// (indeks 0 sampai 4). Indeks 7 tidak ada di dalam Array, sehingga JavaScript
// mengembalikan undefined, bukan error.
console.log("Penjelasan: Hasilnya undefined karena Array hanya memiliki 5 elemen (indeks 0-4), sehingga indeks 7 tidak tersedia.");