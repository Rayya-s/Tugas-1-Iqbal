/** Dummy data tugas Praktik SITTA — dimuat sebelum js/script.js */
var dataPengguna = [
  {
    id: 1,
    nama: "Rina Wulandari",
    email: "rina@ut.ac.id",
    password: "rina123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Jakarta",
  },
  {
    id: 2,
    nama: "Agus Pranoto",
    email: "agus@ut.ac.id",
    password: "agus123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Makassar",
  },
  {
    id: 3,
    nama: "Siti Marlina",
    email: "siti@ut.ac.id",
    password: "siti123",
    role: "Puslaba",
    lokasi: "Pusat",
  },
  {
    id: 4,
    nama: "Doni Setiawan",
    email: "doni@ut.ac.id",
    password: "doni123",
    role: "Fakultas",
    lokasi: "FISIP",
  },
  {
    id: 5,
    nama: "Admin SITTA",
    email: "admin@ut.ac.id",
    password: "admin123",
    role: "Administrator",
    lokasi: "Pusat",
  },
];

var dataBahanAjar = [
  {
    kodeLokasi: "OTMP01",
    kodeBarang: "ASIP4301",
    namaBarang: "Pengantar Ilmu Komunikasi",
    jenisBarang: "BMP",
    edisi: "2",
    stok: 548,
    cover: "img/pengantar_komunikasi.jpg",
  },
  {
    kodeLokasi: "0JKT01",
    kodeBarang: "EKMA4216",
    namaBarang: "Manajemen Keuangan",
    jenisBarang: "BMP",
    edisi: "3",
    stok: 392,
    cover: "img/manajemen_keuangan.jpg",
  },
  {
    kodeLokasi: "0SBY02",
    kodeBarang: "EKMA4310",
    namaBarang: "Kepemimpinan",
    jenisBarang: "BMP",
    edisi: "1",
    stok: 278,
    cover: "img/kepemimpinan.jpg",
  },
  {
    kodeLokasi: "0MLG01",
    kodeBarang: "BIOL4211",
    namaBarang: "Mikrobiologi Dasar",
    jenisBarang: "BMP",
    edisi: "2",
    stok: 165,
    cover: "img/mikrobiologi.jpg",
  },
  {
    kodeLokasi: "0UPBJJBDG",
    kodeBarang: "PAUD4401",
    namaBarang: "Perkembangan Anak Usia Dini",
    jenisBarang: "BMP",
    edisi: "4",
    stok: 204,
    cover: "img/paud_perkembangan.jpeg",
  },
];

/** Key lookup: Nomor Delivery Order / Billing */
var dataTracking = {
  "2023001234": {
    nomorDO: "2023001234",
    nama: "ROIKA HEPRIDA SITIO",
    nim: "013251234",
    rute: "TANGERANG SELATAN → PEMATANG SIANTAR",
    alamat: "Jl. Sisingamangaraja No. 12, Kota Pematang Siantar, Sumatera Utara",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE",
    tanggalKirim: "2025-08-25",
    jenisPaket: "Paket BMP - Reguler",
    kodePaketReferensi: "0JKT01",
    total: "Rp 180.000",
    pengirim: "UNIVERSITAS TERBUKA",
    perjalanan: [
      {
        waktu: "2025-08-25 10:12:20",
        keterangan:
          "Penerimaan di Loket TANGERANG SELATAN. Pengirim: UNIVERSITAS TERBUKA",
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub TANGERANG SELATAN",
      },
      {
        waktu: "2025-08-25 18:42:03",
        keterangan: "Diteruskan ke Kantor Hub Medan via Hub Jakarta Selatan",
      },
      {
        waktu: "2025-08-26 09:08:41",
        keterangan: "Tiba di Hub SPP MEDAN",
      },
    ],
  },
  "2023005678": {
    nomorDO: "2023005678",
    nama: "Agus Pranoto",
    nim: "0212340567",
    rute: "TANGERANG SELATAN → CIMAHI",
    alamat: "Jl. Cihanjuang Rahayu Parahyangan, Cimahi, Jawa Barat",
    status: "Selesai Antar",
    ekspedisi: "Pos Indonesia",
    tanggalKirim: "2025-08-25",
    jenisPaket: "Paket BMP — Pos Kilat",
    kodePaketReferensi: "0UPBJJBDG",
    total: "Rp 220.000",
    pengirim: "UNIVERSITAS TERBUKA",
    perjalanan: [
      {
        waktu: "2025-08-25 10:12:20",
        keterangan:
          "Penerimaan di Loket TANGERANG SELATAN. Pengirim: UNIVERSITAS TERBUKA",
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub TANGERANG SELATAN",
      },
      {
        waktu: "2025-08-25 16:30:10",
        keterangan: "Diteruskan ke Kantor Kota Bandung",
      },
      {
        waktu: "2025-08-26 12:15:33",
        keterangan: "Tiba di Hub Kota BANDUNG",
      },
      {
        waktu: "2025-08-26 15:06:12",
        keterangan: "Proses antar ke Cimahi",
      },
      {
        waktu: "2025-08-26 20:00:00",
        keterangan: "Selesai antar — diterima: Agus Pranoto",
      },
    ],
  },
};
