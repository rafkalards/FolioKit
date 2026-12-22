/*
 * script.js: interaksi media pembelajaran "Portofolio Digital Menggunakan Canva"
 * Kelompok 1 · Teknologi Pendidikan A · Pengembangan Multimedia Pembelajaran
 *
 * Cara kerja singkat:
 *  - Semua layar dibuat oleh fungsi SCR.<nama>() lalu ditampilkan oleh go(nama, nomor).
 *  - AFT.<nama>() dijalankan setelah layar tampil (animasi, tur, dll).
 *  - Jendela kecil (menu, contoh, Kak Folio, dll) dibuka dengan sheet(nama).
 *  - Progres disimpan di objek S (localStorage) lewat save().
 *  - lock() menentukan bagian mana yang masih terkunci, nxt() bagian berikutnya.
 *
 * Daftar bagian (cari dengan "===== nama bagian" atau "----- nama bagian"):
 *   1. Konten
 *   2. Data
 *   3. Data per akun
 *   4. Suara
 *   5. Utilitas
 *   6. Navigasi
 *   7. Beranda
 *   8. Contoh interaktif
 *   9. Video YouTube (dimuat saat diklik)
 *  10. Materi
 *  11. Aktivitas
 *  12. Praktik
 *  13. Pre-test dan post-test (fungsi bersama, post-test, rapor)
 *  14. Refleksi
 *  15. Rapor
 *  16. Panel
 *  17. Efek interaksi
 *  18. Warna sampul materi dan rak buku dekorasi
 *  19. Mode pratinjau
 *  20. Kuesioner uji coba
 *  21. Akses pemilik vs pengguna (panel pemilik)
 *  22. Intro animasi (cerita Raka, tanpa file video)
 *  23. Homepage: judul muncul per kata & sorotan kursor
 *  24. Homepage: jaring titik bergerak (ikut kursor)
 *  25. Materi: gambaran singkat beranimasi (mesin linimasa sederhana)
 *  26. Mode cerita: slide berurutan per materi
 *  27. Peta materi
 *  28. Contoh portofolio jadi (16:9, benar vs kurang tepat)
 *  29. Kamus istilah
 *  30. Ikon tambahan dan kapabilitas AI/unduhan
 *  31. (dipindah ke bagian 13)
 *  32. Pre-test
 *  33. Peta konsep
 *  34. Tur panduan
 *  35. Kak Folio versi bawaan (tanpa internet)
 *  36. Navigasi
 *  37. Asisten AI
 *  38. Cek portofolio pakai AI
 *  39. Sertifikat
 *  40. Gaya template Canva
 *  41. Profil
 *  42. Cek cepat
 *  43. Lencana
 *  44. Simulasi portofolio
 *  45. Efek teks mengetik
 *  46. Efek transisi antarlayar
 */
const P = {
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/>',
  task: '<path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/>',
  lap: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/>',
  chk: '<path d="M5 12l5 5 9-10"/>',
  ref: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  arr: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  bk: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  dn: '<path d="M6 9l6 6 6-6"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z"/>',
  warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
  rst: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  out: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  ai: '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
  dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upl: '<path d="M12 15V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
};
const I = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const esc = (s) =>
  String(s == null ? '' : s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

/* ---------- konten ---------- */

/* Rubrik penilaian 1 sampai 4, dipakai di Materi 8, contoh Raka, dan Refleksi */
const RUB = [
  [
    'Kelengkapan isi',
    [
      'Masih banyak bagian yang kosong.',
      'Lima bagian ada, tapi karya belum diberi keterangan.',
      'Lengkap, tiap karya ada peran dan hasilnya.',
      'Lengkap dan sudah disesuaikan dengan posisi yang dilamar.',
    ],
  ],
  [
    'Kerapian desain',
    [
      'Sulit dibaca, warna dan huruf campur aduk.',
      'Terbaca, tapi jarak dan posisi judul masih berubah-ubah.',
      'Rapi dan gayanya sama di semua halaman.',
      'Rapi, dan karya utamanya langsung menonjol.',
    ],
  ],
  [
    'Kesan pertama',
    [
      'Nama dan posisi susah ditemukan.',
      'Nama kelihatan, tapi posisinya belum jelas.',
      'Nama, posisi, dan bidang terbaca dalam 10 detik.',
      'Dalam 10 detik, pembaca sudah ingat satu karyamu.',
    ],
  ],
];

/* Isi tiap bagian materi: [judul, penjelasan, kotak tambahan].
   Kotak tambahan: { k: judul, l: [daftar], n: 1 = langkah bernomor } atau { x: [judul, teks], y: [judul, teks], s: 1 = netral } untuk perbandingan. */
const M = [
  {
    t: 'Konsep Portofolio Digital',
    s: 'Apa itu portofolio digital, dan kenapa penting buat cari kerja pertama.',
    p: [
      [
        'Apa itu portofolio digital?',
        'Kumpulan bukti kemampuanmu yang disusun rapi dan bisa dibuka online. Semua bidang bisa punya, bukan cuma desainer.',
        {
          k: 'Yang bisa jadi bukti',
          l: [
            'Hasil kerja: laporan, tabel data, modul, desain, kode, atau video',
            'Kegiatan: magang, organisasi, kepanitiaan, atau relawan',
            'Pengakuan: sertifikat, piagam, atau tanggapan atasan dan dosen',
          ],
        },
      ],
      [
        'Bedanya dengan CV',
        'CV bilang kamu bisa. Portofolio menunjukkan buktinya. Keduanya saling melengkapi, bukan saling menggantikan.',
        {
          x: ['Di CV', '"Mampu mengelola acara."'],
          y: ['Di portofolio', '"Seminar karier, 180 peserta. Aku menyusun jadwal dan memimpin 12 panitia. Acara selesai tepat waktu."'],
          s: 1,
        },
      ],
      [
        'Fungsinya',
        'Ada tiga: menunjukkan kompetensi, menyimpan karyamu di satu tempat, dan membantu perekrut menilai kamu sebelum wawancara.',
        {
          k: 'Kapan dipakai',
          l: [
            'Saat melamar: dikirim bersama CV.',
            'Saat wawancara: dibuka sambil kamu cerita prosesnya.',
            'Setelah bekerja: jadi catatan perkembanganmu.',
          ],
        },
      ],
      [
        'Manfaatnya buat kamu',
        'Perekrut lebih cepat paham kemampuanmu, kamu lebih pede waktu wawancara, dan isinya bisa diperbarui kapan saja tanpa cetak ulang.',
        {
          k: 'Cara mengubah klaim jadi bukti',
          n: 1,
          l: [
            'Tulis satu klaim, misalnya "teliti".',
            'Ingat satu kejadian yang menunjukkannya.',
            'Tulis apa yang kamu kerjakan dan apa hasilnya.',
          ],
        },
      ],
    ],
    h: [
      'Menganggap portofolio sama saja dengan CV',
      'Memasukkan semua file tanpa dipilih',
      'Lupa menyertakan tautan yang bisa dibuka',
    ],
    tip: 'Sebelum mulai, tanya ke diri sendiri: siapa yang bakal lihat portofolio ini, dan apa yang ingin mereka yakini tentang aku?',
    v: ['SqUFC4R_vpM', 'Cara Membuat Portofolio Lamaran Kerja'],
  },
  {
    t: 'Struktur Portofolio Digital',
    s: 'Lima bagian yang hampir selalu ada di portofolio yang enak dibaca.',
    p: [
      [
        'Profil diri',
        'Nama, satu kalimat posisi (misalnya "Staf Administrasi, fresh graduate"), dan 2 sampai 3 kalimat tentang kekuatanmu.',
        {
          k: 'Rumus profil tiga kalimat',
          n: 1,
          l: [
            'Siapa kamu: lulusan apa dan fokus di bidang apa.',
            'Bisa apa: dua kemampuan utamamu.',
            'Buktinya: satu hasil yang pernah kamu capai.',
          ],
        },
      ],
      [
        'Pendidikan dan pengalaman',
        'Kampus, jurusan, tahun lulus, lalu magang, organisasi, atau kepanitiaan yang nyambung dengan bidangmu. Yang terbaru ditaruh paling atas.',
        {
          x: ['Kurang jelas', 'Panitia seminar'],
          y: ['Lebih jelas', 'Koordinator acara seminar karier (2025). Menyusun jadwal dan memimpin 12 panitia.'],
        },
      ],
      [
        'Skill',
        'Cukup 5 sampai 8 skill. Kelompokkan biar gampang dibaca, misalnya Keahlian utama, Aplikasi, dan Kerja tim.',
        {
          x: ['Kurang jelas', 'Microsoft Office 90%, rajin, jujur'],
          y: ['Lebih jelas', 'Excel: rumus dan tabel pivot, dipakai di Karya 1'],
        },
      ],
      [
        'Proyek atau karya',
        'Bagian paling penting. Tiap karya diberi judul, peranmu, alat yang dipakai, dan hasilnya.',
        {
          k: 'Isi satu halaman karya',
          l: [
            'Judul yang spesifik, bukan "Karya 1"',
            'Satu sampai tiga gambar yang jelas',
            'Keterangan: masalahnya, peranmu, dan hasilnya',
            'Tautan ke karya aslinya kalau ada',
          ],
        },
      ],
      [
        'Kontak',
        'Email aktif, LinkedIn, dan nomor yang bisa dihubungi. Taruh di akhir dan pastikan semuanya masih aktif.',
        {
          k: 'Cek dulu',
          l: [
            'Email memakai nama asli, bukan julukan.',
            'Tautan LinkedIn kebuka ke profilmu.',
            'Alamat rumah lengkap tidak perlu ditulis.',
          ],
        },
      ],
    ],
    h: ['Profil kepanjangan, isinya cerita hidup', 'Skill cuma daftar tanpa bukti karya', 'Lupa mencantumkan kontak'],
    tip: 'Tiap skill yang kamu tulis sebaiknya punya minimal satu karya yang membuktikannya.',
    v: ['RsMxYg7RIe4', 'Cara Bikin Portfolio untuk Melamar Kerja'],
  },
  {
    t: 'Menentukan Isi Portofolio',
    s: 'Tidak semua karya harus masuk. Pilih yang paling nyambung dengan kerjaan yang kamu incar.',
    p: [
      [
        'Pilih informasi yang relevan',
        'Mulai dari lowongannya. Catat kemampuan yang diminta, lalu pilih informasi yang menjawabnya. Hobi memasak, misalnya, tidak perlu ditulis kalau kamu melamar jadi staf administrasi.',
        {
          k: 'Cara membaca lowongan',
          n: 1,
          l: [
            'Buka satu lowongan yang kamu incar.',
            'Tandai 3 sampai 5 kata yang sering muncul, misalnya "teliti" atau "Excel".',
            'Cari satu bukti untuk tiap kata itu.',
          ],
        },
      ],
      [
        'Pilih karya yang relevan',
        'Pakai tiga saringan: relevan dengan posisi, kualitasnya bikin kamu bangga, dan peran serta hasilnya jelas. Tiga sampai enam karya terbaik sudah cukup.',
        {
          k: 'Tanya ke tiap karya',
          l: [
            'Relevan: posisi ini butuh kemampuan yang ada di karya ini?',
            'Berkualitas: aku bangga menunjukkannya?',
            'Terbukti: aku bisa menjelaskan peran dan hasilnya?',
          ],
        },
      ],
      [
        'Kalau belum punya karya',
        'Tugas kuliah, organisasi, magang, dan kepanitiaan juga karya, asal kamu bisa menjelaskan peran dan hasilnya. Masih kosong? Buat satu proyek latihan kecil, lalu tulis terus terang bahwa itu proyek latihan.',
        {
          k: 'Sumber karya yang sering terlewat',
          l: [
            'Tugas akhir, laporan, atau presentasi kuliah',
            'Notulen, jadwal, atau laporan kegiatan organisasi',
            'Bantuan kecil untuk UMKM, sekolah, atau komunitas di dekatmu',
          ],
        },
      ],
      [
        'Sesuaikan dengan pekerjaan',
        'Satu portofolio bisa disesuaikan untuk tiap lamaran. Simpan satu versi lengkap, lalu tampilkan halaman yang paling cocok dengan posisinya.',
        {
          k: 'Yang ditonjolkan tiap bidang beda',
          l: [
            'Administrasi: kerapian dokumen dan ketelitian data',
            'Pemasaran: ide promosi dan angka hasilnya',
            'Pendidikan: modul, media ajar, dan tanggapan peserta',
            'Desain: karya visual beserta prosesnya',
          ],
        },
      ],
    ],
    h: [
      'Memasukkan semua karya yang pernah dibuat',
      'Karya tanpa keterangan peran dan hasil',
      'Karya kelompok tanpa menyebut bagian yang kamu kerjakan',
    ],
    tip: 'Uji tiap karya: kalau dihapus, apakah perekrut kehilangan bukti penting? Kalau tidak, hapus saja.',
    v: ['wMyNU7E7208', 'Gini Cara Membuat Portofolio yang Dilirik HRD'],
  },
  {
    t: 'Mengenal Canva',
    s: 'Tampilan Canva dan fitur dasar yang bakal sering kamu pakai.',
    p: [
      [
        'Tampilan Canva',
        'Di beranda ada kolom cari template, tombol Buat desain, dan daftar desain terakhir. Untuk portofolio, pilih ukuran Presentasi (16:9) atau Website.',
        {
          k: 'Mulai desain baru',
          n: 1,
          l: [
            'Masuk ke canva.com lewat laptop atau aplikasi HP.',
            'Klik Buat desain, lalu pilih Presentasi (16:9).',
            'Klik judul di bagian atas dan beri nama desainnya.',
          ],
        },
      ],
      [
        'Template',
        'Kerangka siap pakai. Ganti teks, warna, dan fotonya, tapi pertahankan susunannya supaya tetap rapi.',
        {
          k: 'Cara pakai template',
          n: 1,
          l: [
            'Ketik "portofolio" atau "portfolio" di kolom cari.',
            'Pilih yang simpel dan punya halaman untuk karya.',
            'Ganti semua teks dan foto contoh sampai tidak ada yang tersisa.',
          ],
        },
      ],
      [
        'Teks dan elemen',
        'Menu Teks untuk judul dan isi, menu Elemen untuk bentuk, garis, ikon, dan foto. Karya sendiri dimasukkan lewat menu Unggahan.',
        {
          k: 'Elemen yang berguna buat portofolio',
          l: [
            'Bingkai (Frames): foto otomatis terpotong rapi',
            'Tabel (Tables): jadwal, rekap, atau daftar',
            'Bagan (Charts): angka hasil kerjamu',
          ],
        },
      ],
      [
        'Pengaturan desain',
        'Toolbar di atas kanvas dipakai untuk mengatur huruf, warna, ukuran, dan posisi. Klik kanan untuk duplikat atau kunci elemen.',
        {
          k: 'Jalan pintas (di Mac pakai Cmd)',
          l: ['Ctrl+Z: membatalkan langkah terakhir', 'Ctrl+D: menggandakan elemen', 'Ctrl+G: menggabungkan beberapa elemen'],
        },
      ],
    ],
    h: [
      'Memilih template yang terlalu ramai',
      'Memakai elemen berlabel Pro tanpa sadar',
      'Tidak memberi nama file desain',
    ],
    tip: 'Elemen bergambar mahkota itu berbayar (Pro). Kalau muncul tanda air, ganti dengan elemen yang gratis.',
    v: ['ynwUuEELPYw', 'Belajar Canva untuk Pemula dari Nol'],
  },
  {
    t: 'Prinsip Dasar Desain',
    s: 'Empat hal yang bikin portofolio terlihat rapi tanpa harus jago desain.',
    p: [
      [
        'Layout',
        'Atur posisi dan susunan informasi. Pakai jarak tepi yang sama dan beri ruang kosong. Ruang kosong bikin mata tidak capek.',
        {
          k: 'Resep aman',
          l: [
            'Satu halaman, satu pesan utama.',
            'Jarak tepi sama di semua halaman.',
            'Yang berhubungan didekatkan, yang berbeda diberi jarak.',
          ],
        },
      ],
      [
        'Warna',
        'Satu warna utama, satu pendukung, sisanya netral. Pastikan teks kontras dengan latarnya, misalnya teks gelap di latar terang.',
        {
          k: 'Patokan 60 : 30 : 10',
          l: [
            '60% warna dominan, biasanya latar',
            '30% warna utama untuk judul dan blok',
            '10% warna aksen untuk hal yang penting',
          ],
        },
      ],
      [
        'Tipografi',
        'Maksimal dua jenis huruf: satu untuk judul, satu untuk isi. Bedakan ukurannya. Di kanvas Presentasi Canva, misalnya judul 60, subjudul 36, isi 24.',
        {
          k: 'Biar enak dibaca',
          l: [
            'Rata kiri untuk teks lebih dari dua baris.',
            'Jarak antarbaris sekitar 1,5.',
            'Huruf kapital semua cukup untuk label pendek.',
          ],
        },
      ],
      [
        'Konsistensi',
        'Gaya yang sama diulang di semua halaman. Warna, huruf, dan posisi judul jangan berubah-ubah.',
        {
          k: 'Cara cepat menjaganya',
          n: 1,
          l: [
            'Rapikan satu halaman sampai kamu puas.',
            'Duplikat halaman itu, lalu ganti isinya.',
            'Lihat semua halaman berjajar. Ada yang beda sendiri?',
          ],
        },
      ],
    ],
    h: ['Terlalu banyak warna dan jenis huruf', 'Teks menumpuk tanpa jarak', 'Gaya berubah di tiap halaman'],
    tip: 'Coba sipitkan mata saat melihat desainmu. Kalau judul dan karya utama masih kelihatan jelas, susunannya sudah oke.',
    v: null,
  },
  {
    t: 'Membuat Portofolio dengan Canva',
    s: 'Urutan kerja dari template kosong sampai portofolio siap diperiksa.',
    p: [
      [
        'Menentukan template',
        'Pilih template yang sesuai bidang dan tujuanmu. Yang simpel biasanya lebih aman.',
        {
          k: 'Cek sebelum memilih',
          l: [
            'Gratis, tidak ada ikon mahkota.',
            'Ada halaman untuk karya, bukan cuma sampul.',
            'Tulisannya masih terbaca di layar HP.',
          ],
        },
      ],
      [
        'Memasukkan konten',
        'Isi profil, pendidikan, pengalaman, dan skill. Pakai kalimat pendek, bukan paragraf panjang.',
        {
          x: ['Terlalu umum', '"Saya pribadi yang pekerja keras, jujur, dan mudah beradaptasi di lingkungan baru."'],
          y: ['Singkat dan ada isinya', '"Lulusan Administrasi yang terbiasa merapikan data. Terakhir, menata 500 arsip surat saat magang."'],
        },
      ],
      [
        'Menyusun karya',
        'Unggah karya sebagai gambar yang jelas. Tambahkan keterangan 2 sampai 3 baris: masalahnya apa, peranmu apa, hasilnya apa.',
        {
          k: 'Kalimat siap isi',
          l: [
            'Masalah: "Sebelumnya ... sehingga ..."',
            'Peran: "Aku mengerjakan ... memakai ..."',
            'Hasil: "Sekarang ... jadi ..." (angka, waktu, atau tanggapan)',
          ],
        },
      ],
      [
        'Mengatur tampilan',
        'Terapkan layout, warna, huruf, dan konsistensi. Susunan yang disarankan: sampul, profil, pendidikan, skill, 3 sampai 4 halaman karya, lalu kontak.',
        {
          k: 'Rapikan dengan urutan ini',
          n: 1,
          l: [
            'Samakan posisi judul dan jarak tepi.',
            'Samakan warna dan jenis huruf.',
            'Buang elemen yang tidak menambah informasi.',
          ],
        },
      ],
    ],
    h: ['Karya cuma ditempel tanpa keterangan', 'Halamannya kebanyakan', 'Urutan halaman loncat-loncat'],
    tip: 'Tidak punya angka hasil? Pakai waktu yang dihemat, jumlah pemakai, atau tanggapan orang. Jangan mengarang.',
    v: ['lqKBnNoWVVU', 'Tutorial Lengkap Membuat Portofolio Digital dengan Canva'],
  },
  {
    t: 'Publikasi Portofolio',
    s: 'Cek ulang, simpan, lalu bagikan ke orang yang tepat.',
    p: [
      [
        'Memeriksa hasil',
        'Cek salah ketik, kelengkapan, kualitas gambar, dan tautan. Minta satu teman membacanya dua menit, biasanya dia menemukan yang kamu lewatkan.',
        {
          k: 'Cek singkat',
          n: 1,
          l: [
            'Baca keras-keras supaya salah ketik lebih gampang ketahuan.',
            'Klik semua tautan satu per satu.',
            'Buka hasilnya di HP. Tulisannya masih terbaca?',
          ],
        },
      ],
      [
        'Menjaga privasi dan izin',
        'Portofolio bisa diteruskan ke siapa saja. Samarkan data orang lain, dan minta izin dulu sebelum menampilkan dokumen dari tempat magang atau kerja.',
        {
          k: 'Jangan ikut ditampilkan',
          l: [
            'Nomor KTP dan alamat lengkapmu',
            'Data asli pelanggan, siswa, atau rekan kerja',
            'Dokumen internal yang belum diizinkan',
          ],
        },
      ],
      [
        'Menyimpan',
        'PDF untuk lamaran lewat email, PNG atau JPG untuk media sosial. Beri nama file yang jelas, misalnya NamaLengkap_Portofolio_Posisi.pdf.',
        {
          k: 'Langkah di Canva',
          n: 1,
          l: [
            'Klik Bagikan, lalu Unduh.',
            'Pilih PDF Standar untuk dibaca di layar, PDF Cetak untuk dicetak.',
            'Buka filenya dan coba klik tautannya. Di PNG dan JPG, tautan tidak bisa diklik.',
          ],
        },
      ],
      [
        'Membagikan',
        'Di Canva klik Bagikan, lalu atur akses jadi "hanya lihat". Buka tautannya di jendela penyamaran untuk memastikan orang lain bisa membukanya.',
        {
          k: 'Langkah di Canva',
          n: 1,
          l: [
            'Ubah akses jadi "Siapa saja yang memiliki tautan".',
            'Pilih izin untuk melihat saja, lalu salin tautannya.',
            'Hapus halaman dan catatan yang tidak terpakai, karena bisa ikut terlihat.',
          ],
        },
      ],
      [
        'Menyesuaikan dengan pekerjaan',
        'Sebelum dikirim, pastikan isi dan karya yang tampil memang cocok dengan posisi yang kamu lamar.',
        {
          k: 'Isi email lamaran',
          l: [
            'Subjek: nama dan posisi yang dilamar',
            'Dua atau tiga kalimat tentang siapa kamu dan buktimu',
            'Lampiran PDF, ditambah tautan versi online',
          ],
        },
      ],
    ],
    h: [
      'Mengirim tautan dengan akses edit',
      'Tidak mengecek tautan sebelum dibagikan',
      'Nama file "Desain tanpa judul"',
    ],
    tip: 'Simpan satu versi PDF sebagai cadangan, jaga-jaga kalau internet sedang bermasalah.',
    v: ['BkhwVxaeLF8', 'Cara Membuat Buku Portofolio Digital dengan Canva dan Heyzine Flipbook'],
  },
  {
    t: 'Evaluasi dan Perbaikan',
    s: 'Cara menilai portofolio sendiri, lalu memperbaikinya satu per satu.',
    p: [
      [
        'Cek kelengkapan',
        'Lima bagian ada semua? Karyanya relevan? Informasinya benar? Cocokkan dengan skor di bawah ini.',
        { k: 'Skor kelengkapan isi', n: 1, l: RUB[0][1] },
      ],
      [
        'Cek desain',
        'Mudah dibaca, rapi, warnanya nyaman, hurufnya konsisten? Beri nilai 1 sampai 4 untuk tiap poin. Targetnya minimal 3.',
        { k: 'Skor kerapian desain', n: 1, l: RUB[1][1] },
      ],
      [
        'Perbaikan',
        'Mulai dari yang paling penting: kesalahan informasi dulu, lalu masalah desain besar, terakhir detail kecil.',
        {
          k: 'Contoh urutannya',
          n: 1,
          l: [
            'Salah informasi: nomor HP keliru, tautan mati, nama salah tulis',
            'Masalah besar: karya tanpa keterangan, halaman terlalu padat',
            'Detail kecil: ikon, jarak, dan pilihan kata',
          ],
        },
      ],
      [
        'Refleksi',
        'Tanya diri sendiri: kalau aku jadi perekrut, apa kesan pertamaku dalam 10 detik? Lalu minta pendapat orang lain.',
        {
          k: 'Tiga pertanyaan buat temanmu',
          n: 1,
          l: [
            'Setelah 10 detik, menurutmu aku melamar jadi apa?',
            'Karya mana yang paling kamu ingat?',
            'Bagian mana yang bikin bingung?',
          ],
        },
      ],
    ],
    h: ['Menilai cuma dari selera sendiri', 'Memperbaiki semuanya sekaligus', 'Tidak minta pendapat orang lain'],
    tip: 'Masukan paling berguna datang dari orang yang mirip dengan pembacamu, misalnya kakak tingkat yang sudah bekerja.',
    v: null,
  },
];

const AK = [
  { k: 'a1', t: 'Fungsi Portofolio', m: 'Konsep' },
  { k: 'a2', t: 'Susun Strukturnya', m: 'Struktur' },
  { k: 'a3', t: 'Pilih Karya yang Pas', m: 'Studi kasus' },
  { k: 'a4', t: 'Mana yang Lebih Enak Dibaca?', m: 'Prinsip desain' },
  { k: 'a5', t: 'Cocokkan Istilah', m: 'Istilah kunci' },
  { k: 'a6', t: 'Benar atau Salah', m: 'Salah kaprah' },
  { k: 'a7', t: 'Urutkan Langkahnya', m: 'Alur kerja' },
];

const PR = [
  {
    t: 'Pilih template',
    d: 'Mulai dari kerangka yang sudah rapi.',
    l: [
      'Buka canva.com, lalu masuk atau daftar.',
      'Klik Buat desain, pilih Presentasi (16:9).',
      'Ketik "portfolio" di kolom cari, pilih template yang simpel.',
    ],
  },
  {
    t: 'Isi data dirimu',
    d: 'Ganti teks contoh dengan datamu sendiri.',
    l: [
      'Tulis nama dan satu kalimat posisi di halaman sampul.',
      'Isi profil, pendidikan, pengalaman, dan skill.',
      'Pakai kalimat pendek supaya gampang dibaca.',
    ],
  },
  {
    t: 'Masukkan karya',
    d: 'Bagian yang paling dilihat perekrut.',
    l: [
      'Unggah 3 sampai 6 karya terbaik lewat menu Unggahan.',
      'Tulis judul, peranmu, dan hasilnya di setiap karya.',
      'Taruh karya paling kuat di urutan pertama.',
    ],
  },
  {
    t: 'Rapikan tampilan',
    d: 'Sentuhan akhir sebelum diperiksa.',
    l: [
      'Pakai maksimal dua jenis huruf.',
      'Satu warna utama, satu pendukung, sisanya netral.',
      'Samakan jarak dan posisi judul di semua halaman.',
    ],
  },
];

/* Soal pre-test dan post-test: 2 soal tiap materi (1 konsep, 1 penerapan), sama untuk kedua tes supaya hasilnya bisa dibandingkan.
   Format: [soal, pilihan, kunci, materi, pembahasan]. Pembahasan tidak menyebut huruf pilihan karena urutannya diacak di post-test. */
const QZ = [
  [
    'Apa yang paling membedakan portofolio digital dari CV?',
    [
      'Portofolio lebih panjang dan lebih berwarna daripada CV',
      'Portofolio menunjukkan hasil kerjanya, CV merangkum riwayatnya',
      'Portofolio hanya dibutuhkan pelamar di bidang desain dan seni',
      'Portofolio dikirim sebagai pengganti CV supaya berkasnya ringkas',
    ],
    1,
    0,
    'CV merangkum riwayat dan kemampuan, portofolio menunjukkan hasil kerjanya. Karena itu keduanya dikirim bersama.',
  ],
  [
    'Di CV, Rani menulis bahwa dia teliti. Bukti mana yang paling meyakinkan untuk portofolionya?',
    [
      'Sertifikat peserta webinar tentang produktivitas dan manajemen waktu',
      'Foto meja kerjanya yang selalu tertata rapi',
      'Arsip 500 surat yang ia tata, sehingga lebih cepat dicari',
      'Tulisan "sangat teliti" yang dicetak tebal di sampul',
    ],
    2,
    0,
    'Bukti yang kuat menunjukkan apa yang dikerjakan dan apa hasilnya, bukan mengulang klaimnya.',
  ],
  [
    'Susunan mana yang mengenalkan dirimu dulu, lalu menunjukkan bukti, lalu memberi cara menghubungi?',
    [
      'Karya, kontak, profil, pendidikan dan pengalaman, skill',
      'Kontak, skill, karya, pendidikan dan pengalaman, profil',
      'Pendidikan dan pengalaman, kontak, karya, skill, profil',
      'Profil, pendidikan dan pengalaman, skill, karya, kontak',
    ],
    3,
    1,
    'Pembaca kenalan dulu lewat profil, melihat bukti di bagian karya, lalu tahu cara menghubungimu.',
  ],
  [
    'Mana kalimat profil yang paling kuat untuk pelamar staf administrasi?',
    [
      '"Saya pribadi yang rajin, jujur, pekerja keras, dan siap bekerja di bawah tekanan."',
      '"Lulusan Administrasi yang terbiasa merapikan data dan pernah menata 500 arsip."',
      '"Saya anak pertama dari tiga bersaudara dan suka tantangan baru."',
      '"Saya mencari pekerjaan yang bisa mengembangkan kemampuan diri."',
    ],
    1,
    1,
    'Kalimat itu menyebut siapa dia, bisa apa, dan satu buktinya. Tiga kalimat lain bisa ditulis siapa saja.',
  ],
  [
    'Apa saja tiga saringan untuk memilih karya?',
    [
      'Terbaru, paling panjang, dan paling mahal pembuatannya',
      'Paling banyak disukai di media sosial, paling berwarna, dan paling rumit',
      'Relevan dengan posisi, berkualitas, serta jelas peran dan hasilnya',
      'Dibuat sendirian, bergambar, dan belum pernah dipublikasikan',
    ],
    2,
    2,
    'Karya yang lolos adalah yang nyambung dengan posisi, bikin kamu bangga, dan bisa kamu jelaskan peran serta hasilnya.',
  ],
  [
    'Dimas belum pernah bekerja dan merasa tidak punya karya. Apa langkah yang paling tepat?',
    [
      'Menunggu punya pengalaman kerja, baru membuat portofolio',
      'Memakai karya temannya dulu sebagai contoh sementara',
      'Mengisi halaman karya dengan sertifikat webinar',
      'Mengolah tugas kuliah atau kegiatan organisasi jadi karya',
    ],
    3,
    2,
    'Tugas kuliah dan kegiatan organisasi bisa jadi karya, asal peran dan hasilnya ditulis dengan jelas.',
  ],
  [
    'Apa kegunaan utama template di Canva?',
    [
      'Memberi susunan halaman siap pakai yang isinya bisa diganti',
      'Menyimpan desain di perangkat supaya tetap bisa dibuka tanpa internet',
      'Mengubah foto buram jadi gambar beresolusi tinggi',
      'Mengatur siapa saja yang boleh membuka desainmu',
    ],
    0,
    3,
    'Template memberi susunan yang sudah rapi, jadi kamu bisa fokus mengganti isinya.',
  ],
  [
    'Saat desain diunduh, muncul tanda air di salah satu gambar. Apa yang sebaiknya kamu lakukan?',
    [
      'Memotong bagian gambar yang ada tanda airnya',
      'Mengganti gambar itu dengan elemen yang gratis',
      'Mengunduh ulang desainnya dalam format PNG',
      'Memperbesar gambarnya supaya tanda airnya samar',
    ],
    1,
    3,
    'Tanda air muncul karena elemennya berbayar (Pro). Ganti dengan elemen gratis supaya hasilnya bersih.',
  ],
  [
    'Cara mana yang paling menjaga konsistensi antarhalaman?',
    [
      'Menaruh judul di posisi, huruf, dan warna yang sama',
      'Memberi warna berbeda supaya tiap halaman punya ciri',
      'Memakai jenis huruf baru setiap ganti bagian',
      'Menambah ikon yang berbeda di setiap halaman',
    ],
    0,
    4,
    'Konsistensi berarti gaya yang sama diulang, jadi semua halaman terasa satu kesatuan.',
  ],
  [
    'Teks abu-abu muda di latar putih terlihat elegan, tapi susah dibaca di HP. Perbaikan mana yang paling tepat?',
    [
      'Menebalkan semua teksnya tanpa mengganti warna',
      'Mengecilkan teksnya supaya muat lebih banyak',
      'Menggelapkan warna teks sampai kontrasnya minimal 4,5 : 1',
      'Memberi bayangan di belakang setiap huruf',
    ],
    2,
    4,
    'Masalahnya ada di kontras. Teks biasa butuh kontras minimal 4,5 : 1 dengan latarnya supaya nyaman dibaca.',
  ],
  [
    'Saat membuat portofolio di Canva, apa yang sebaiknya dikerjakan paling awal?',
    [
      'Menghias sampul supaya langsung menarik',
      'Memilih template yang cocok dengan bidang dan tujuanmu',
      'Menyamakan jarak dan warna di semua halaman',
      'Mengunduh desainnya sebagai PDF cadangan',
    ],
    1,
    5,
    'Urutannya: pilih template, isi data, masukkan karya, lalu rapikan. Menghias dan menyamakan gaya dikerjakan belakangan.',
  ],
  [
    'Keterangan karya mana yang paling lengkap?',
    [
      '"Poster seminar, dibuat dengan Canva, ukuran A3."',
      '"Poster ini saya buat dengan sepenuh hati selama dua minggu untuk kampus tercinta."',
      '"Poster terbaik yang pernah dibuat himpunan kami."',
      '"Pendaftar sepi. Aku merancang posternya, lalu pendaftar naik dari 60 jadi 180."',
    ],
    3,
    5,
    'Keterangan yang lengkap menjawab tiga hal: masalahnya apa, peranmu apa, dan hasilnya apa.',
  ],
  [
    'Kenapa PDF cocok untuk lampiran lamaran?',
    [
      'Tampilannya sama di perangkat apa pun dan tautannya tetap bisa diklik',
      'Perekrut bisa langsung memperbaiki isinya kalau ada yang salah',
      'Ukuran filenya selalu lebih kecil daripada gambar',
      'Isinya terkunci, jadi tidak bisa disalin atau diteruskan ke orang lain',
    ],
    0,
    6,
    'PDF menjaga susunan halamanmu tetap sama di laptop maupun HP. Ukurannya tidak selalu kecil, jadi tetap perlu dicek.',
  ],
  [
    'Kamu ingin menampilkan laporan dari tempat magang. Apa yang perlu dilakukan dulu?',
    [
      'Menampilkan semuanya apa adanya supaya terlihat asli',
      'Menghapus namamu sendiri dari laporan itu',
      'Meminta izin dan menyamarkan data yang rahasia',
      'Mengubah formatnya dari PDF jadi PNG',
    ],
    2,
    6,
    'Dokumen kantor dan data orang lain bukan milikmu. Minta izin, lalu samarkan bagian yang rahasia.',
  ],
  [
    'Apa gunanya menilai portofolio dengan rubrik 1 sampai 4?',
    [
      'Supaya terlihat bagian mana yang perlu diperbaiki',
      'Supaya nilainya bisa ditulis di halaman sampul',
      'Supaya tidak perlu lagi meminta pendapat orang lain',
      'Supaya semua bagian mendapat nilai yang sama',
    ],
    0,
    7,
    'Rubrik membuat penilaian lebih jelas, jadi kamu tahu bagian mana yang dikerjakan berikutnya.',
  ],
  [
    'Kamu menemukan empat kekurangan di portofoliomu. Mana yang dibereskan paling dulu?',
    [
      'Warna ikon di halaman skill kurang serasi',
      'Jarak antargambar di halaman karya tidak sama',
      'Kalimat penutupnya terasa agak kaku',
      'Nomor WhatsApp yang kamu tulis salah satu angka',
    ],
    3,
    7,
    'Informasi yang salah paling merugikan. Kalau nomornya keliru, perekrut tidak bisa menghubungimu.',
  ],
];

const RQ = [
  'Menurutmu, portofolio yang kamu punya sekarang sudah menunjukkan kemampuan yang dicari di bidang kerja impianmu? Kenapa?',
  'Apa satu hal yang paling ingin kamu perbaiki dulu dari portofoliomu?',
];
const RC = ['Kelengkapan isi', 'Kerapian desain', 'Kesan pertama'];
/* baris penilaian 1-4 dengan keterangan rubriknya (Refleksi dan latihan Materi 8); fn(j, v, tombol) dipanggil saat dipilih */
const rbD = (j, v) =>
  (v && RUB[j][1][v - 1] ? [v] : [1, 4]).map((n) => `<span><b>${n}</b> ${RUB[j][1][n - 1]}</span>`).join('');
const rbR = (pick, fn) =>
  `<div class="rb">${RUB.map((c, j) => `<span>${c[0]}</span><div class="sc4" role="group" aria-label="${c[0]}">${[1, 2, 3, 4].map((v) => `<button class="${pick[j] == v ? 'on' : ''}" aria-pressed="${pick[j] == v}" title="${RUB[j][1][v - 1]}" onclick="${fn}(${j},${v},this)">${v}</button>`).join('')}</div><p class="rbd">${rbD(j, pick[j])}</p>`).join('')}</div>`;
function rbU(j, v, b) {
  only(b, 'button');
  b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x == b));
  b.parentNode.nextElementSibling.innerHTML = rbD(j, v);
}
/* tujuan belajar seluruh course dan tempat mempelajarinya (jendela Tujuan belajar) */
const GOAL = [
  ['Menjelaskan apa itu portofolio digital, bedanya dengan CV, dan susunannya.', 'Materi 1 dan 2 · Aktivitas 1 dan 2'],
  ['Memilih informasi dan karya yang cocok dengan pekerjaan yang dituju.', 'Materi 3 · Aktivitas 3'],
  ['Membuat portofolio di Canva dari template sampai halaman karya.', 'Materi 4 dan 6 · Aktivitas 7 · Praktik'],
  ['Menerapkan layout, warna, tipografi, dan konsistensi.', 'Materi 5 · Aktivitas 4 dan 5'],
  ['Membagikan portofolio dengan aman, lalu menilai dan memperbaikinya.', 'Materi 7 dan 8 · Aktivitas 6 · Refleksi'],
];
const TEAM = [
  ['Arman Fadhilah', 'Project Manager'],
  ['Bhimo Chrisandy', 'Desainer Instruksional'],
  ['Rafli Putra Ardi', 'Desainer Instruksional'],
];
const REFS = [
  [
    'Ma’soem University (2026). Cara menggunakan Canva untuk membuat desain portofolio yang profesional dan minimalis',
    'https://masoemuniversity.ac.id/artikel/cara-menggunakan-canva-untuk-membuat-desain-portofolio-yang-profesional-dan-minimalis/',
  ],
  [
    'Suryani, S., dkk. (2024). Desain portofolio dan kontek [sic] kreator menggunakan aplikasi Canva bagi siswa SMA Negeri 1 Gowa. <i>Jurnal SOLMA, 13</i>(2), 639–650',
    'https://doi.org/10.22236/solma.v13i2.13250',
  ],
  [
    'S2 Teknologi Pendidikan Unesa (2025). Portofolio digital siswa menggunakan Canva untuk menyusun rekam jejak belajar yang profesional',
    'https://s2tp.fip.unesa.ac.id/post/portofolio-digital-siswa-menggunakan-canva-untuk-menyusun-rekam-jejak-belajar-yang-profesional',
  ],
  [
    'Setiasih, N. W. (2025). Penerapan Canva pada matakuliah Pengembangan Portofolio di ITB STIKOM Bali. <i>Imajinasi, 2</i>(4), 31–39',
    'https://doi.org/10.62383/imajinasi.v2i4.1000',
  ],
];

/* Bidang kerja yang diincar pengguna: S.bid = indeks (null = belum pilih, pakai Umum). Contoh di materi, Aktivitas 3 dan 4,
   simulasi, dan contoh isian tugas ikut menyesuaikan. k = tiga karya yang relevan, cp = [masalah, peran, hasil] karya pertama. */
const BID = [
  {
    n: 'Umum',
    ic: 'grid',
    pos: 'Management Trainee',
    nm: 'Fajar Nugroho',
    kl: 'bisa memimpin tim',
    tg: 'Rencana rapi, tim jalan.',
    pr: 'Management Trainee, fresh graduate. Terbiasa menyusun rencana kerja dan memimpin tim kecil.',
    ed: 'S1 Ilmu Komunikasi, lulus 2026. Magang 3 bulan di bagian operasional, ketua divisi acara himpunan.',
    sk: 'Keahlian utama: perencanaan, presentasi. Aplikasi: Excel, PowerPoint, Canva. Kerja tim: koordinasi, notulen.',
    k: ['Proposal kegiatan kampus', 'Laporan proyek kelompok', 'Presentasi hasil magang'],
    kr: 'Peran: ketua tim penyusun. Alat: Word dan Canva. Hasil: disetujui kampus dan acaranya diikuti 120 orang.',
    cp: ['Himpunan belum punya rencana acara yang jelas', 'Aku memimpin tim penyusun proposal dan membagi tugasnya', 'Proposal disetujui dan acaranya diikuti 120 orang'],
  },
  {
    n: 'Desain',
    ic: 'pal',
    pos: 'Desainer Grafis',
    nm: 'Nadia Putri',
    kl: 'mahir desain',
    tg: 'Visual yang jelas untuk brand kecil.',
    pr: 'Desainer Grafis, fresh graduate. Suka bikin visual yang sederhana dan jelas untuk brand kecil.',
    ed: 'S1 Teknologi Pendidikan, lulus 2026. Magang 3 bulan di agensi kreatif sebagai desainer junior.',
    sk: 'Desain: layout, tipografi. Aplikasi: Canva, Figma. Komunikasi: presentasi, kerja tim.',
    k: ['Poster acara kampus', 'Logo UMKM', 'Feed Instagram organisasi'],
    kr: 'Peran: desainer utama. Alat: Canva. Hasil: dipakai di semua media sosial kampus.',
    cp: ['Pendaftar seminar sepi', 'Aku merancang poster dan feed Instagram-nya', 'Pendaftar naik dari 60 jadi 180'],
  },
  {
    n: 'Administrasi',
    ic: 'doc',
    pos: 'Staf Administrasi',
    nm: 'Dimas Saputra',
    kl: 'teliti',
    tg: 'Dokumen rapi, gampang dicari.',
    pr: 'Staf Administrasi, fresh graduate. Terbiasa merapikan data dan dokumen supaya gampang dicari.',
    ed: 'D3 Administrasi Perkantoran, lulus 2026. Magang 3 bulan di bagian arsip kantor kecamatan.',
    sk: 'Keahlian utama: pengarsipan, surat-menyurat. Aplikasi: Excel, Word, Google Workspace. Kerja tim: koordinasi, notulen.',
    k: ['Rekap anggaran kegiatan', 'Arsip surat saat magang', 'Formulir pendaftaran online'],
    kr: 'Peran: bendahara kegiatan. Alat: Excel. Hasil: laporan keuangan selesai dua hari lebih cepat.',
    cp: ['Catatan keuangan kegiatan tercecer di banyak file', 'Aku menggabungkannya jadi satu rekap di Excel', 'Laporan selesai dua hari lebih cepat'],
  },
  {
    n: 'Pemasaran',
    ic: 'send',
    pos: 'Staf Media Sosial',
    nm: 'Sari Lestari',
    kl: 'paham media sosial',
    tg: 'Cerita produk yang bikin berhenti menggulir.',
    pr: 'Staf Media Sosial, fresh graduate. Suka mengubah produk kecil jadi cerita yang menarik.',
    ed: 'S1 Manajemen, lulus 2026. Magang 3 bulan mengelola akun media sosial sebuah UMKM.',
    sk: 'Keahlian utama: menulis caption, riset tren. Aplikasi: Canva, CapCut, Google Sheets. Komunikasi: membalas pelanggan.',
    k: ['Kalender konten UMKM', 'Laporan hasil kampanye', 'Caption promo produk'],
    kr: 'Peran: perencana konten. Alat: Google Sheets dan Canva. Hasil: unggahan rutin tiga kali seminggu selama dua bulan.',
    cp: ['Akun UMKM jarang mengunggah konten', 'Aku menyusun kalender konten untuk dua bulan', 'Unggahannya jadi rutin tiga kali seminggu'],
  },
  {
    n: 'Pendidikan',
    ic: 'book',
    pos: 'Pengembang Media Pembelajaran',
    nm: 'Bagus Wicaksono',
    kl: 'kreatif bikin media ajar',
    tg: 'Materi sulit jadi mudah diikuti.',
    pr: 'Pengembang Media Pembelajaran, fresh graduate. Suka mengubah materi sulit jadi mudah diikuti.',
    ed: 'S1 Teknologi Pendidikan, lulus 2026. Praktik mengajar 4 bulan di SMP.',
    sk: 'Keahlian utama: menyusun modul, evaluasi belajar. Aplikasi: Canva, Google Classroom. Komunikasi: mengajar, presentasi.',
    k: ['Modul ajar interaktif', 'Video belajar 5 menit', 'Rangkuman hasil evaluasi kelas'],
    kr: 'Peran: perancang isi dan tampilan. Alat: Canva. Hasil: dipakai di dua kelas, nilai rata-rata naik dari 68 jadi 81.',
    cp: ['Siswa cepat bosan membaca buku teks', 'Aku merancang modul ajar interaktif di Canva', 'Nilai rata-rata kelas naik dari 68 jadi 81'],
  },
  {
    n: 'IT dan data',
    ic: 'lap',
    pos: 'Data Analyst Junior',
    nm: 'Maya Anggraini',
    kl: 'bisa mengolah data',
    tg: 'Data jadi keputusan yang jelas.',
    pr: 'Data Analyst Junior, fresh graduate. Terbiasa mengubah data mentah jadi gambaran yang gampang dibaca.',
    ed: 'S1 Sistem Informasi, lulus 2026. Magang 3 bulan sebagai staf data.',
    sk: 'Keahlian utama: olah data, visualisasi. Aplikasi: Excel, SQL, Looker Studio. Komunikasi: presentasi temuan.',
    k: ['Dashboard penjualan toko', 'Website organisasi kampus', 'Analisis hasil survei'],
    kr: 'Peran: pengolah data. Alat: Excel dan Looker Studio. Hasil: stok yang hampir habis kelihatan setiap hari.',
    cp: ['Pemilik toko telat tahu kalau stok habis', 'Aku membuat dashboard penjualan dan stok', 'Stok yang hampir habis sekarang kelihatan setiap hari'],
  },
];
const bidD = () => BID[S.bid] || BID[0];
const up1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// huruf pertama jadi kecil, kecuali singkatan (UMKM, S1)
const lc1 = (t) => (/^\p{Lu}\p{Ll}/u.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const krg = () => bidD().k.map((x, j) => (j ? lc1(x) : x));
function bidSet(j) {
  const old = bidD().pos;
  S.bid = j;
  if (S.sim && S.sim.pos == old) S.sim.pos = bidD().pos;
  delete R.a3;
  save();
}
function bidGo(j) {
  bidSet(j);
  closeSh();
  toast(`Contohnya sekarang buat bidang ${bidD().n}.`, 'chk');
  if (['materi', 'a3', 'a4', 'praktik'].includes(cur.r)) go(cur.r, cur.i);
}
const bidL = () =>
  `<p class="bidl">${I('target')}<span>Contoh untuk bidang <b>${bidD().n}</b></span><button type="button" class="link" onclick="sheet('bid')">Ganti</button></p>`;
const bidSheet = () =>
  `<p class="small">Contoh di materi, aktivitas, dan simulasi menyesuaikan bidang yang kamu pilih. Progresmu tetap aman.</p><div class="prel bidg">${BID.map((b, j) => `<button aria-pressed="${bidD() == b}" onclick="bidGo(${j})"><span>${I(b.ic)}</span><b>${b.n}</b><small>${j ? b.pos : 'Belum tahu mau ke bidang apa? Pilih ini.'}</small></button>`).join('')}</div>`;

/* ===== Tugas portofolio tiap materi (opsional) =====
   Isinya tersimpan di S.km, dikumpulkan di jendela "Bahan portofoliomu" (sheet bahan, tombolnya ada di Praktik dan menu),
   dan dipakai template Studio kalau data Studio masih kosong (cvData). S.km.k = tiga karya {t, s:[3 saringan], m, p, h}. */
const KMT = [
  ['Ubah satu klaim jadi bukti', 'Pilih satu kemampuan yang mau kamu tunjukkan, lalu tulis buktinya.'],
  ['Tulis profil dan skill-mu', 'Isi potongannya, kalimat profilnya tersusun sendiri.'],
  ['Pilih tiga karyamu', 'Tulis judulnya, lalu tandai saringan yang sudah lolos.'],
  ['Siapkan Canva-mu', 'Kerjakan di Canva, lalu centang yang sudah.'],
  ['Cek warnamu kebaca atau tidak', 'Pilih warna teks dan warna latar yang mau kamu pakai.'],
  ['Tulis keterangan karyamu', 'Isi masalah, peran, dan hasilnya untuk tiap karya.'],
  ['Siapkan nama file dan email', 'Tinggal salin waktu kamu mau melamar.'],
  ['Minta pendapat dua orang', 'Tulis siapa dan kapan, lalu kirim pesannya.'],
];
const KMCK = {
  cv: ['Sudah masuk ke akun Canva', 'Sudah membuat desain Presentasi (16:9)', 'Sudah memberi nama desainnya', 'Sudah menyimpan satu template yang cocok'],
  pv: ['Data orang lain sudah disamarkan', 'Dokumen dari tempat magang sudah dapat izin', 'Tautannya sudah dicoba di jendela penyamaran'],
};
const kmG = (k) => (S.km && typeof S.km[k] == 'string' ? S.km[k] : '');
const kmTr = (k) => kmG(k).trim().replace(/[.\s]+$/, '');
const kmC = (k, j) => !!(S.km && S.km[k] && typeof S.km[k] == 'object' && S.km[k][j]);
const kmK = (j) => {
  const a = S.km && Array.isArray(S.km.k) ? S.km.k[j] : null,
    o = a && typeof a == 'object' ? a : {},
    t = (x) => (typeof x == 'string' ? x : '');
  return { t: t(o.t), s: [0, 1, 2].map((x) => (Array.isArray(o.s) && o.s[x] ? 1 : 0)), m: t(o.m), p: t(o.p), h: t(o.h) };
};
const kmO = () => (S.km && typeof S.km == 'object' ? S.km : (S.km = {}));
function kmSet(k, v) {
  kmO()[k] = v;
  save();
  kmU();
}
function kmSetC(k, j, v) {
  const o = kmO();
  if (!o[k] || typeof o[k] != 'object') o[k] = {};
  o[k][j] = v ? 1 : 0;
  save();
  kmU();
}
function kmSetK(j, f, v) {
  const o = kmO();
  o.k = [0, 1, 2].map(kmK);
  if (f == 's') o.k[j].s[v] = o.k[j].s[v] ? 0 : 1;
  else o.k[j][f] = v;
  save();
  kmU();
}
// hasil rangkaian: profil, skill, keterangan karya, nama file, email, pesan
const kmDot = (t) => (/[.!?]$/.test(t) ? t : t + '.');
const kmL = () => (/^https?:\/\//.test(S.link || '') ? S.link : '');
function kmBio() {
  const pos = kmTr('pos'),
    si = kmTr('si'),
    bi = kmTr('bi'),
    ha = kmTr('ha');
  return [
    si ? `Lulusan ${si}${pos ? ' yang ingin bekerja sebagai ' + pos : ''}.` : pos ? up1(pos) + ', fresh graduate.' : '',
    bi ? `Terbiasa ${lc1(bi)}.` : '',
    ha ? `Pernah ${lc1(ha)}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
}
const kmSk = () =>
  kmG('sk')
    .split(/[,;\n]/)
    .map((x) => x.trim())
    .filter(Boolean);
const kmCap = (j) => {
  const o = kmK(j);
  return [o.m, o.p, o.h]
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => kmDot(up1(x)))
    .join(' ');
};
const kmNl = () => kmTr('nl') || (S.name || '').trim();
const kmCamel = (t) =>
  t
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(up1)
    .join('');
const kmFile = () => `${kmCamel(kmNl()) || 'NamaLengkap'}_Portofolio_${kmCamel(kmTr('pos')) || 'Posisi'}.pdf`;
function kmMail() {
  const nl = kmNl() || 'Nama Lengkap',
    pos = kmTr('pos') || bidD().pos,
    si = kmTr('si'),
    bi = kmTr('bi'),
    ha = kmTr('ha');
  return `Subjek: Lamaran ${pos} - ${nl}\n\nYth. Tim Rekrutmen,\n\nPerkenalkan, saya ${nl}${si ? ', lulusan ' + si : ''}. Saya ingin melamar sebagai ${pos}.${bi ? ` Saya terbiasa ${lc1(bi)}.` : ''}${ha ? ` Saya pernah ${lc1(ha)}.` : ''}\n\nPortofolio saya lampirkan dalam bentuk PDF.${kmL() ? ` Versi online: ${kmL()}` : ''}\n\nTerima kasih atas waktunya.\n\nSalam,\n${nl}`;
}
const kmMsg = () =>
  `Halo, boleh minta waktu 2 menit? Tolong lihat portofolioku ya${kmL() ? ': ' + kmL() : '.'}\n1. Setelah 10 detik, menurutmu aku melamar jadi apa?\n2. Karya mana yang paling kamu ingat?\n3. Bagian mana yang bikin bingung?\n${kmTr('tg') ? `Kalau bisa sebelum ${kmTr('tg')}. ` : ''}Makasih banyak!`;
const KMX = { pos: () => kmTr('pos'), bio: kmBio, sk: () => kmSk().join(', '), k0: () => kmCap(0), k1: () => kmCap(1), k2: () => kmCap(2), file: kmFile, mail: kmMail, msg: kmMsg };
// salin teks; browser tanpa Clipboard API memakai cara lama
function cpT(t) {
  const ok = () => toast('Disalin. Tinggal tempel.', 'chk'),
    old = () => {
      const a = document.createElement('textarea');
      a.value = t;
      a.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
      (document.getElementById('sh').classList.contains('on') ? document.getElementById('sh') : document.body).appendChild(a);
      a.select();
      let y = false;
      try {
        y = document.execCommand('copy');
      } catch (e) {}
      a.remove();
      y ? ok() : toast('Browser ini nggak bisa nyalin otomatis. Salin manual aja ya.', 'x');
    };
  try {
    navigator.clipboard.writeText(t).then(ok, old);
  } catch (e) {
    old();
  }
}
const kmBox = (lab, t, key, ic = 'doc') =>
  `<div class="s-box tugb"><h4>${I(ic)}<span>${lab}</span><button type="button" class="link" onclick="cpT(KMX.${key}())">${I('copy')} Salin</button></h4><p>${esc(t)}</p></div>`;
const kmEm = (t) => `<p class="small tuge">${t}</p>`;
const kmTip = (t, ok) => `<div class="fb ${ok ? 'ok' : 'n'}">${I(ok ? 'chk' : 'bulb')}<span>${t}</span></div>`;
// rasio kontras WCAG 2.1 antara dua warna #rrggbb
const kmHex = (k, d) => (/^#[0-9a-f]{6}$/i.test(kmG(k)) ? kmG(k) : d);
function kmRat(a, b) {
  const l = (h) => {
    const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const x = l(a),
    y = l(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
const KMO = [
  () => {
    const a = kmTr('kl'),
      b = kmTr('bk');
    if (!a || !b) return kmEm('Isi dua-duanya, nanti kelihatan bedanya di sini.');
    const tip =
      b.length < 25
        ? 'Tambahkan sedikit detail: kapan, berapa banyak, atau hasilnya apa.'
        : /\d/.test(b)
          ? 'Ada angkanya, jadi gampang dibayangkan.'
          : 'Sudah jelas. Lebih kuat lagi kalau ada angka, waktu, atau tanggapan orang.';
    return pbH({ x: ['Di CV', `"${esc(kmDot(up1(a)))}"`], y: ['Di portofolio', `"${esc(kmDot(up1(b)))}"`], s: 1 }) + kmTip(tip, b.length >= 25);
  },
  () => {
    const t = kmBio(),
      n = kmSk().length;
    return (
      (t ? kmBox('Kalimat profilmu', t, 'bio', 'home') : kmEm('Kalimat profilmu muncul di sini.')) +
      (n ? kmTip(n < 5 ? `Baru ${n} skill. Tambah ${5 - n} lagi kalau ada.` : n > 8 ? `${n} skill kebanyakan. Pilih 8 yang paling nyambung.` : `${n} skill, pas.`, n >= 5 && n <= 8) : '')
    );
  },
  () => {
    const a = [0, 1, 2].map(kmK).filter((o) => o.t.trim());
    if (!a.length) return kmEm('Belum ada karya. Tugas kuliah, organisasi, dan magang juga boleh.');
    const x = a.find((o) => !o.s.every(Boolean));
    if (x) return kmTip(`"${esc(x.t.trim())}" belum lolos saringan ${['relevan', 'berkualitas', 'terbukti'].filter((_, j) => !x.s[j]).join(' dan ')}. Perbaiki, atau ganti dengan karya lain.`);
    return kmTip(a.length == 3 ? 'Tiga karya siap. Keterangannya kamu tulis di Materi 6.' : `${a.length} karya siap. Tambah ${3 - a.length} lagi kalau ada.`, a.length == 3);
  },
  () => {
    const n = KMCK.cv.filter((_, j) => kmC('cv', j)).length;
    return kmTip(n == 4 ? 'Canva-mu siap dipakai di Praktik.' : `${n} dari 4 siap.`, n == 4);
  },
  () => {
    const a = kmHex('c1', '#0f2b66'),
      b = kmHex('c2', '#ffffff'),
      r = kmRat(a, b),
      t = `Kontras ${(Math.floor(r * 10) / 10).toFixed(1).replace('.', ',')} : 1.`;
    return `<div class="tugpv" style="background:${b};color:${a}"><b>${esc(kmNl() || 'Nama Kamu')}</b><span>${esc(kmTr('pos') || bidD().pos)}, fresh graduate</span></div>${kmTip(r >= 4.5 ? `${t} Lolos, teksnya nyaman dibaca.` : r >= 3 ? `${t} Cukup buat judul besar, belum buat teks isi (minimal 4,5 : 1).` : `${t} Belum kebaca. Gelapkan teksnya atau terangkan latarnya.`, r >= 4.5)}`;
  },
  () => {
    const j = R.kmj || 0,
      o = kmK(j),
      t = kmCap(j),
      no = [
        ['m', 'masalahnya'],
        ['p', 'peranmu'],
        ['h', 'hasilnya'],
      ]
        .filter((x) => !o[x[0]].trim())
        .map((x) => x[1]);
    if (!t) return kmEm('Keterangan karyamu tersusun di sini.');
    return kmBox(o.t.trim() ? esc(o.t.trim()) : 'Karya ' + (j + 1), t, 'k' + j, 'star') + (no.length ? kmTip(`Tinggal tulis ${no.join(' dan ')}.`) : kmTip(t.length > 230 ? 'Agak panjang. Coba ringkas jadi 2 sampai 3 baris.' : 'Lengkap: ada masalah, peran, dan hasilnya.', t.length <= 230));
  },
  () => kmBox('Nama file', kmFile(), 'file', 'dl') + kmBox('Email lamaran', kmMail(), 'mail', 'mail'),
  () => kmBox('Pesan buat ' + (esc([kmTr('t1'), kmTr('t2')].filter(Boolean).join(' dan ')) || 'mereka'), kmMsg(), 'msg', 'chat'),
];
const kmI = (k, lab, ph, mx, ta) =>
  `<label class="tugl"><span>${lab}</span>${ta ? `<textarea class="inp" rows="${ta}" maxlength="${mx}" placeholder="${esc(ph)}" oninput="kmSet('${k}',this.value)">${esc(kmG(k))}</textarea>` : `<input class="inp" maxlength="${mx}" value="${esc(kmG(k))}" placeholder="${esc(ph)}" oninput="kmSet('${k}',this.value)">`}</label>`;
const kmCk = (k) =>
  KMCK[k].map((x, j) => `<label class="pchki"><input type="checkbox" ${kmC(k, j) ? 'checked' : ''} onchange="kmSetC('${k}',${j},this.checked)"><span>${x}</span></label>`).join('');
function kmF(i) {
  const b = bidD(),
    j = R.kmj || 0,
    o = kmK(j);
  if (i == 0) return kmI('kl', 'Kemampuanmu', 'Misalnya: ' + b.kl, 60) + kmI('bk', 'Buktinya: apa yang kamu kerjakan dan hasilnya', `Misalnya: ${b.cp[1]}. ${b.cp[2]}.`, 220, 4);
  if (i == 1)
    return `<div class="tug2">${kmI('pos', 'Posisi yang kamu incar', 'Misalnya: ' + b.pos, 40)}${kmI('si', 'Lulusan apa', 'Misalnya: ' + b.ed.split(',')[0], 60)}</div>${kmI('bi', 'Dua kemampuan utamamu', 'Misalnya: menyusun jadwal dan merapikan data', 90)}${kmI('ha', 'Satu hasil yang pernah kamu capai', 'Misalnya: menata 500 arsip surat saat magang', 110)}${kmI('sk', 'Skill, pisahkan dengan koma', 'Misalnya: Excel, Canva, notulen, presentasi, kerja tim', 160, 2)}`;
  if (i == 2)
    return [0, 1, 2]
      .map((n) => {
        const x = kmK(n);
        return `<div class="tugw"><label class="tugl"><span>Karya ${n + 1}</span><input class="inp" maxlength="40" value="${esc(x.t)}" placeholder="${esc('Misalnya: ' + b.k[n])}" oninput="kmSetK(${n},'t',this.value)"></label><div class="chips" role="group" aria-label="Saringan karya ${n + 1}">${['Relevan', 'Berkualitas', 'Terbukti'].map((c, q) => `<button type="button" class="chip ${x.s[q] ? 'on' : ''}" aria-pressed="${!!x.s[q]}" onclick="kmSetK(${n},'s',${q});this.classList.toggle('on');this.setAttribute('aria-pressed',this.classList.contains('on'))">${c}</button>`).join('')}</div></div>`;
      })
      .join('');
  if (i == 3)
    return `<div class="pchk">${kmCk('cv')}</div><div class="row" style="margin-top:10px"><a class="btn sm" href="https://www.canva.com" target="_blank" rel="noopener">${I('ext')} Buka Canva</a><button type="button" class="btn sm g" onclick="sheet('tpl')">${I('grid')} Gaya template</button></div>`;
  if (i == 4) {
    const col = (k, d, lab) =>
      `<label class="tugcl"><span class="cedcol" style="--c:${kmHex(k, d)}"><input type="color" value="${kmHex(k, d)}" oninput="kmSet('${k}',this.value);this.parentNode.style.setProperty('--c',this.value)" aria-label="${lab}"></span>${lab}</label>`;
    return `<div class="row tugcs">${col('c1', '#0f2b66', 'Warna teks')}${col('c2', '#ffffff', 'Warna latar')}</div><div class="chips">${[
      ['Biru tua di putih', '#0f2b66', '#ffffff'],
      ['Abu muda di putih', '#9ca3af', '#ffffff'],
      ['Putih di hijau tua', '#ffffff', '#14532d'],
    ]
      .map((x) => `<button type="button" class="chip" onclick="kmO().c1='${x[1]}';kmO().c2='${x[2]}';save();kmRe(4)">${x[0]}</button>`)
      .join('')}</div>`;
  }
  if (i == 5) {
    const f = (k, lab, ph) => `<label class="tugl"><span>${lab}</span><textarea class="inp" rows="2" maxlength="100" placeholder="${esc('Misalnya: ' + ph)}" oninput="kmSetK(${j},'${k}',this.value)">${esc(o[k])}</textarea></label>`;
    return `<div class="chips" role="group" aria-label="Pilih karya">${[0, 1, 2].map((n) => `<button type="button" class="chip ${n == j ? 'on' : ''}" aria-pressed="${n == j}" onclick="R.kmj=${n};kmRe(5)">${esc(kmK(n).t.trim() || 'Karya ' + (n + 1))}</button>`).join('')}</div>${f('m', 'Masalahnya', b.cp[0])}${f('p', 'Peranmu', b.cp[1])}${f('h', 'Hasilnya', b.cp[2])}`;
  }
  if (i == 6)
    return `<div class="tug2">${kmI('nl', 'Nama lengkap', S.name || 'Nama Lengkap', 40)}${kmI('pos', 'Posisi yang kamu incar', 'Misalnya: ' + b.pos, 40)}</div><div class="pchk"><p class="pchkh">Cek privasi dulu</p>${kmCk('pv')}</div>`;
  return `<div class="tug2">${kmI('t1', 'Orang pertama', 'Misalnya: kakak tingkat yang sudah kerja', 40)}${kmI('t2', 'Orang kedua', 'Misalnya: teman satu jurusan', 40)}</div>${kmI('tg', 'Batas waktunya', 'Misalnya: Jumat ini', 30)}`;
}
const kmH = (i) => `<div class="tug" data-i="${i}"><b class="tugt">${KMT[i][0]}</b><p class="small tugd">${KMT[i][1]} Boleh diisi nanti, tersimpan otomatis.</p>${kmF(i)}<div class="tugo">${KMO[i]()}</div></div>`;
// perbarui hasil tanpa menggambar ulang isian (kursor ketikan tidak hilang)
function kmU() {
  document.querySelectorAll('.tug').forEach((w) => {
    const o = w.querySelector('.tugo'),
      h = KMO[+w.dataset.i]();
    if (o && o.__h !== h) o.innerHTML = o.__h = h;
  });
}
function kmRe(i) {
  document.querySelectorAll(`.tug[data-i="${i}"]`).forEach((w) => (w.outerHTML = kmH(i)));
}
// buka tugas di materi tertentu (dari jendela Bahan portofoliomu)
function kmGo(i) {
  if ((S.mode || 'story') != 'list' || lock('materi', i)) return mGoSlide(i, slTg(i));
  closeSh();
  go('materi', i);
  setTimeout(() => {
    const w = document.querySelector('#pb .tug'),
      a = w && w.closest('.acc');
    if (a && !a.classList.contains('open')) acc(a.querySelector('.ah'));
  }, 400);
}
function bahanSheet() {
  const no = (lab, i) => `<button class="mi" onclick="kmGo(${i})"><span class="ic">${I('bk')}</span><b>${lab}</b><small>Isi di Materi ${i + 1}</small></button>`,
    ya = (lab, key, i, ic) => {
      const t = KMX[key]();
      return t ? kmBox(lab, t, key, ic) : no(lab, i);
    };
  return `<p class="small">Semua yang kamu tulis di tugas materi terkumpul di sini. Salin, lalu tempel ke Canva.</p><div class="bhn">${ya('Posisi', 'pos', 1, 'target')}${ya('Profil', 'bio', 1, 'home')}${ya('Skill', 'sk', 1, 'spark')}${[0, 1, 2]
    .map((j) => {
      const o = kmK(j),
        lab = o.t.trim() ? esc(o.t.trim()) : 'Karya ' + (j + 1);
      return kmCap(j) ? kmBox(lab, kmCap(j), 'k' + j, 'star') : no(lab, o.t.trim() ? 5 : 2);
    })
    .join('')}${kmBox('Nama file', kmFile(), 'file', 'dl')}${kmBox('Email lamaran', kmMail(), 'mail', 'mail')}</div>
<p class="small" style="margin:14px 0 6px;font-weight:600">Tautan portofoliomu (opsional)</p><input class="inp" placeholder="https://www.canva.com/design/..." value="${esc(S.link)}" oninput="S.link=this.value.trim();save()" aria-label="Tautan portofolio">
${pcH('')}<div class="row" style="margin-top:14px"><button class="btn g sm" onclick="go('studio')">${I('spark')} Buka Studio</button><button class="btn g sm" onclick="sheet('book')">${I('doc')} Contoh jadi</button></div>`;
}
// checklist pribadi sebelum dikirim (S.pc), dipakai di Praktik dan jendela Bahan portofoliomu
const pcH = (cl) =>
  `<div class="pchk ${cl}"><p class="pchkh">Cek dulu sebelum dikirim</p>${PCHK.map((x, j) => `<label class="pchki"><input type="checkbox" ${S.pc && S.pc[j] ? 'checked' : ''} onchange="S.pc=S.pc||{};S.pc[${j}]=this.checked;save()"><span>${x}</span></label>`).join('')}</div>`;

/* susunan slide mode Cerita: gambaran, tujuan, isi (p), landasan, coba sendiri, hindari & tips, evaluasi formatif, tugas, ingat */
const slN = (i) => M[i].p.length + 8;
const slTg = (i) => M[i].p.length + 6; // indeks slide tugas

/* daftar video materi diambil langsung dari data materi, jadi selalu sama dengan yang dipakai */
const VIDS = () => M.filter((m) => m.v).map((m, i) => [m.v[0], m.v[1], M.indexOf(m) + 1]);
function srcSheet() {
  const li = (t, u, s) =>
    `<a class="srci" href="${u}" target="_blank" rel="noopener"><span>${t}</span>${s ? `<small>${s}</small>` : ''}</a>`;
  return `<p class="small" style="margin-bottom:12px">Materi di course ini disusun dari rujukan berikut. Artikel kebuka di tab baru, videonya langsung diputar di sini.</p>
<p class="srch">Artikel dan jurnal</p>${REFS.map((r) => li(r[0], r[1], r[1].split('/')[2])).join('')}
<p class="srch">Video materi</p>${VIDS()
    .map(
      (v) =>
        `<button class="srci" onclick="vPick('${v[0]}','${esc(v[1]).replace(/'/g, '&#39;')}')"><span>${I('play')} ${esc(v[1])}</span><small>Dipakai di Materi ${v[2]}</small></button>`,
    )
    .join('')}
<p class="srch">Landasan teori</p>${REFT.map((r) => (r[1] ? li(r[0], r[1], r[1].split('/')[2]) : `<div class="srci"><span>${r[0]}</span></div>`)).join('')}
<p class="srch">Model pengembangan</p><div class="srci"><span>Hannafin, M. J., &amp; Peck, K. L. (1988). <i>The Design, Development, and Evaluation of Instructional Software</i>. New York: Macmillan.</span></div>`;
}
/* ---------- data ---------- */
/* ---------- data per akun ---------- */
const KEY = 'pdc_v10';
const ls = {
  g: (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  },
  s: (k, v) => {
    try {
      localStorage.setItem(k, v);
      return true;
    } catch (e) {
      return false;
    }
  },
  r: (k) => {
    try {
      localStorage.removeItem(k);
    } catch (e) {}
  },
};
const def = () => ({
  pre: { done: 0, sc: null, skip: 0 },
  tour: {},
  cname: '',
  cpos: '',
  mode: 'story',
  sr: {},
  mk: null,
  iv: 0,
  prev: 0,
  sv: null,
  name: '',
  started: 0,
  md: {},
  a: {},
  pr: {},
  ev: { best: null, tries: 0 },
  rf: { t0: '', t1: '', r: {}, done: 0 },
  link: '',
  acc: null,
  cq: {},
  fq: {},
  bd: {},
  sim: null,
  simOk: 0,
  tg: null,
  pc: {},
  bid: null,
  km: {},
});
let UID = null,
  S = def();
function loadUser(uid) {
  UID = uid;
  S = def();
  try {
    const o = JSON.parse(ls.g(KEY + ':' + uid) || 'null');
    if (o && typeof o == 'object') {
      S = Object.assign(def(), o);
      S.rf = Object.assign(def().rf, o.rf || {});
      S.ev = Object.assign(def().ev, o.ev || {});
      S.pre = Object.assign(def().pre, o.pre || {});
      S.tour = o.tour || {};
      stFix();
    }
  } catch (e) {}
}
// data tersimpan yang rusak sebagian (diubah manual, cadangan lama, atau versi lain) tidak boleh membuat layar gagal:
// setiap isian yang jenisnya tidak cocok dengan bawaan diganti nilai bawaan
function stFix() {
  const D = def(),
    obj = (v) => v && typeof v == 'object' && !Array.isArray(v);
  for (const k in D) {
    const d = D[k],
      v = S[k];
    if (obj(d)) {
      if (!obj(v)) S[k] = d;
      else for (const j in d) if (d[j] !== null && v[j] != null && typeof v[j] != typeof d[j] && !(obj(d[j]) && obj(v[j]))) v[j] = d[j];
      for (const j in d) if (obj(d[j]) && !obj(S[k][j])) S[k][j] = d[j];
    } else if (d !== null && typeof v != typeof d && !(typeof d == 'number' && typeof v == 'boolean')) S[k] = d;
  }
  ['tg', 'mk', 'acc', 'sim', 'sv'].forEach((k) => S[k] != null && typeof S[k] != 'object' && typeof S[k] != 'string' && typeof S[k] != 'number' && (S[k] = null));
  if (S.tg != null && !obj(S.tg)) S.tg = null;
  ['set', 'st'].forEach((k) => k in S && !obj(S[k]) && delete S[k]);
  if ('cv' in S && S.cv !== null && !(obj(S.cv) && Array.isArray(S.cv.pg) && S.cv.pg.length && S.cv.pg.every((p) => obj(p) && Array.isArray(p.el)))) S.cv = null;
  if (S.cv) {
    S.cv.pg.forEach((p) => (p.el = p.el.filter((e) => obj(e) && ['tx', 'sh', 'img', 'ln'].includes(e.t))));
    if (!Array.isArray(S.cv.up)) S.cv.up = [];
  }
}
const save = () => {
  if (!UID) return;
  try {
    badgeChk();
  } catch (e) {}
  if (!ls.s(KEY + ':' + UID, JSON.stringify(S)) && !save.warned) {
    // penyimpanan browser penuh atau diblokir (misalnya mode penyamaran tertentu)
    save.warned = 1;
    setTimeout(() => {
      try {
        toast('Progres nggak bisa disimpan di browser ini. Coba hapus beberapa foto di Studio, atau cadangkan progres di Pengaturan.', 'warn');
      } catch (e) {}
    }, 300);
  }
  try {
    pushLater();
  } catch (e) {}
};
const ROLE = { owner: false, edit: false, ready: false };
if (ls.g(KEY) && !ls.g(KEY + ':guest')) {
  ls.s(KEY + ':guest', ls.g(KEY));
  ls.r(KEY);
}
loadUser('guest');
const R = {};
let cur = { r: '', i: 0 };

const mN = () => [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => S.md[i]).length;
const aN = () => AK.filter((a) => S.a[a.k]).length;
const prN = () => PR.filter((_, i) => S.pr[i]).length;
// pre-test dianggap beres untuk data lama yang materinya sudah jalan duluan
const preOk = () => !!(S.pre.done || S.pre.skip || mN() > 0);
const LKH = 19; // langkah belajar: pre-test, 8 materi, 7 aktivitas, praktik, post-test, refleksi
const lkN = () => (preOk() ? 1 : 0) + mN() + aN() + (prN() == 4 ? 1 : 0) + (S.ev.tries ? 1 : 0) + (S.rf.done ? 1 : 0);
const pct = () => Math.round((lkN() / LKH) * 100);
function lock(r, i) {
  if (S.prev && ROLE.edit) return '';
  if (r == 'materi' && !preOk()) return `Kerjakan pre-test dulu ya, ${QZ.length} soal singkat.`;
  if (r == 'materi' && i > 0 && !S.md[i - 1]) return `Selesaikan Materi ${i} dulu ya, biar urut.`;
  if (r == 'konsep' && mN() < 8) return 'Peta konsep terbuka setelah 8 materi selesai.';
  if (r == 'akt' || /^a\d$/.test(r))
    return mN() < 8 ? `Aktivitas terbuka setelah semua materi selesai. Tinggal ${8 - mN()} materi lagi.` : '';
  if (r == 'praktik')
    return mN() < 8
      ? 'Selesaikan materi dan aktivitas dulu ya.'
      : aN() < 7
        ? `Praktik terbuka setelah semua aktivitas selesai. Tinggal ${7 - aN()} lagi.`
        : '';
  if (r == 'evaluasi') return lock('praktik') || (prN() < 4 ? 'Post-test terbuka setelah praktik selesai.' : '');
  if (r == 'refleksi') return lock('evaluasi') || (!S.ev.tries ? 'Kerjakan post-test dulu, baru refleksi.' : '');
  return '';
}
function nxt() {
  if (!preOk()) return { r: 'pre', i: 0, l: `Pre-test: ${QZ.length} soal singkat`, ic: 'bulb' };
  for (let i = 0; i < 8; i++) if (!S.md[i]) return { r: 'materi', i, l: `Materi ${i + 1}: ${M[i].t}`, ic: 'book' };
  for (let j = 0; j < 7; j++)
    if (!S.a[AK[j].k]) return { r: AK[j].k, i: 0, l: `Aktivitas ${j + 1}: ${AK[j].t}`, ic: 'task' };
  if (prN() < 4) return { r: 'praktik', i: 0, l: 'Praktik bikin portofolio di Canva', ic: 'lap' };
  if (!S.ev.tries) return { r: 'evaluasi', i: 0, l: `Post-test: ${QZ.length} soal singkat`, ic: 'flag' };
  if (!S.rf.done) return { r: 'refleksi', i: 0, l: 'Refleksi diri', ic: 'ref' };
  return { r: 'rapor', i: 0, l: 'Lihat rapor belajarmu', ic: 'star' };
}
const firstM = () => {
  for (let i = 0; i < 8; i++) if (!S.md[i]) return i;
  return 0;
};

/* ---------- suara ---------- */
let AC;
function sfx(t) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state == 'suspended') AC.resume();
    const n = AC.currentTime,
      f = { tap: [620, 0.05, 0.03], ok: [660, 0.12, 0.05], no: [210, 0.14, 0.05], up: [520, 0.09, 0.04] }[t] || [
        600, 0.05, 0.03,
      ];
    const play = (fr, dl, d) => {
      const o = AC.createOscillator(),
        g = AC.createGain();
      o.type = t == 'no' ? 'triangle' : 'sine';
      o.frequency.setValueAtTime(fr, n + dl);
      g.gain.setValueAtTime(0, n + dl);
      g.gain.linearRampToValueAtTime(f[2], n + dl + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, n + dl + d);
      o.connect(g).connect(sfxOut());
      o.start(n + dl);
      o.stop(n + dl + d + 0.02);
    };
    play(f[0], 0, f[1]);
    if (t == 'ok') play(880, 0.09, 0.16);
    if (t == 'up') play(780, 0.07, 0.1);
  } catch (e) {}
}
document.addEventListener(
  'pointerdown',
  (e) => {
    if (e.target.closest('button,a')) sfx('tap');
  },
  { passive: true },
);

/* ---------- utilitas ---------- */
function toast(m, ic = 'info') {
  const t = document.getElementById('toast');
  t.innerHTML = I(ic) + '<span>' + m + '</span>';
  t.classList.add('on');
  popY();
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('on'), 2800);
}
// pesan singkat dan lencana ditaruh di atas baris tombol kartu, supaya tombol Lanjut tidak ketutup.
// Kalau dua-duanya muncul di HP, lencana naik ke atas pesan (--toh = tinggi pesan).
function popY() {
  const t = document.getElementById('toast'),
    b = document.getElementById('bdp'),
    f = document.getElementById('sh').classList.contains('on') ? null : document.querySelector('#view .pf'),
    y = f ? innerHeight - f.getBoundingClientRect().top + 10 : 0,
    v = (y > 20 && y < innerHeight * 0.45 ? Math.round(y) : 20) + 'px';
  t.style.setProperty('--popy', v);
  b.style.setProperty('--popy', v);
  b.style.setProperty('--toh', (t.classList.contains('on') ? t.offsetHeight + 8 : 0) + 'px');
}
function hdr() {
  const p = pct();
  document.getElementById('rg').style.strokeDashoffset = 94.25 * (1 - p / 100);
  document.getElementById('rgt').textContent = p + '%';
  const C = {
    home: '<b>Beranda</b>',
    materi: `Materi <b>${cur.i + 1}/8</b>`,
    akt: '<b>Aktivitas</b>',
    praktik: '<b>Praktik</b>',
    evaluasi: '<b>Post-test</b>',
    refleksi: '<b>Refleksi</b>',
    rapor: '<b>Rapor</b>',
    pre: '<b>Pre-test</b>',
    konsep: '<b>Peta konsep</b>',
    studio: '<b>Studio</b>',
  };
  document.documentElement.dataset.r = cur.r;
  {
    const pv = document.getElementById('pvt');
    if (pv) pv.hidden = !(S.prev && ROLE.edit) || cur.r == 'welcome';
    const ow = document.getElementById('owt');
    if (ow) ow.hidden = !ROLE.owner;
  }
  {
    const ab = document.getElementById('aib');
    if (ab) ab.hidden = cur.r == 'welcome';
  }
  const av = document.getElementById('avb');
  if (av) {
    av.style.display = UID && cur.r != 'welcome' ? '' : 'none';
    const ac = S.acc || {};
    av.innerHTML = ac.pic
      ? `<img src="${esc(ac.pic)}" alt="" referrerpolicy="no-referrer">`
      : `<b>${esc((S.name || 'T')[0].toUpperCase())}</b>`;
  }
  {
    const cb = document.getElementById('crumb');
    const clk = cur.r == 'materi' || /^a\d$/.test(cur.r);
    cb.classList.toggle('clk', clk);
    cb.title = clk ? (cur.r == 'materi' ? 'Buka peta materi' : 'Lihat semua aktivitas') : '';
  }
  document.getElementById('crumb').innerHTML = /^a\d$/.test(cur.r)
    ? `Aktivitas <b>${cur.r[1]}/7</b>`
    : C[cur.r] || '';
  sideR();
}
/* ---------- sidebar kiri (laptop dan tablet) ---------- */
function sideR() {
  const sd = document.getElementById('side');
  if (!sd) return;
  const r = cur.r,
    p = pct(),
    ac = S.acc || {};
  const it = (k, ic, l, on, go_, lk, bd) =>
    `<button class="sit${on ? ' on' : ''}${lk ? ' lk' : ''}" data-k="${k}" onclick="${go_}" title="${l}"${on ? ' aria-current="page"' : ''}><span class="sic">${I(ic)}</span><span class="stx">${l}</span>${lk ? `<span class="sbg">${I('lock')}</span>` : bd ? `<span class="sbg">${bd}</span>` : ''}</button>`;
  const fr = (n, t) => (n >= t ? I('chk') : n + '/' + t);
  const learn = [
    it('home', 'home', 'Beranda', r == 'home', "go('home')"),
    it('pre', 'bulb', 'Pre-test', r == 'pre', "go('pre')", '', S.pre.done ? String(S.pre.sc) : ''),
    it('materi', 'book', 'Materi', r == 'materi', 'go(\'materi\',firstM())', lock('materi', 0), fr(mN(), 8)),
    it('konsep', 'map', 'Peta konsep', r == 'konsep', "go('konsep')", lock('konsep')),
    it('akt', 'task', 'Aktivitas', r == 'akt' || /^a\d$/.test(r), "go('akt')", lock('akt'), fr(aN(), 7)),
    it('praktik', 'lap', 'Praktik', r == 'praktik', "go('praktik')", lock('praktik'), fr(prN(), 4)),
    it('evaluasi', 'flag', 'Post-test', r == 'evaluasi', "go('evaluasi')", lock('evaluasi'), S.ev.tries ? String(S.ev.best) : ''),
    it('refleksi', 'ref', 'Refleksi', r == 'refleksi', "go('refleksi')", lock('refleksi'), S.rf.done ? I('chk') : ''),
    it('rapor', 'star', 'Rapor', r == 'rapor', "go('rapor')"),
  ].join('');
  // semua menu ada di sidebar (permintaan pemilik: seperti LMS). Jendela "menu" tetap ada untuk pencarian dan laci di HP.
  const ai = typeof SMP != 'undefined' && SMP,
    aicek = ai && typeof SMPI != 'undefined' && SMPI;
  const help =
    it('ai', 'ai', 'Tanya Kak Folio', 0, "sheet('ai')") +
    it('book', 'doc', 'Contoh portofolio', 0, "sheet('book')") +
    it('tpl', 'grid', 'Gaya template', 0, "sheet('tpl')") +
    (S.ev.best >= 70 ? it('cert', 'award', 'Sertifikat', 0, "sheet('cert')") : '') +
    it('src', 'doc', 'Sumber materi', 0, "sheet('src')");
  const etc =
    it('tur', 'info', 'Ulangi tur', 0, "tourStart(cur.r=='materi'?'materi':'home',1)") +
    it('survey', 'star', 'Beri penilaian', 0, "sheet('survey')") +
    (ROLE.edit ? it('prev', 'eye', 'Mode pratinjau', 0, "sheet('prev')") : '') +
    it('set', 'gear', 'Pengaturan', 0, "sheet('set')") +
    it('about', 'target', 'Tentang', 0, "sheet('about')") +
    it('reset', 'rst', 'Mulai dari awal', 0, "sheet('reset')");
  const rail = document.documentElement.classList.contains('srail');
  const tags =
    (ROLE.owner ? `<button class="stag" onclick="sheet('owner')">Pemilik</button>` : '') +
    (S.prev && ROLE.edit ? `<button class="stag pv" onclick="sheet('prev')">Mode pratinjau</button>` : '');
  sd.innerHTML = `<div class="sbrow"><button class="sbrand" onclick="go('welcome',0,'b')" aria-label="Ke halaman awal" title="Halaman awal"><span class="logo"><svg class="i" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M7 9h4M7 13h7"/></svg></span><span class="sbt"><b>FolioKit</b><small>Belajar portofolio</small></span></button><button class="stog" onclick="sideTog()" aria-label="${rail ? 'Lebarkan menu' : 'Ciutkan menu'}" title="${rail ? 'Lebarkan menu' : 'Ciutkan menu'}" aria-expanded="${!rail}">${I(rail ? 'arr' : 'bk')}</button></div>
<div class="snav">${it('cari', 'search', 'Cari', 0, 'mCari()')}<p class="slab">Belajar</p>${learn}<p class="slab">Studio</p>${it('studio', 'spark', 'Bikin portofolio', r == 'studio', "go('studio')")}${it('bahan', 'copy', 'Bahan portofolio', 0, "sheet('bahan')")}<p class="slab">Bantuan</p>${help}<p class="slab">Lainnya</p>${etc}</div>
<div class="sfoot">${tags ? `<div class="stags">${tags}</div>` : ''}<div class="sprog" title="Progres belajar ${p}%"><div class="spt"><span>Progres</span><b>${p}%</b></div><div class="spb"><i style="width:${p}%"></i></div></div><button class="sacc" onclick="sheet('acc')" title="Profil"><span class="sav">${ac.pic ? `<img src="${esc(ac.pic)}" alt="" referrerpolicy="no-referrer">` : `<b>${esc((S.name || 'T')[0].toUpperCase())}</b>`}</span><span class="stx"><b>${esc(S.name || 'Tamu')}</b><small>Profil</small></span></button></div>`;
}
/* Sidebar lebar atau ramping (ikon saja). Default: lebar di layar 1200px ke atas, ramping di 900–1199px.
   Tombol di sidebar mengganti mode, pilihannya disimpan di perangkat ini. */
function sideMode() {
  let pref = '';
  try {
    pref = localStorage.getItem('pdc_side') || '';
  } catch (e) {}
  const w = innerWidth,
    rail = w >= 900 && (pref == 'min' || (pref != 'max' && w < 1200));
  document.documentElement.classList.toggle('srail', rail);
  return rail;
}
function sideTog() {
  const rail = document.documentElement.classList.contains('srail');
  try {
    localStorage.setItem('pdc_side', rail ? 'max' : 'min');
  } catch (e) {}
  sideMode();
  sideR();
  sfx('tap');
  const b = document.querySelector('.side .stog');
  if (b) b.focus({ preventScroll: true });
}
sideMode();
addEventListener('resize', () => {
  const was = document.documentElement.classList.contains('srail');
  if (sideMode() != was) sideR();
});
/* Tombol "Cari" di sidebar: buka laci menu dan langsung fokus ke kolom pencarian */
function mCari() {
  sheet('menu');
  setTimeout(() => {
    const q = document.getElementById('msq');
    if (q) q.focus();
  }, 320);
}
function conf() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const c = document.getElementById('cf'),
    x = c.getContext('2d'),
    W = (c.width = innerWidth),
    H = (c.height = innerHeight),
    cl = ['#1e4fb0', '#3b7be8', '#7c3aed', '#22c55e', '#f59e0b'],
    ps = [...Array(90)].map(() => ({
      x: W / 2 + (Math.random() - 0.5) * 120,
      y: H * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 4,
      s: Math.random() * 6 + 4,
      c: cl[(Math.random() * 5) | 0],
      r: Math.random() * 6,
    }));
  let f = 0;
  // kanvas confetti hanya ditampilkan saat confetti berjalan, supaya tidak jadi lapisan berat di atas halaman
  c.classList.add('on');
  (function a() {
    x.clearRect(0, 0, W, H);
    ps.forEach((p) => {
      p.vy += 0.32;
      p.x += p.vx;
      p.y += p.vy;
      p.r += 0.1;
      x.save();
      x.translate(p.x, p.y);
      x.rotate(p.r);
      x.fillStyle = p.c;
      x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      x.restore();
    });
    if (++f < 110) requestAnimationFrame(a);
    else {
      x.clearRect(0, 0, W, H);
      c.classList.remove('on');
    }
  })();
}

/* ---------- navigasi ---------- */
const ORD = [
  'welcome',
  'home',
  'pre',
  'materi',
  'konsep',
  'akt',
  'a1',
  'a2',
  'a3',
  'a4',
  'a5',
  'a6',
  'a7',
  'praktik',
  'evaluasi',
  'refleksi',
  'rapor',
  'studio',
];
const SCR = {},
  AFT = {};
function go(r, i = 0, dir) {
  const L = lock(r, i);
  if (L) {
    toast(L, 'lock');
    sfx('no');
    if (HNAV && HNAV.r === r && HNAV.i === i) HNAV = 0;
    return;
  }
  INGO = 1;
  try {
    const same = r == cur.r && i == cur.i;
    if (!dir) {
      const a = ORD.indexOf(cur.r),
        b = ORD.indexOf(r);
      dir = b < a || (r == cur.r && i < cur.i) ? 'b' : 'f';
    }
    document.documentElement.dataset.dir = dir;
    closeSh();
    const V = document.getElementById('view'),
      keep = same ? (V.querySelector('.pb.scroll') || {}).scrollTop || 0 : 0;
    cur = { r, i };
    let body;
    try {
      body = SCR[r](i);
    } catch (err) {
      console.error(err);
      body = scrErr();
    }
    V.innerHTML = `<section class="scr${same ? ' still' : ''}" data-r="${r}"><div class="wrap">${body}</div></section>`;
    if (same) {
      const pb = V.querySelector('.pb.scroll');
      if (pb) pb.scrollTop = keep;
    }
    hdr();
    try {
      if (AFT[r]) AFT[r](i);
    } catch (err) {
      console.error(err);
    }
  } finally {
    INGO = 0;
  }
  if (document.querySelector('#toast.on, #bdp.on')) popY();
  navPush(r, i);
  document.title =
    ({
      welcome: 'Portofolio Digital dengan Canva',
      home: 'Beranda',
      materi: 'Materi ' + (i + 1),
      akt: 'Aktivitas',
      praktik: 'Praktik',
      pre: 'Pre-test',
      konsep: 'Peta konsep',
      evaluasi: 'Post-test',
      refleksi: 'Refleksi',
      rapor: 'Rapor',
      studio: 'Studio portofolio',
    }[r] || 'Aktivitas ' + r[1]) + ' · FolioKit';
}
document.addEventListener('keydown', (e) => {
  if (e.key == 'Escape') closeSh();
  if (
    cur.r == 'materi' &&
    !document.getElementById('sh').classList.contains('on') &&
    !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')
  ) {
    if (document.getElementById('slt')) {
      if (e.key == 'ArrowRight') slStep(1);
      if (e.key == 'ArrowLeft') slStep(-1);
      return;
    }
    if (e.key == 'ArrowRight' && cur.i < 7) go('materi', cur.i + 1);
    if (e.key == 'ArrowLeft' && cur.i > 0) go('materi', cur.i - 1);
  }
});

SCR.welcome = () => {
  const J = [
    ['bulb', 'Pre-test', `${QZ.length} soal`],
    ['book', 'Materi', '8 topik'],
    ['task', 'Aktivitas', '7 latihan'],
    ['lap', 'Praktik', 'Di Canva'],
    ['flag', 'Post-test', `${QZ.length} soal`],
    ['ref', 'Refleksi', 'Nilai diri'],
  ];
  return `<div class="wel"><div class="wtop stagger"><span class="tag">${I('spark')} Multimedia pembelajaran interaktif untuk fresh graduate</span><h1>Pembelajaran Portofolio Digital <br>Menggunakan <span class="shine">Canva</span></h1><p class="lead">Belajar bikin portofolio yang rapi dan nyambung dengan kerjaan incaranmu. Sedikit baca, banyak coba.</p><div class="row wcta">${UID && S.started ? `<button class="btn big shim" onclick="go('home',0,'f')">Lanjut belajar${S.name ? ', ' + esc(S.name) : ''} ${I('arr')}</button>` : `<button class="btn big shim" onclick="sheet('nama')">Mulai ${I('arr')}</button>`}<button class="btn g big" onclick="sheet('goal')">${I('target')} Tujuan belajar</button></div></div>
 <div class="jrn" aria-label="Alur belajar"><svg class="jl" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true"><path d="M40 10H960"/><path class="jlg" d="M40 10H960" pathLength="100"/></svg>${J.map((x, k) => `<div class="js" style="--k:${k}"><span class="ji">${I(x[0])}<i>${k + 1}</i></span><b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div>
 <div class="wmk" aria-hidden="true"><span class="wm1"></span><span class="wm2"></span><span class="wm3"></span><i class="spk" style="left:14%;top:18%;--d:0s;--s:1"></i><i class="spk" style="left:84%;top:14%;--d:1.1s;--s:0.8"></i><i class="spk" style="left:9%;top:52%;--d:2.2s;--s:0.7"></i><i class="spk" style="left:91%;top:48%;--d:0.6s;--s:1"></i><i class="spk" style="left:22%;top:80%;--d:1.7s;--s:0.8"></i><i class="spk" style="left:78%;top:78%;--d:2.8s;--s:0.9"></i><i class="spk" style="left:50%;top:6%;--d:3.3s;--s:0.6"></i><i class="spk" style="left:64%;top:62%;--d:4.1s;--s:0.6"></i></div><div class="wspot" aria-hidden="true"></div><div class="wbg" aria-hidden="true"><span class="au a1"></span><span class="au a2"></span><span class="au a3"></span><canvas id="w3d" aria-hidden="true"></canvas><div class="wv w1"><svg viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="M0 120 C 240 60 480 60 720 120 S 1200 180 1440 120 S 1920 60 2160 120 S 2640 180 2880 120 V200 H0 Z" fill="#93c5fd" fill-opacity=".35"/></svg></div><div class="wv w2"><svg viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="M0 120 C 240 60 480 60 720 120 S 1200 180 1440 120 S 1920 60 2160 120 S 2640 180 2880 120 V200 H0 Z" fill="#3b82f6" fill-opacity=".18"/></svg></div><div class="wv w3"><svg viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="M0 120 C 240 60 480 60 720 120 S 1200 180 1440 120 S 1920 60 2160 120 S 2640 180 2880 120 V200 H0 Z" fill="#7c3aed" fill-opacity=".12"/></svg></div></div></div>`;
};
AFT.welcome = () => {
  wTitle();
  wSpot();
  w3d();
  wShine();
};
/* Kilau ulang tulisan "Canva": sama seperti animasi lama (sapuan 1,54 detik tiap 7 detik, mulai detik ke-4),
   tapi hanya berjalan saat sapuan, jadi di sela-selanya browser diam. Dilewati saat mode hemat, tab tersembunyi,
   jendela terbuka, mode Tenang, dan kurangi animasi. Perangkat lemah cukup sekali. */
function wShine() {
  const el = document.querySelector(".wel .shine");
  if (!el || !el.animate) return;
  const h = document.documentElement;
  let n = 0;
  const run = () => {
    if (!el.isConnected) return;
    const skip = RM.matches || h.classList.contains("calm") || h.classList.contains("shon") || document.hidden || IDLE || REST;
    if (!skip) {
      el.animate([{ backgroundPosition: "100% 0" }, { backgroundPosition: "0 0" }], { duration: 1540, easing: "ease-in-out" });
      n++;
    }
    if (LITE && n) return;
    setTimeout(run, 7000);
  };
  setTimeout(run, 4000);
}
function startNow(nv) {
  S.name = String(nv || '').trim();
  S.started = 1;
  save();
  sfx('up');
  go('home', 0, 'f');
}
/* nama wajib: minimal 2 huruf, bukan cuma spasi/simbol */
function nmOk(v) {
  v = String(v || '').trim();
  if (v.length >= 2 && /\p{L}/u.test(v)) return true;
  const i = document.getElementById('nmI'),
    h = document.getElementById('nmH');
  if (i) {
    i.setAttribute('aria-invalid', 'true');
    i.focus();
  }
  if (h) {
    h.className = 'small err';
    h.textContent = v ? (v.length < 2 ? 'Nama minimal 2 huruf ya.' : 'Nama harus berisi huruf ya.') : 'Isi namamu dulu ya, nanti dipakai di sertifikat.';
  }
  sfx('no');
  return false;
}
function nameSheet() {
  return `<div class="nmw"><div class="nml">${shelfH()}</div><div class="nmr"><span class="tag">${I('spark')} Sebelum mulai</span><h4>Mau dipanggil siapa?</h4><p class="small" id="nmH">Wajib diisi, nanti dipakai di sertifikatmu.</p><form class="nm" onsubmit="event.preventDefault();const v=this.querySelector('input').value;if(!nmOk(v))return;loadBtn(this.querySelector('[type=submit]'),()=>{closeSh();startNow(v)},'Menyiapkan...')"><input id="nmI" maxlength="24" placeholder="Nama panggilanmu" autocomplete="given-name" aria-label="Nama panggilan" required aria-required="true" aria-describedby="nmH" oninput="this.removeAttribute('aria-invalid')" value="${esc(S.name)}"><div class="nmb"><p class="small" id="nmB">Mau kerja di bidang apa? Contohnya nanti menyesuaikan.</p><div class="chips" role="group" aria-labelledby="nmB">${BID.map((b, j) => `<button type="button" class="chip ${S.bid === j ? 'on' : ''}" aria-pressed="${S.bid === j}" onclick="bidSet(${j});only(this,'.chip');this.parentNode.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x==this))">${j ? b.n : 'Belum tahu'}</button>`).join('')}</div></div><button class="btn" type="submit">Mulai belajar ${I('arr')}</button></form></div></div>`;
}
/* ---------- beranda ---------- */
/* Perkiraan waktu belajar (menit). Kasar saja, buat gambaran pengguna, bukan target. */
const estM = (r, i = 0) =>
  r == 'materi'
    ? Math.round(slN(i) * 0.7)
    : /^a\d$/.test(r)
      ? 3
      : ({ pre: 8, praktik: 20, evaluasi: 10, refleksi: 3 }[r] ?? 0);
const doneN = () => lkN();
const sisaM = () =>
  (preOk() ? 0 : estM('pre')) +
  [0, 1, 2, 3, 4, 5, 6, 7].reduce((t, i) => t + (S.md[i] ? 0 : estM('materi', i)), 0) +
  AK.reduce((t, a) => t + (S.a[a.k] ? 0 : estM(a.k)), 0) +
  (prN() == 4 ? 0 : estM('praktik')) +
  (S.ev.tries ? 0 : estM('evaluasi')) +
  (S.rf.done ? 0 : estM('refleksi'));
/* Target kecil hari ini: opsional, tanpa streak atau hukuman. Disimpan di S.tg = {d: tanggal, k: 'm'|'a', b: jumlah awal}. */
const hariIni = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};
function tgSet(k) {
  S.tg = k ? { d: hariIni(), k, b: k == 'm' ? mN() : aN() } : null;
  save();
  sfx(k ? 'ok' : 'tap');
  go('home', 0);
}
function tgH() {
  const t = S.tg && S.tg.d == hariIni() ? S.tg : null;
  const bisaM = mN() < 8,
    bisaA = mN() >= 8 && aN() < 7;
  if (t) {
    const ok = (t.k == 'm' ? mN() : aN()) > t.b;
    const lbl = t.k == 'm' ? 'Selesaikan 1 materi' : 'Selesaikan 1 aktivitas';
    return `<div class="tgb ${ok ? 'ok' : ''}"><span class="tgi">${I(ok ? 'chk' : 'target')}</span><div class="tgt"><small>Target hari ini</small><b>${lbl}</b><span>${ok ? 'Udah kelar. Santai dulu juga boleh.' : 'Belum kelar, pelan-pelan aja.'}</span></div><button class="link" onclick="tgSet(null)">${ok ? 'Tutup' : 'Batal'}</button></div>`;
  }
  if (!bisaM && !bisaA) return '';
  return `<div class="tgb"><span class="tgi">${I('target')}</span><div class="tgt"><small>Target kecil hari ini</small><span>Nggak wajib, pilih kalau mau.</span></div><div class="tgc">${bisaM ? `<button class="chip" onclick="tgSet('m')">1 materi</button>` : ''}${bisaA ? `<button class="chip" onclick="tgSet('a')">1 aktivitas</button>` : ''}</div></div>`;
}
SCR.home = () => {
  const n = nxt(),
    p = pct(),
    nm = S.name ? ', ' + esc(S.name) : '';
  // bagian yang sudah dikerjakan sebagian: slide materi, atau soal pre-test/post-test
  const w = n.r == 'evaluasi' ? evW() : null,
    ke = n.r == 'materi' ? (S.sr && S.sr[n.i]) || 0 : n.r == 'pre' ? preNx() : w ? w.i : 0,
    dari = n.r == 'materi' ? slN(n.i) : QZ.length;
  const lanjut = ke > 0 && ke < dari;
  const durN = p >= 100 ? 0 : lanjut ? Math.max(1, Math.round(estM(n.r, n.i) * (1 - ke / dari))) : estM(n.r, n.i);
  const sisa = sisaM();
  const msg =
    p == 0
      ? 'Mulai dari dasar, satu per satu.'
      : p >= 100
        ? 'Semua bagian sudah beres. Kamu bisa buka lagi bagian mana pun, atau lihat rapormu.'
        : 'Lanjut dari yang terakhir, yuk.';
  const st = [
    ['Pre-test', 'bulb', 'pre', preOk() ? 1 : preNx() / QZ.length, S.pre.done ? `Nilai ${S.pre.sc}` : preOk() ? 'Belum dikerjakan' : `${QZ.length} soal singkat`],
    ['Materi', 'book', 'materi', mN() / 8, `${mN()} dari 8 materi`],
    ['Aktivitas', 'task', 'akt', aN() / 7, `${aN()} dari 7 latihan`],
    ['Praktik', 'lap', 'praktik', prN() / 4, `${prN()} dari 4 langkah di Canva`],
    ['Post-test', 'flag', 'evaluasi', S.ev.tries ? 1 : w ? w.i / QZ.length : 0, S.ev.tries ? `Nilai terbaik ${S.ev.best}` : `${QZ.length} soal, sama dengan pre-test`],
    ['Refleksi', 'ref', 'refleksi', S.rf.done ? 1 : 0, S.rf.done ? 'Sudah diisi' : '2 pertanyaan untuk dirimu'],
  ];
  const ci = { pre: 0, materi: 1, praktik: 3, evaluasi: 4, refleksi: 5 }[n.r] ?? (/^a\d$/.test(n.r) ? 2 : -1);
  return `<div class="home home2"><div class="card hello"><div class="htop">${buildH()}${skyH()}</div><div class="hmid stagger"><span class="tag">${I('home')} Beranda</span><h2 data-type>${salam()}${nm}.</h2><p class="lead">${msg}</p>
 <div class="nextc glowb"><span class="ic">${I(n.ic)}</span><div style="flex:1;min-width:0"><small>${lanjut ? 'Lanjut dari terakhir' : p == 0 ? 'Mulai dari' : p >= 100 ? 'Sudah selesai' : 'Berikutnya'}</small><b>${n.l}</b>${lanjut || durN ? `<span class="nxs">${lanjut ? `${n.r == 'materi' ? 'Slide' : 'Soal'} ${ke + 1} dari ${dari}` : ''}${lanjut && durN ? ', ' : ''}${durN ? `sekitar ${durN} menit${lanjut ? ' lagi' : ''}` : ''}</span>` : ''}</div></div>
 <div class="row" style="margin-top:6px">${!S.iv && mN() == 0 ? `<button class="btn big shim" onclick="sheet('intro')">${I('play')} Tonton intro, lalu mulai</button>` : ''}<button class="btn big shim" ${!S.iv && mN() == 0 ? 'hidden' : ''} onclick="go('${n.r}',${n.i})">${p >= 100 ? 'Buka rapor' : p == 0 && !lanjut ? 'Mulai belajar' : 'Lanjut belajar'} ${I('arr')}</button></div></div><div class="hring" title="Progres belajar ${p}%"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="bgc" cx="18" cy="18" r="15"/><circle class="fgc" cx="18" cy="18" r="15" stroke-dasharray="94.25" stroke-dashoffset="${(94.25 * (1 - p / 100)).toFixed(2)}"/></svg><b>${p}%</b><small>progres</small></div></div>
 <div class="hgrid">
 <div class="card path">${ROLE.edit && !S.prev && !S.phint ? `<div class="phint"><span class="ic">${I('eye')}</span><div><b>Lagi menguji course ini?</b><small>Nyalakan Mode pratinjau biar semua bagian kebuka tanpa ngerjain dari awal.</small></div><button class="btn sm" onclick="sheet('prev')">Buka</button><button class="x" aria-label="Tutup petunjuk" onclick="S.phint=1;save();this.closest('.phint').remove()">${I('x')}</button></div>` : ''}<div class="pathh"><h3>Alur belajarmu</h3><span class="pathm">${doneN()} dari ${LKH} langkah${sisa ? `, sekitar ${sisa} menit lagi` : ', semua udah beres'}</span></div><div class="tln">${st
   .map((s, k) => {
     const lk = lock(s[2]),
       dn = s[3] >= 1;
     // garis waktu: teks kecil hanya untuk langkah yang sedang/sudah dikerjakan dan satu langkah terkunci berikutnya,
     // supaya tidak ada teks yang terpotong. Alasan lengkap tetap muncul saat langkah terkunci diklik.
     const firstLock = lk && st.findIndex((x) => lock(x[2])) == k;
     const SINGKAT = {
       materi: 'Kebuka setelah pre-test',
       akt: `Kebuka setelah ${8 - mN()} materi lagi`,
       praktik: 'Kebuka setelah semua aktivitas beres',
       evaluasi: 'Kebuka setelah praktik beres',
       refleksi: 'Kebuka setelah post-test',
     };
     const sub = lk ? (firstLock ? SINGKAT[s[2]] || '' : '') : s[4];
     return `<button class="stg ${dn ? 'done' : ''} ${lk ? 'lock' : ''} ${k == ci ? 'cur' : ''}" onclick="${s[2] == 'materi' ? "go('materi',firstM())" : `go('${s[2]}')`}"${lk ? ` title="${esc(lk)}"` : ''}><span class="n">${lk ? I('lock') : dn ? I('chk') : k + 1}</span><span class="t"><b>${s[0]}</b>${sub ? `<small>${sub}</small>` : ''}</span>${k == ci && !dn ? `<span class="mini"><i style="width:${Math.round(s[3] * 100)}%"></i></span>` : ''}</button>`;
   })
   .join('')}</div></div>
 <div class="hside">${tgH() ? `<div class="card hsc">${tgH()}</div>` : ''}<div class="card hsc hqk"><h3>Pintasan</h3><div class="qk" role="group" aria-label="Pintasan">${[
   ['intro', 'play', 'Intro', '47 detik', '#2d6fd6,#60a5fa'],
   ['book', 'doc', 'Contoh', '8 halaman', '#7c3aed,#a78bfa'],
   ['goal', 'target', 'Tujuan', 'belajar', '#0891b2,#22d3ee'],
   ['how', 'map', 'Panduan', 'cara pakai', '#15803d,#4ade80'],
   ['badges', 'star', 'Lencana', bdN() + '/' + BD.length, '#d97706,#fbbf24'],
   ['studio', 'spark', 'Studio', 'bikin sendiri', '#be123c,#fb7185'],
 ]
   .map(
     (q, k) =>
       `<button class="qki" style="--g:linear-gradient(135deg,${q[4]});--k:${k}" onclick="${q[0] == 'studio' ? "go('studio')" : `sheet('${q[0]}')`}"><span class="qic">${I(q[1])}</span><span class="qtx"><b>${q[2]}</b><small>${q[3]}</small></span></button>`,
   )
   .join('')}</div></div><div class="card hsc hst"><h3>Ringkasan</h3><div class="hstg">${[['Materi', mN() + '/8'], ['Aktivitas', aN() + '/7'], ['Lencana', bdN() + '/' + BD.length], ['Post-test', S.ev.tries ? String(S.ev.best) : '-']].map((x) => `<div><b>${x[1]}</b><small>${x[0]}</small></div>`).join('')}</div></div></div></div></div>`;
};

/* animasi beranda: portofolio dirakit */
setInterval(() => {
  const e = document.querySelector('.sk-tm');
  if (e) {
    const d = new Date();
    e.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
}, 20000);
function buildH() {
  const slot = (x, k, g) =>
    `<rect x="${x}" y="60" width="40" height="30" rx="5" fill="none" stroke="#c7d2fe" stroke-width="1.2" stroke-dasharray="3 3"/><g class="pc pc${k}" style="--dx:${128 - x - 20}px;--dy:-18px"><rect x="${x}" y="60" width="40" height="30" rx="5" fill="url(#pcG${k})"/><path d="M${x + 6} ${84}l8-10 6 6 5-5 9 9z" fill="#fff" opacity=".85"/><circle cx="${x + 30}" cy="${67}" r="3" fill="#fff" opacity=".9"/></g>`;
  return `<div class="hbd" aria-hidden="true"><div class="hb-cap"><span class="hb-dot"></span>Portofoliomu lagi dirakit</div><div class="hb-stage"><svg class="hbs" viewBox="0 -10 320 150" preserveAspectRatio="xMidYMid meet">
<defs><radialGradient id="pBlob"><stop offset="0" stop-color="#d0bfff" stop-opacity=".75"/><stop offset="1" stop-color="#d0bfff" stop-opacity="0"/></radialGradient>
<linearGradient id="pJk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c7cfa"/><stop offset="1" stop-color="#3b5bdb"/></linearGradient>
<linearGradient id="pAv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffa8a8"/><stop offset="1" stop-color="#b197fc"/></linearGradient>
<linearGradient id="pcG0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#748ffc"/><stop offset="1" stop-color="#7048e8"/></linearGradient>
<linearGradient id="pcG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc078"/><stop offset="1" stop-color="#f76707"/></linearGradient>
<linearGradient id="pcG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#63e6be"/><stop offset="1" stop-color="#0ca678"/></linearGradient></defs>
<circle cx="92" cy="78" r="58" fill="url(#pBlob)" class="p-blob"/>
<circle cx="250" cy="128" r="70" fill="#e7f0ff" opacity=".6"/>
<g class="p-spk"><path d="M36 30l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#fcc419"/><path d="M134 18l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#b197fc" style="animation-delay:.8s"/><path d="M312 104l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#4dabf7" style="animation-delay:1.6s"/><circle cx="24" cy="70" r="1.8" fill="#74c0fc" style="animation-delay:1.2s"/></g>
<ellipse cx="92" cy="135" rx="30" ry="3.6" fill="#a5b4fc" opacity=".45"/><ellipse cx="228" cy="129" rx="70" ry="3" fill="#a5b4fc" opacity=".3"/>
<g class="p-plant"><path d="M30 120c-7-8-6-18-1-23 2 8 4 14 1 23zM33 120c2-10 9-15 15-15-2 8-7 13-15 15zM31 120c-3-8-11-11-16-10 3 6 9 10 16 10z" fill="#38d9a9"/><path d="M31 120c0-12 2-20 6-26" fill="none" stroke="#20c997" stroke-width="1.2"/></g><path d="M22 119h18l-2.5 15h-13z" fill="#845ef7"/>
<g class="p-board"><rect x="153" y="16" width="156" height="104" rx="11" fill="#c5d0fa" opacity=".45"/><rect x="148" y="10" width="156" height="104" rx="11" fill="#fff"/>
<circle cx="159" cy="20" r="2.4" fill="#ff8787"/><circle cx="166" cy="20" r="2.4" fill="#ffd43b"/><circle cx="173" cy="20" r="2.4" fill="#69db7c"/><rect x="236" y="17" width="58" height="6" rx="3" fill="#f1f3f5"/><path d="M148 28H304" stroke="#edf2ff" stroke-width="1.2"/>
<circle cx="167" cy="44" r="7.5" fill="url(#pAv)" class="p-av"/><rect x="179" y="38" width="62" height="5" rx="2.5" fill="#364fc7" class="p-ln"/><rect x="179" y="47" width="40" height="3.6" rx="1.8" fill="#bac8ff" class="p-ln p-ln2"/>
${slot(158, 0)}${slot(206, 1)}${slot(254, 2)}
<rect x="158" y="99" width="88" height="4" rx="2" fill="#edf2ff" class="p-ft"/><rect x="250" y="99" width="44" height="4" rx="2" fill="#edf2ff" class="p-ft"/>
<g class="p-ok"><rect x="232" y="-3" width="76" height="20" rx="10" fill="#12b886" opacity=".18"/><rect x="232" y="-5" width="76" height="20" rx="10" fill="#fff" stroke="#8ce99a" stroke-width="1"/><circle cx="243" cy="5" r="6.5" fill="#12b886"/><path d="M240 5.2l2.1 2.1 3.9-4.2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="253" y="8.1" font-family="Poppins,system-ui,sans-serif" font-size="8.4" font-weight="600" letter-spacing=".1" fill="#087f5b" text-rendering="geometricPrecision">Siap dikirim</text></g></g>
<g class="p-chip"><rect x="122" y="96" width="22" height="16" rx="5" fill="#fff"/><text x="127" y="107.5" font-family="Poppins,sans-serif" font-size="8.5" font-weight="700" fill="#5c7cfa">Aa</text></g>
<g class="p-cf"><circle cx="196" cy="6" r="2" fill="#fcc419"/><circle cx="226" cy="2" r="1.6" fill="#f06595"/><rect x="214" y="10" width="3" height="3" fill="#4dabf7" transform="rotate(25 215 11)"/><circle cx="318" cy="22" r="1.8" fill="#51cf66"/><rect x="242" y="-2" width="3" height="3" fill="#845ef7" transform="rotate(40 243 0)"/></g>
<g class="p-girl">
<path d="M84 88 L80 111 L78 131" fill="none" stroke="#1c2a6b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 88 L100 111 L103 131" fill="none" stroke="#24357e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M70 135q0-5 8-5h3q2 0 2 3v2z" fill="#fff" stroke="#ced4da" stroke-width=".8"/><path d="M100 135q0-5 6-5h3q4 0 5 5z" fill="#fff" stroke="#ced4da" stroke-width=".8"/>
<rect x="77" y="84" width="26" height="9" rx="3" fill="#1c2a6b"/>
<path d="M78 54 L73 75 L84 82" fill="none" stroke="#3b5bdb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M75 54 Q76 46 90 45.5 Q104 46 105 54 L102 88 Q90 91 78 88 Z" fill="url(#pJk)"/>
<path d="M85 46.5 L90 62 L95 46.5 Z" fill="#fff"/><path d="M85 46.5 L88 60 L82 58 Z M95 46.5 L92 60 L98 58 Z" fill="#4263eb"/>
<g transform="rotate(-10 88 80)"><rect x="80" y="70" width="15" height="20" rx="2.5" fill="#343a40"/><rect x="81.5" y="71.5" width="12" height="16" rx="1.5" fill="#a5d8ff"/><rect x="83" y="74" width="9" height="2" rx="1" fill="#fff"/><rect x="83" y="78" width="6" height="5" rx="1" fill="#748ffc"/></g>
<circle cx="85" cy="82" r="3.4" fill="#f1b48a"/>
<g class="p-head"><rect x="87" y="38" width="6.5" height="9" rx="2" fill="#e8a87c"/><circle cx="90" cy="31" r="11.5" fill="#f5c09a"/>
<path d="M78.6 32 Q77 17 91 17.5 Q103 18.5 102 28 Q96 23 87 25 Q83.5 30 82.5 38 Q79 36 78.6 32Z" fill="#2b2d42"/><circle cx="86" cy="14" r="6" fill="#2b2d42"/><path d="M83 12q3-2 6 0" fill="none" stroke="#495057" stroke-width="1.2" stroke-linecap="round"/>
<circle cx="81.5" cy="33" r="2.3" fill="#e8a87c"/><circle cx="81.5" cy="36.5" r="1.1" fill="#fcc419"/>
<g class="p-eye"><ellipse cx="96.2" cy="31" rx="1.4" ry="1.7" fill="#212529"/></g><path d="M94 27.4q2-1.2 4 0" fill="none" stroke="#2b2d42" stroke-width="1" stroke-linecap="round"/>
<circle cx="97.5" cy="35" r="2.1" fill="#ff8787" opacity=".45"/><path d="M93.5 36.2q2.6 2.2 5.2-.2" fill="none" stroke="#c2410c" stroke-width="1.2" stroke-linecap="round"/></g>
<g class="p-arm"><path d="M101 53 L110 67" stroke="url(#pJk)" stroke-width="8" stroke-linecap="round"/><g class="p-fa"><path d="M110 67 L120 72" stroke="#f5c09a" stroke-width="6" stroke-linecap="round"/><circle cx="121.5" cy="72.5" r="3.6" fill="#f5c09a"/></g></g>
</g></svg></div></div>`;
}
/* ---------- contoh interaktif ---------- */
function say(id, h) {
  const e = document.getElementById(id);
  if (e) e.innerHTML = `<div class="say">${h}</div>`;
}
function only(b, sel) {
  b.parentNode.querySelectorAll(sel).forEach((x) => x.classList.toggle('on', x == b));
}
function exH(i) {
  const b = bidD();
  if (i == 0)
    return `${bidL()}<p>Dua pelamar ${b.pos} sama-sama menulis "${b.kl}". Kalau kamu HRD-nya, mana yang lebih meyakinkan?</p><div class="two"><button class="pv" data-x="0" onclick="ex0(0)"><h5>Pelamar A: CV saja</h5><div class="ln" style="width:80%"></div><div class="ln" style="width:60%"></div><p style="margin-top:8px">"${up1(b.kl)}, rajin, dan jujur."</p></button><button class="pv" data-x="1" onclick="ex0(1)"><h5>Pelamar B: CV dan portofolio</h5><div class="ln" style="width:70%"></div><div class="tiles"><i style="background:#93c5fd"></i><i style="background:#c4b5fd"></i><i style="background:#fcd34d"></i></div><p style="margin-top:6px">${krg()[0]}, ${krg()[1]}, dan ${krg()[2]}</p></button></div><div id="ex0s"></div>`;
  if (i == 1)
    return `${bidL()}<p>Klik tiap bagian untuk melihat contoh isinya.</p><div class="mock"><nav>${['Profil', 'Pendidikan', 'Skill', 'Karya', 'Kontak'].map((x, j) => `<button class="${j ? '' : 'on'}" onclick="ex1(${j},this)">${j + 1}. ${x}</button>`).join('')}</nav><div class="scn" id="ex1s"></div></div>`;
  if (i == 2)
    return `${bidL()}<p>Pilih satu karya, lalu lihat apakah lolos tiga saringan buat posisi ${b.pos}.</p><div class="chips">${[b.k[0], 'Foto liburan ke pantai', b.k[1] + ' (tanpa keterangan)'].map((x, j) => `<button class="chip" onclick="ex2(${j},this)">${x}</button>`).join('')}</div><div id="ex2s"></div>`;
  if (i == 3) {
    const H = [
      [
        '8%',
        '55%',
        'Bilah kiri',
        'Isinya menu Desain (template), Elemen, Teks, Unggahan, dan Proyek. Dari sini kamu menambahkan isi ke kanvas.',
        ['0', '13%', '16%', '87%'],
      ],
      [
        '58%',
        '58%',
        'Kanvas',
        'Halaman desainmu. Klik teks atau gambar di sini untuk mengubahnya.',
        ['30%', '30%', '56%', '48%'],
      ],
      [
        '58%',
        '18%',
        'Toolbar',
        'Muncul saat kamu klik elemen. Dipakai untuk ganti huruf, ukuran, warna, dan posisi.',
        ['16%', '13%', '84%', '10%'],
      ],
      [
        '58%',
        '92%',
        'Panel halaman',
        'Tempat menambah, mengurutkan, dan menduplikat halaman portofoliomu.',
        ['16%', '85%', '84%', '15%'],
      ],
    ];
    return `<p>Ini gambaran sederhana editor Canva. Klik angka untuk tahu fungsinya.</p><div class="cvs"><div style="position:absolute;inset:0 0 auto 0;height:13%;background:#7c3aed"></div><div style="position:absolute;left:0;top:13%;bottom:0;width:16%;background:#18191b"></div><div style="position:absolute;left:16%;right:0;top:13%;height:10%;background:#fff;border-bottom:1px solid #e5e7eb"></div><div style="position:absolute;left:16%;right:0;top:23%;bottom:15%;background:#ebecf0"></div><div style="position:absolute;left:30%;right:14%;top:30%;bottom:22%;background:#fff;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.1)"><div style="margin:10% 8% 0;height:12%;width:50%;background:#1e4fb0;border-radius:3px"></div><div style="margin:4% 8%;height:6%;width:34%;background:#cbd5e1;border-radius:3px"></div></div><div style="position:absolute;left:16%;right:0;bottom:0;height:15%;background:#fff;border-top:1px solid #e5e7eb"></div>${H.map((h, j) => `<div class="z" style="left:${h[4][0]};top:${h[4][1]};width:${h[4][2]};height:${h[4][3]}"></div><button class="hs" style="left:calc(${h[0]} - 13px);top:calc(${h[1]} - 13px)" onclick="ex3(${j},this)" data-t="${h[2]}" data-d="${h[3]}" aria-label="${h[2]}">${j + 1}</button>`).join('')}</div><div id="ex3s"></div>`;
  }
  if (i == 4)
    return `<p>Geser pembatas di gambar untuk membandingkan desain yang ramai dengan yang rapi.</p><div class="cmp" id="cmp"><div class="bad"><b>PORTOFOLIO SAYA!!!</b><span>Saya orangnya rajin ✦✦✦ dan ${b.kl}</span><span>Karya: ${krg()[0]}, ${krg()[1]}, dll dll</span></div><div class="good"><small style="color:#64748b">${b.pos}</small><b>${b.nm}</b><span style="font-size:13px">${b.tg}</span><div style="display:flex;gap:6px;margin-top:4px"><i style="flex:1;height:44px;border-radius:6px;background:#dbeafe"></i><i style="flex:1;height:44px;border-radius:6px;background:#e0e7ff"></i><i style="flex:1;height:44px;border-radius:6px;background:#dbeafe"></i></div></div><span class="bar"></span><input type="range" min="0" max="100" value="50" aria-label="Geser perbandingan desain" oninput="document.getElementById('cmp').style.setProperty('--x',this.value+'%')"></div><p class="small">Kiri: banyak warna, tiga jenis huruf, tanpa jarak. Kanan: dua warna, satu jenis huruf, jaraknya lega.</p>`;
  if (i == 5)
    return `<p>Klik tiap langkah untuk lihat apa yang dikerjakan.</p><div class="tl">${['Template', 'Konten', 'Karya', 'Tampilan', 'Simpan'].map((x, j) => `<button onclick="ex5(${j},this)"><span>${j + 1}</span>${x}</button>`).join('')}</div><div id="ex5s"></div>`;
  if (i == 6)
    return `<p>Portofolionya mau dipakai untuk apa? Pilih salah satu.</p><div class="chips">${['Lamaran lewat email', 'Unggah ke Instagram', 'Dibuka online lewat tautan'].map((x, j) => `<button class="chip" onclick="ex6(${j},this)">${x}</button>`).join('')}</div><div id="ex6s"></div>`;
  if (i == 7)
    return `<p>Ini portofolio <b>Raka</b>, fresh graduate yang melamar jadi desainer grafis. Lihat sebentar, lalu nilai pakai skala 1 sampai 4 (1 = masih kurang, 4 = sudah bagus).</p>${ex7Mock()}${rbR(E7, 'ex7')}<div id="ex7s"></div>`;
}
function ex0(k) {
  document.querySelectorAll('.pv').forEach((b) => b.classList.toggle('pick', b.dataset.x == k));
  say(
    'ex0s',
    k == 1
      ? '<b>Betul.</b> Pelamar B langsung bisa dinilai dari karyanya. Pelamar A cuma bisa ditebak.'
      : '<b>Coba pikir lagi.</b> Kata "kreatif" belum ada buktinya. Pelamar B menunjukkan karya nyata, jadi lebih mudah dinilai.',
  );
  sfx(k == 1 ? 'ok' : 'no');
}
const ex1D = () => {
  const b = bidD(),
    n = b.nm.toLowerCase().split(' ');
  return [
    [b.nm, b.pr],
    ['Pendidikan dan pengalaman', b.ed],
    ['Skill', b.sk],
    [b.k[0], b.kr],
    ['Kontak', `${n.join('.')}@email.com · linkedin.com/in/${n.join('')}`],
  ];
};
function ex1(j, b) {
  const EX1 = ex1D();
  only(b, 'button');
  document.getElementById('ex1s').innerHTML =
    `<div style="animation:fin .3s"><h5>${EX1[j][0]}</h5><p style="margin-top:6px">${EX1[j][1]}</p>${j == 3 ? '<div class="tiles" style="max-width:220px"><i style="background:#93c5fd"></i><i style="background:#c4b5fd"></i><i style="background:#fcd34d"></i></div>' : ''}</div>`;
}
const EX2 = [
  [1, 1, 1, '<b>Masuk.</b> Nyambung dengan posisinya, hasilnya bagus, dan peranmu jelas.'],
  [
    0,
    1,
    0,
    '<b>Jangan dimasukkan.</b> Fotonya mungkin bagus, tapi tidak ada hubungannya dengan posisi yang kamu lamar.',
  ],
  [
    1,
    1,
    0,
    '<b>Masuk, tapi lengkapi dulu.</b> Tambahkan keterangan peran dan hasilnya. Tanpa itu, perekrut tidak tahu kontribusimu.',
  ],
];
function ex2(j, b) {
  only(b, '.chip');
  const r = EX2[j];
  say(
    'ex2s',
    `<div class="row" style="gap:14px;margin-bottom:6px">${['Relevan', 'Berkualitas', 'Terbukti'].map((t, k) => `<span style="color:${r[k] ? 'var(--ok)' : 'var(--no)'};font-weight:600">${r[k] ? '✓' : '✗'} ${t}</span>`).join('')}</div>${r[3]}`,
  );
}
function ex3(j, b) {
  only(b, '.hs');
  b.parentNode.querySelectorAll('.z').forEach((z, k) => z.classList.toggle('on', k == j));
  say('ex3s', `<b>${b.dataset.t}.</b> ${b.dataset.d}`);
}
const EX5 = [
  'Cari "portfolio" di Canva dan pilih template yang simpel. Ukuran Presentasi 16:9 paling serbaguna.',
  'Isi profil, pendidikan, pengalaman, dan skill. Hapus teks contoh yang tidak terpakai.',
  'Unggah 3 sampai 6 karya. Tiap karya diberi judul, peran, dan hasil.',
  'Rapikan jarak, samakan huruf dan warna di semua halaman.',
  'Simpan versi awal, lalu cek ulang sebelum dibagikan.',
];
function ex5(j, b) {
  only(b, 'button');
  say('ex5s', `<b>Langkah ${j + 1}.</b> ${EX5[j]}`);
}
const EX6 = [
  ['PDF', 'Usahakan ukurannya di bawah 10 MB. Tambahkan juga tautan Canva di badan email sebagai versi online.'],
  ['PNG atau JPG', 'Unduh per halaman. Pilih halaman karya terbaikmu untuk dijadikan unggahan.'],
  [
    'Tautan "hanya lihat"',
    'Di Canva klik Bagikan, lalu ubah akses supaya siapa saja yang punya tautan bisa melihat. Cek dulu di jendela penyamaran.',
  ],
];
function ex6(j, b) {
  only(b, '.chip');
  say('ex6s', `<b>Pakai ${EX6[j][0]}.</b> ${EX6[j][1]}`);
}
const E7 = {};
/* contoh portofolio Raka untuk dinilai: sengaja punya kekurangan (tanpa kontak, warna dan huruf campur aduk) */
const E7K =
  '<br><br><b>Penilaian kami:</b> kelengkapan isi <b>1</b> (profil, skill, dan kontaknya kosong, karyanya tanpa keterangan), kerapian desain <b>2</b> (masih terbaca, tapi huruf dan warnanya berubah-ubah), kesan pertama <b>3</b> (nama dan posisi langsung kebaca). Cocok nggak sama penilaianmu?';
function ex7Mock() {
  return `<div class="e7m" aria-label="Contoh portofolio Raka"><div class="e7p e7c"><small>PORTOFOLIO</small><b>Raka Pratama</b><span>Desainer Grafis</span></div><div class="e7p e7w"><b class="e7h">Karya Saya!!</b><div class="e7g"><i style="background:#f97316"></i><i style="background:#22c55e"></i><i style="background:#ec4899"></i><i style="background:#0ea5e9"></i></div></div><div class="e7p e7e"><b>Terima kasih</b><span class="e7x">kontak: -</span></div></div>`;
}
function ex7(j, v, b) {
  E7[j] = v;
  rbU(j, v, b);
  const k = Object.keys(E7);
  if (k.length < 3) return say('ex7s', `Sudah ${k.length} dari 3 dinilai.`);
  const avg = ((E7[0] + E7[1] + E7[2]) / 3).toFixed(1),
    lo = k.filter((x) => E7[x] < 3).map((x) => RC[x].toLowerCase());
  say(
    'ex7s',
    lo.length
      ? `Rata-rata ${avg}. Menurutmu yang perlu diperbaiki dulu: <b>${lo.join(', ')}</b>.${E7K}`
      : `Rata-rata ${avg}. Menurutmu semuanya sudah bagus.${E7K}`,
  );
}

/* ===== Video YouTube (dimuat saat diklik) ===== */
/* Video selalu diputar langsung di dalam halaman (permintaan pemilik: jangan pindah tab).
   Tidak ada tombol atau tulisan yang mengajak membuka YouTube di tab baru. */
/* Tiap tampilan video punya id sendiri (u), karena video yang sama bisa muncul di materi dan di jendela video sekaligus. */
let VUID = 0;
const vph = (id, t, u) =>
  `<button class="vph" onclick="vLoad('${u}')" aria-label="Putar video"><img class="vth" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onload="vChk(this)" onerror="this.remove()"><span class="pl">${I('play')}</span><b>${t}</b><small>Klik untuk memutar di sini</small></button>`;
const ytB = (id, t) => {
  const u = 'v_' + id + '_' + ++VUID;
  return `<div class="emb" id="${u}" data-id="${id}" data-t="${esc(t)}">${vph(id, esc(t), u)}</div><div class="row vrow" style="margin-top:8px;display:none"><button class="link vx" onclick="vOff('${u}')">${I('x')} Tutup video</button></div>`;
};
/* Video yang sudah dihapus dari YouTube memberi gambar abu-abu 120px. Kalau itu yang muncul, cukup beri keterangan. */
function vChk(img) {
  if (img.naturalWidth > 120) return;
  const w = img.closest('.emb');
  if (!w) return;
  w.innerHTML = `<div class="vph vgone"><span class="pl">${I('info')}</span><b>${esc(w.dataset.t || 'Video')}</b><small>Videonya udah nggak ada di YouTube.</small></div>`;
}
function vLoad(u) {
  const w = document.getElementById(u);
  if (!w) return;
  const id = w.dataset.id;
  const og = /^https?:/.test(location.origin) ? '&origin=' + encodeURIComponent(location.origin) : '';
  w.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1${og}" title="Video YouTube" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;web-share" allowfullscreen></iframe>`;
  const r = w.nextElementSibling;
  if (r && r.classList.contains('vrow')) r.style.display = '';
}
function vOff(u) {
  const w = document.getElementById(u);
  if (!w) return;
  w.innerHTML = vph(w.dataset.id, w.dataset.t, u);
  const r = w.nextElementSibling;
  if (r && r.classList.contains('vrow')) r.style.display = 'none';
}
/* Video dari halaman Sumber materi diputar di jendela video, bukan di tab baru. */
let VSEL = null;
function vPick(id, t) {
  VSEL = [id, t];
  sheet('vplay');
}

function unload(root) {
  root.querySelectorAll('.emb').forEach((e) => {
    if (e.querySelector('iframe')) vOff(e.id);
  });
  root.querySelectorAll('.aslot').forEach((s) => {
    if (s.innerHTML) {
      s.innerHTML = '';
      const b = s.closest('.art').querySelector('.ab1');
      if (b) b.innerHTML = I('eye') + ' Baca di sini';
    }
  });
}

/* ---------- materi ---------- */
SCR.materi = (i) => {
  const m = M[i],
    story = (S.mode || 'story') == 'story',
    SL_ = slides(i),
    next = i < 7 ? lock('materi', i + 1) : 'x';
  const row = (ic, cl, t, body) =>
    `<div class="acc"><button class="ah" aria-expanded="false" onclick="acc(this)"><span class="ic ${cl}">${typeof ic == 'number' ? `<b class="nb">${ic}</b>` : I(ic)}</span><b>${t}</b><span class="ck">${I('chk')}</span><span class="cv">${I('dn')}</span></button><div class="ab"><div><div class="ai">${body}</div></div></div></div>`;
  const listBody = `<div class="vcard"><div class="vhd"><span>${I('play')} Gambaran singkat</span><button class="link" onclick="visReplay(this)">${I('rst')} Putar ulang</button></div>${VIS[i]()}<p class="vcap">${VCAP[i]}</p></div><div class="grp">Isi materi</div>${row('target', 'e req', 'Tujuan belajar', `<p class="small" style="margin-bottom:8px">Setelah materi ini, kamu bisa:</p>${tjH(i)}`)}${m.p.map((x, j) => row(j + 1, 'num', x[0], `<p>${hl(x[1])}</p>${pbH(x[2])}`)).join('')}${row('book', 'e req', 'Landasan teori', ldH(i))}<div class="grp">Lihat dan coba</div>${row('spark', 'e', 'Contoh yang bisa kamu coba', `<div class="exw">${exH(i)}</div>`)}${row('copy', '', 'Kartu bolak-balik', `<p class="small" style="margin-bottom:8px">Klik kartu untuk membaliknya. Coba tebak dulu isinya sebelum dibalik.</p><div class="flips">${m.p.map((x, j) => `<button class="flip" onclick="this.classList.toggle('on');this.setAttribute('aria-pressed',this.classList.contains('on'))" aria-pressed="false"><span class="fi"><span class="ff"><small>Kartu ${j + 1}</small><b>${x[0]}</b><em>Klik untuk lihat penjelasan</em></span><span class="fbk">${x[1]}</span></span></button>`).join('')}</div>`)}${m.v ? row('play', 'v', 'Video: ' + m.v[1], ytB(m.v[0], m.v[1])) : ''}${row('warn', 'w', 'Yang sering salah', `<ul>${m.h.map((x) => `<li>${x}</li>`).join('')}</ul>`)}${row('bulb', 'w', 'Tips singkat', `<p>${m.tip}</p>`)}${row('target', 'e req', 'Evaluasi formatif: 3 soal' + (fqOk(i) ? ' · tuntas' : ''), fqH(i))}${row('lap', 'e', 'Kerjakan buat portofoliomu (opsional)', kmH(i))}${row('chk', 'e', 'Yang perlu kamu ingat', `<ul>${TK[i].map((t) => `<li>${t}</li>`).join('')}</ul>`)}`;
  const lbl = S.md[i]
    ? i == 7
      ? mN() == 8
        ? 'Ke aktivitas'
        : 'Lanjut'
      : 'Lanjut ke materi ' + (i + 2)
    : 'Sudah paham';
  const head = `<div class="ph"><div class="row" style="justify-content:space-between;gap:8px"><span class="tag">Materi ${i + 1} dari 8${S.md[i] ? ' · selesai' : ''}</span><div class="row" style="gap:8px"><div class="seg2 mseg" role="tablist"><button role="tab" aria-selected="${story}" class="${story ? 'on' : ''}" onclick="setMode('story')">${I('play')}<span>Cerita</span></button><button role="tab" aria-selected="${!story}" class="${story ? '' : 'on'}" onclick="setMode('list')">${I('book')}<span>Ringkasan</span></button></div><button class="btn sm g mdd" onclick="sheet('mlist')">${I('map')} Peta</button></div></div><h2>${m.t}</h2>${story ? `<div class="dotsl" id="sdots">${SL_.map((_, k) => `<i title="Slide ${k + 1}" onclick="slGo(${k})"></i>`).join('')}</div>` : `<p>${m.s}</p><div class="mprog"><span class="tr"><i id="mpi"></i></span><span id="mpt">0 dari ${m.p.length + (m.v ? 10 : 9)} bagian dibuka</span><span class="hide-m small" style="margin-left:auto">Pindah materi: <span class="kbd">←</span> <span class="kbd">→</span></span></div>`}</div>`;
  const foot = story
    ? `<div class="pf"><button class="btn g" id="slp" onclick="slStep(-1)" aria-label="Slide sebelumnya">${I('bk')}<span class="lbl">Sebelumnya</span></button><span class="small slc" id="slc"></span><button class="btn" id="sln" onclick="slStep(1)">Lanjut ${I('arr')}</button></div>`
    : `<div class="pf"><button class="btn g" ${i == 0 ? 'disabled' : ''} onclick="go('materi',${i - 1})" aria-label="Materi sebelumnya">${I('bk')}<span class="lbl">Sebelumnya</span></button><button class="btn" onclick="listDone(this,${i})">${lbl} ${I(S.md[i] ? 'arr' : 'chk')}</button><button class="btn g" ${i == 7 || next ? 'disabled' : ''} onclick="go('materi',${i + 1})" aria-label="Materi berikutnya"><span class="lbl">Berikutnya</span>${I('arr')}</button></div>`;
  const bodyH = story
    ? `<div class="pb sl-wrap" id="pb"><div class="sltrack" id="slt">${SL_.map((h, k) => `<section class="sld" aria-hidden="true">${h}</section>`).join('')}</div></div>`
    : `<div class="pb scroll" id="pb">${listBody}</div>`;
  return `<div class="mat"><nav class="card rail mapr" aria-label="Peta materi">${mapH(i)}</nav><article class="card pane">${head}${bodyH}${foot}</article></div>`;
};
AFT.materi = (i) => {
  if ((S.mode || 'story') == 'story') {
    R.sl = R.sl || {};
    S.sr = S.sr || {};
    slShow(R.sl[i] != null ? R.sl[i] : Math.min(S.sr[i] || 0, document.getElementById('slt').children.length - 1), 0);
    slSwipe();
  } else visStart();
  const b = document.querySelector('.mock nav button');
  if (b) ex1(0, b);
  mapAnim();
};
function acc(b) {
  const a = b.parentNode,
    o = a.classList.contains('open');
  document.querySelectorAll('.acc.open').forEach((x) => {
    x.classList.remove('open');
    x.querySelector('.ah').setAttribute('aria-expanded', 'false');
    unload(x);
  });
  if (!o) {
    a.classList.add('open', 'seen');
    mprog();
    b.setAttribute('aria-expanded', 'true');
    setTimeout(() => {
      const pb = document.getElementById('pb');
      if (!pb) return;
      const t = a.offsetTop - pb.offsetTop - 8;
      if (t < pb.scrollTop || t > pb.scrollTop + pb.clientHeight * 0.45) pb.scrollTo({ top: t, behavior: 'smooth' });
    }, 340);
  }
}
function doneM(i) {
  const was = S.md[i];
  S.md[i] = 1;
  save();
  if (!was) {
    sfx('ok');
    if (mN() == 8) {
      conf();
      toast('Semua materi beres. Aktivitas udah kebuka.', 'chk');
    } else toast(`Materi ${i + 1} selesai.`, 'chk');
  }
  if (i < 7) go('materi', i + 1, 'f');
  else if (mN() == 8) go('konsep', 0, 'f');
  else {
    const n = nxt();
    toast(`Masih ada yang belum: ${n.l}`, 'info');
    go(n.r, n.i, 'b');
  }
}

/* ---------- aktivitas ---------- */
SCR.akt = () => {
  const n = nxt(),
    pl = lock('praktik');
  return `<div class="ah2"><div><h2>Aktivitas</h2><p>Boleh diulang sampai benar.</p></div><span class="tag">${aN()} dari 7 selesai${aN() < 7 ? `, sekitar ${(7 - aN()) * estM('a1')} menit lagi` : ''}</span></div>
 <div class="agrid stagger">${AK.map((a, j) => `<button class="at ${S.a[a.k] ? 'ok' : ''} ${n.r == a.k ? 'nx glowb' : ''}" onclick="go('${a.k}')"><span class="num">${S.a[a.k] ? '✓ Selesai' : 'Aktivitas ' + (j + 1)}</span><b>${a.t}</b><span class="ad">${AD[j]}</span><small>${a.m}<span class="ago">${S.a[a.k] ? 'Ulangi' : 'Mulai'} ${I('arr')}</span></small></button>`).join('')}<button class="at prk ${pl ? 'lkd' : ''}" onclick="go('praktik')"><span class="num">${pl ? 'Terkunci' : 'Terbuka'}</span><b>Lanjut ke praktik</b><small>${pl ? 'Selesaikan semua aktivitas dulu' : 'Saatnya bikin di Canva'}</small></button></div>`;
};
function shell(k, q, body) {
  const j = +k[1];
  return `<article class="card pane"><div class="ph"><div class="row" style="justify-content:space-between"><span class="tag">Aktivitas ${j} dari 7 · ${AK[j - 1].m}</span><button class="btn sm g" onclick="go('akt',0,'b')">${I('task')} Semua aktivitas</button></div><h2>${AK[j - 1].t}</h2><p>${q}</p></div><div class="pb scroll">${body}</div><div class="pf"><button class="btn g" onclick="reAct('${k}')">${I('rst')}<span class="lbl">Ulangi</span></button><button class="btn" id="anx" ${S.a[k] ? '' : 'disabled'} onclick="nextAct('${k}')">${j < 7 ? 'Aktivitas berikutnya' : 'Ke praktik'} ${I('arr')}</button></div></article>`;
}
function reAct(k) {
  delete R[k];
  go(k, 0, 'f');
  document.querySelector('.scr').classList.add('still');
}
function nextAct(k) {
  const j = +k[1];
  go(j < 7 ? 'a' + (j + 1) : 'praktik', 0, 'f');
}
function win(k, msg) {
  const first = !S.a[k];
  S.a[k] = 1;
  save();
  if (first) {
    sfx('ok');
    setTimeout(() => {
      const b = document.getElementById('anx');
      if (b) b.disabled = false;
      hdr();
    }, 0);
    if (aN() == 7) {
      conf();
      toast('Semua aktivitas beres. Praktik udah kebuka.', 'chk');
    }
  }
  return `<div class="fb ok">${I('chk')}<span>${msg}</span></div>`;
}
const bad = (m) => `<div class="fb no">${I('x')}<span>${m}</span></div>`;

const A1 = {
  o: [
    'Media untuk menunjukkan kompetensi dan pengalaman, terutama untuk persiapan masuk dunia kerja',
    'Dokumen berisi riwayat gaji dan identitas pribadi lengkap',
    'Kumpulan semua file di laptop tanpa disusun',
  ],
  a: 0,
  w: [
    '',
    'Riwayat gaji dan data pribadi lengkap bukan isi portofolio. Coba lagi.',
    'Portofolio justru dipilih dan disusun rapi. Coba lagi.',
  ],
  ok: 'Tepat. Portofolio dipakai untuk menunjukkan kemampuanmu ke perekrut.',
};
const A4 = {
  a: 1,
  w: ['Tampilan A memang ramai, tapi bikin mata capek dan susah fokus. Coba bandingkan dengan B.', ''],
  ok: 'Betul. Tampilan B memakai layout rapi, warna senada, satu jenis huruf, dan gayanya konsisten.',
};
SCR.a1 = () =>
  shell(
    'a1',
    'Pilih satu jawaban.',
    `<p class="q">Mana yang paling tepat menggambarkan fungsi portofolio digital?</p><div class="opts">${A1.o.map((o, j) => `<button class="op" onclick="mcq('a1',${j},this)"><span class="l">${'ABC'[j]}</span><span>${o}</span></button>`).join('')}</div><div id="fb_a1"></div>`,
  );
SCR.a4 = () =>
  shell(
    'a4',
    'Dua tampilan halaman profil. Klik yang menurutmu lebih enak dibaca.',
    `<div class="two"><button class="vm" onclick="mcq('a4',0,this)"><div class="vmA"><b>HALO!! INI AKU</b><span>rajin ✿ jujur ✿ ${bidD().kl}</span><i style="right:12px;top:10px">★</i><i style="left:40%;bottom:8px">✦</i><i style="right:30%;bottom:20px">♥</i></div><b>Tampilan A</b></button><button class="vm" onclick="mcq('a4',1,this)"><div class="vmB"><small style="color:#64748b">${bidD().pos}</small><b>${bidD().nm}</b><div class="bx"><i></i><i></i><i></i></div></div><b>Tampilan B</b></button></div><div id="fb_a4"></div>`,
  );
function mcq(k, j, b) {
  const D = k == 'a1' ? A1 : A4,
    f = document.getElementById('fb_' + k);
  if (j == D.a) {
    b.parentNode.querySelectorAll('.op,.vm').forEach((x) => (x.disabled = true));
    b.classList.add('ok');
    f.innerHTML = win(k, D.ok);
  } else {
    b.classList.add('no');
    b.disabled = true;
    sfx('no');
    f.innerHTML = bad(D.w[j]);
  }
}

const A2O = ['Profil', 'Pendidikan dan pengalaman', 'Skill', 'Karya', 'Kontak'],
  A2S = [3, 0, 4, 1, 2];
SCR.a2 = () => {
  const q = R.a2 || (R.a2 = []);
  let fb = '';
  if (q.length == 5) {
    fb =
      q.join() == '0,1,2,3,4'
        ? win('a2', 'Urutannya pas: kenalan dulu, lihat bukti, lalu tahu cara menghubungi.')
        : bad(
            'Belum pas. Urutan yang umum: Profil, Pendidikan dan pengalaman, Skill, Karya, Kontak. Klik Ulangi untuk coba lagi.',
          );
  }
  return shell(
    'a2',
    'Klik kartu satu per satu, dari bagian pertama sampai terakhir.',
    `<div class="slot" aria-label="Urutanmu">${q.length ? q.map((x, j) => `<span class="tag">${j + 1}. ${A2O[x]}</span>`).join('') : '<span class="small" style="padding:0 4px">Urutanmu muncul di sini.</span>'}</div><div class="cards">${A2S.map((x) => `<button class="kc ${q.includes(x) ? 'on' : ''}" ${q.includes(x) || q.length == 5 ? 'disabled' : ''} onclick="R.a2.push(${x});${'go'}('a2')"><span class="o">${q.includes(x) ? q.indexOf(x) + 1 : ''}</span>${A2O[x]}</button>`).join('')}</div>${fb}`,
  );
};

// tiga berkas relevan mengikuti bidang yang diincar, B dan D tidak nyambung untuk bidang mana pun
const krD = () => {
  const k = bidD().k;
  return [
    ['A', k[0]],
    ['B', 'Piagam juara 1 turnamen Mobile Legends antarjurusan'],
    ['C', k[1]],
    ['D', 'Album foto liburan bareng teman sekelas'],
    ['E', k[2]],
  ];
};
SCR.a3 = () => {
  const p = R.a3 || (R.a3 = { pk: {}, done: 0 }),
    n = Object.values(p.pk).filter(Boolean).length;
  let fb = '';
  if (p.done)
    fb =
      p.pk.B && p.pk.D
        ? win(
            'a3',
            `Tepat. Piagam game dan album liburan tidak menunjukkan kemampuan yang dicari dari seorang ${bidD().pos}, jadi tidak perlu dimasukkan.`,
          )
        : bad(
            `Belum tepat. Jawabannya B dan D (yang hijau), karena keduanya tidak menunjukkan kemampuan seorang ${bidD().pos}. Tiga lainnya justru karya yang relevan. Klik Ulangi untuk coba lagi.`,
          );
  return shell(
    'a3',
    `Kamu melamar sebagai ${bidD().pos} dan punya lima berkas ini. Pilih dua yang paling tidak nyambung untuk dimasukkan.`,
    `${bidL()}<div class="cards">${krD().map((k) => {
      const on = p.pk[k[0]],
        bd = 'BD'.includes(k[0]);
      const c = p.done ? (bd ? 'ok' : on ? 'no' : '') : on ? 'on' : '';
      return `<button class="kc ${c}" ${p.done ? 'disabled' : ''} onclick="a3('${k[0]}')"><span class="o">${p.done ? (bd ? '✓' : on ? '✗' : '') : on ? '✓' : k[0]}</span>${k[1]}</button>`;
    }).join(
      '',
    )}</div><div class="row" style="margin-top:12px"><button class="btn sm" ${n != 2 || p.done ? 'disabled' : ''} onclick="R.a3.done=1;go('a3')">${I('chk')} Cek pilihanku</button><span class="small">${p.done ? '' : n + ' dari 2 dipilih'}</span></div>${fb}`,
  );
};
function a3(k) {
  const p = R.a3,
    n = Object.values(p.pk).filter(Boolean).length;
  if (!p.pk[k] && n >= 2) {
    toast('Cukup pilih dua. Batalkan salah satu dulu.', 'info');
    return;
  }
  p.pk[k] = !p.pk[k];
  go('a3');
}

const M5 = [
    ['Layout', 'Susunan posisi elemen agar rapi dan mudah dibaca'],
    ['Tipografi', 'Pemilihan jenis, ukuran, dan gaya huruf'],
    ['Kurasi', 'Memilih karya dan informasi yang paling relevan'],
    ['Template', 'Kerangka tampilan siap pakai di Canva'],
    ['Konsistensi', 'Gaya yang sama di semua halaman'],
  ],
  O5 = [3, 0, 4, 2, 1];
SCR.a5 = () => {
  const s = R.a5 || (R.a5 = { m: [], sel: null });
  return shell(
    'a5',
    'Klik satu istilah di kiri, lalu klik pengertiannya di kanan.',
    `<div class="mt"><div>${M5.map((x, j) => `<button class="${s.m.includes(j) ? 'ok' : s.sel === j ? 'on' : ''}" onclick="a5L(${j},this)">${x[0]}</button>`).join('')}</div><div>${O5.map((j) => `<button class="${s.m.includes(j) ? 'ok' : ''}" onclick="a5R(${j},this)">${M5[j][1]}</button>`).join('')}</div></div>${s.m.length == 5 ? win('a5', 'Semua pasangan cocok. Istilah-istilah ini bakal sering kamu temui saat praktik.') : `<div class="fb n">${I('info')}<span>${s.m.length} dari 5 pasangan cocok.</span></div>`}`,
  );
};
function a5L(j, b) {
  R.a5.sel = j;
  only(b, 'button');
}
function a5R(j, b) {
  const s = R.a5;
  if (s.sel == null) {
    toast('Pilih istilah di kolom kiri dulu.', 'info');
    return;
  }
  if (s.sel == j) {
    s.m.push(j);
    s.sel = null;
    sfx('up');
    go('a5');
  } else {
    b.classList.remove('no');
    void b.offsetWidth;
    b.classList.add('no');
    sfx('no');
    toast('Belum cocok. Coba pasangan lain.', 'x');
  }
}

const T6 = [
  [
    'Portofolio digital sama persis dengan CV.',
    0,
    'CV berisi ringkasan informasi, portofolio memperlihatkan bukti karya.',
  ],
  [
    'Semakin banyak karya dimasukkan, semakin baik.',
    0,
    'Pilih yang relevan dan terbaik. Tiga sampai enam karya sudah cukup.',
  ],
  [
    'Akses tautan portofolio sebaiknya "hanya lihat".',
    1,
    'Dengan akses hanya lihat, orang lain tidak bisa mengubah portofoliomu.',
  ],
  [
    'Memakai banyak jenis huruf bikin desain lebih menarik.',
    0,
    'Cukup satu atau dua jenis huruf supaya tampilan konsisten dan mudah dibaca.',
  ],
  [
    'Portofolio perlu dicek ulang sebelum dibagikan.',
    1,
    'Cek salah ketik, kualitas gambar, dan tautan supaya kesan pertamanya baik.',
  ],
];
SCR.a6 = () => {
  const s = R.a6 || (R.a6 = { i: 0, a: [] }),
    fin = s.i >= 5,
    sc = s.a.filter((v, j) => v == T6[j][1]).length;
  const dots = `<div class="dots">${T6.map((_, j) => `<i class="${j < s.a.length ? (s.a[j] == T6[j][1] ? 'ok' : 'no') : j == s.i ? 'on' : ''}"></i>`).join('')}</div>`;
  if (fin)
    return shell(
      'a6',
      'Benar atau salah?',
      `${dots}<div class="tfc"><p class="q">Skormu ${sc} dari 5</p><p class="small">${sc == 5 ? 'Sempurna, semuanya benar.' : 'Baca lagi penjelasan yang tadi salah. Kalau mau, klik Ulangi.'}</p></div>${win('a6', 'Aktivitas selesai. Salah kaprah yang paling sering sudah kamu kenali.')}`,
    );
  const x = T6[s.i],
    ans = s.a[s.i];
  return shell(
    'a6',
    'Benar atau salah?',
    `${dots}<div class="tfc"><span class="tag">Pernyataan ${s.i + 1} dari 5</span><p class="q">"${x[0]}"</p><div class="row" style="justify-content:center">${[
      ['Benar', 1],
      ['Salah', 0],
    ]
      .map(
        (b) =>
          `<button class="btn ${ans != null && b[1] == x[1] ? 'okb' : 'g'}" ${ans != null ? 'disabled' : ''} style="min-width:120px" onclick="a6(${b[1]})">${b[0]}</button>`,
      )
      .join(
        '',
      )}</div>${ans != null ? `<div class="fb ${ans == x[1] ? 'ok' : 'no'}">${I(ans == x[1] ? 'chk' : 'x')}<span><b>${ans == x[1] ? 'Tepat.' : 'Kurang tepat.'}</b> ${x[2]}</span></div><button class="btn" style="margin-top:12px" onclick="R.a6.i++;go('a6')">${s.i < 4 ? 'Pernyataan berikutnya' : 'Lihat skor'} ${I('arr')}</button>` : ''}</div>`,
  );
};
function a6(v) {
  R.a6.a[R.a6.i] = v;
  sfx(v == T6[R.a6.i][1] ? 'ok' : 'no');
  go('a6');
}

const S7 = [
    'Tentukan tujuan dan pilih template',
    'Masukkan profil, pendidikan, dan skill',
    'Unggah dan susun karya',
    'Rapikan layout, warna, dan huruf',
    'Periksa hasilnya',
    'Simpan atau bagikan',
  ],
  O7 = [3, 0, 5, 2, 4, 1];
SCR.a7 = () => {
  const o = R.a7 || (R.a7 = []);
  return shell(
    'a7',
    'Klik langkah sesuai urutan yang benar, dari yang pertama.',
    `<div class="slot">${o.length ? o.map((i, j) => `<span class="tag">${j + 1}. ${S7[i]}</span>`).join('') : '<span class="small" style="padding:0 4px">Langkah yang kamu pilih muncul di sini.</span>'}</div><div class="cards">${O7.filter(
      (i) => !o.includes(i),
    )
      .map((i) => `<button class="kc" onclick="a7(${i},this)"><span class="o"></span>${S7[i]}</button>`)
      .join(
        '',
      )}</div>${o.length == 6 ? win('a7', 'Urutannya benar. Alur ini yang akan kamu pakai di praktik.') : `<div class="fb n">${I('info')}<span>Cari langkah ke-${o.length + 1}.</span></div>`}`,
  );
};
function a7(i, b) {
  if (i == R.a7.length) {
    R.a7.push(i);
    sfx('up');
    go('a7');
  } else {
    b.classList.remove('no');
    void b.offsetWidth;
    b.classList.add('no');
    sfx('no');
    toast(`Itu belum langkah ke-${R.a7.length + 1}.`, 'x');
  }
}

/* ---------- praktik ---------- */
/* checklist pribadi di samping praktik, disimpan di S.pc */
const PCHK = [
  'Nama dan posisi yang dilamar kebaca jelas di sampul',
  'Ada kontak yang bisa dihubungi (email atau LinkedIn)',
  'Karya terkuat ada di urutan pertama',
  'Tiap karya ada judul, peranmu, dan hasilnya',
  'Udah dicek typo-nya, minimal sekali',
  'Tautan Canva udah diset bisa dilihat semua orang',
];
SCR.praktik = () => {
  const k = R.pk == null ? Math.min(prN(), 3) : R.pk,
    p = PR[k],
    all = prN() == 4;
  return `<div class="prak ${R.pm == 'sim' ? 'one' : ''}"><article class="card pane"><div class="ph"><span class="tag">Praktik · ${prN()} dari 4 langkah</span><h2>Bikin portofoliomu di Canva</h2><p>${R.pm == 'sim' ? 'Atur di sini, hasilnya langsung kelihatan.' : 'Buka Canva di tab lain, kerjakan langkahnya, lalu centang di sini.'}</p></div><div class="pb scroll">${pmSeg()}${
    R.pm == 'sim'
      ? simH()
      : `<div class="steps">${PR.map((s, j) => `<button class="${j == k ? 'on' : ''} ${S.pr[j] ? 'ok' : ''}" onclick="R.pk=${j};go('praktik')"><span>${S.pr[j] ? '✓' : j + 1}</span>${s.t}</button>`).join('')}</div>
 <h3 class="pp" style="font-size:19px">${k + 1}. ${p.t}</h3><p class="small">${p.d}</p><ul class="do">${p.l.map((x, j) => `<li><span>${j + 1}</span>${x}</li>`).join('')}</ul>${k == 1 || k == 2 ? `<button class="btn g sm" style="margin-bottom:12px" onclick="sheet('bahan')">${I('copy')} Salin dari tugas materimu</button>` : ''}<button class="tick ${S.pr[k] ? 'on' : ''}" onclick="tick(${k})"><span class="bx">${I('chk')}</span>${S.pr[k] ? 'Langkah ini sudah selesai' : 'Tandai langkah ini selesai'}</button>
 ${all ? `<div class="fb ok">${I('chk')}<span>Keren, portofoliomu sudah jadi. Post-test sudah terbuka.</span></div>` : ''}`
  }</div>
 <div class="pf">${R.pm == 'sim' ? `<span></span><button class="btn" onclick="R.pm='steps';go('praktik',0,'b')">${I('task')} Lanjut ke langkah di Canva</button>` : `<button class="btn g" ${k == 0 ? 'disabled' : ''} onclick="R.pk=${k - 1};go('praktik')">${I('bk')}<span class="lbl">Sebelumnya</span></button>${all ? `<button class="btn" onclick="go('evaluasi')">Ke post-test ${I('arr')}</button>` : `<button class="btn g" ${k == 3 ? 'disabled' : ''} onclick="R.pk=${k + 1};go('praktik')"><span class="lbl">Berikutnya</span>${I('arr')}</button>`}`}</div></article>
 <aside class="card pside"><a class="btn" href="https://www.canva.com" target="_blank" rel="noopener">${I('ext')} Buka Canva</a><button class="btn g" onclick="sheet('bahan')">${I('copy')} Bahanku</button><button class="btn g" onclick="sheet('vid')">${I('play')} Tutorial</button><button class="btn g" onclick="sheet('book')">${I('doc')} Contoh jadi</button><button class="btn g" onclick="sheet('tpl')">${I('grid')} Gaya template</button><button class="btn g" onclick="sheet('ai')">${I('chat')} Tanya Kak Folio</button><div class="hide-m" style="width:100%"><p class="small" style="margin:8px 0 6px">Tautan portofoliomu (opsional)</p><input class="inp" placeholder="https://www.canva.com/design/..." value="${esc(S.link)}" oninput="S.link=this.value.trim();save()" aria-label="Tautan portofolio"></div>${pcH('hide-m')}</aside></div>`;
};
function tick(k) {
  S.pr[k] = !S.pr[k];
  save();
  if (S.pr[k]) {
    sfx('ok');
    if (prN() == 4) {
      conf();
      toast('Praktik beres. Post-test udah kebuka.', 'chk');
    } else {
      const nx = PR.findIndex((_, j) => !S.pr[j]);
      R.pk = nx < 0 ? k : nx;
    }
  }
  go('praktik');
}

/* ---------- pre-test dan post-test ----------
   Kedua tes memakai soal QZ yang sama. Jawaban disimpan per nomor soal bank (indeks pilihan asli), jadi urutan yang diacak
   di post-test tidak berpengaruh. S.pre.a = jawaban pre-test (disimpan tiap soal, bisa dilanjutkan).
   S.ev: best = nilai terbaik, f = nilai percobaan pertama (dibandingkan dengan pre-test), a = jawaban percobaan terbaik,
   w = percobaan yang belum selesai {i posisi, a jawaban, o urutan soal, x urutan pilihan}. */
const qHit = (a, j) => Array.isArray(a) && a[j] === QZ[j][2];
const qPct = (a) => Math.round((QZ.filter((_, j) => qHit(a, j)).length / QZ.length) * 100);
const qMn = (m) => QZ.filter((q) => q[3] == m).length;
// jumlah soal benar untuk materi m, null kalau jawabannya tidak tersimpan (data lama)
const qMt = (a, m) => (Array.isArray(a) && a.length == QZ.length ? QZ.filter((q, j) => q[3] == m && qHit(a, j)).length : null);
const preMt = (m) => (S.pre.done ? qMt(S.pre.a, m) : null);
const koma = (n, d = 1) => n.toFixed(d).replace('.', ',');
const qzRing = (sc, warna) =>
  `<div class="bring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="var(--pl)"/><circle cx="60" cy="60" r="52" stroke="${warna}" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="${326.7 * (1 - sc / 100)}"/></svg><div class="v"><div>${sc}<small>dari 100</small></div></div></div>`;
// halaman pembuka tes: x = {tag, h, p, k: tiga kotak, tip, btn, on}
const qzIn = (x) =>
  `<article class="card pane"><div class="ph"><span class="tag">${I(x.ic)} ${x.tag}</span><h2>${x.h}</h2><p>${x.p}</p></div><div class="pb scroll"><div class="prei">${x.k
    .map((c, k) => `<div style="--k:${k}"><span>${I(c[0])}</span><b>${c[1]}</b><small>${c[2]}</small></div>`)
    .join('')}</div><div class="pre3d" aria-hidden="true"><div class="p3s"><div class="p3c c1"><i>A</i><i>B</i><i class="ok">C</i><i>D</i></div><div class="p3c c2"><i>A</i><i class="ok">B</i><i>C</i><i>D</i></div><div class="p3c c3"><b>?</b></div></div><span class="p3o o1"></span><span class="p3o o2"></span><span class="p3o o3"></span></div><p class="pretip">${x.tip}</p></div><div class="pf"><button class="btn shim" onclick="${x.on}">${x.btn} ${I('arr')}</button></div></article>`;
// nilai percobaan pertama; data lama belum menyimpannya, jadi pakai nilai terbaik
const evF = () => S.ev.f ?? S.ev.best;
/* perbandingan pre-test dan post-test, dengan N-gain Hake (1998): kenaikan dibagi jarak dari nilai awal ke 100 */
function cmpH() {
  const a = S.pre.sc,
    b = evF();
  if (a == null || b == null) return '';
  const d = b - a,
    g = a < 100 ? d / (100 - a) : null;
  const t =
    g == null
      ? 'Pre-test-mu sudah 100, jadi tidak ada lagi yang bisa naik.'
      : d < 0
        ? 'Nilainya turun. Baca lagi materi yang masih kurang, lalu coba lagi.'
        : d == 0
          ? 'Nilainya sama. Baca lagi materi yang masih kurang, lalu coba lagi.'
          : `N-gain ${koma(g, 2)} (${g >= 0.7 ? 'tinggi' : g >= 0.3 ? 'sedang' : 'rendah'}). Artinya kamu sudah mengejar ${Math.round(g * 100)}% dari jarak ke nilai 100.`;
  return `<div class="cmpx"><div><small>Pre-test</small><b>${a}</b></div><span class="cmpa">${I('arr')}</span><div><small>${S.ev.f != null && S.ev.tries > 1 ? 'Post-test pertama' : 'Post-test'}</small><b>${b}</b></div><div class="cmpd ${d > 0 ? 'up' : d < 0 ? 'dn' : ''}"><b>${d > 0 ? '+' : ''}${d}</b><small>${d > 0 ? 'poin naik' : d < 0 ? 'poin turun' : 'sama'}</small></div><p class="cmpt">${t}</p></div>`;
}
function shf(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
const evNew = () => ({ i: 0, a: [], o: shf(QZ.map((_, j) => j)), x: QZ.map((q) => shf(q[1].map((_, k) => k))) });
// percobaan tersimpan dipakai hanya kalau bentuknya utuh
function evW() {
  const w = S.ev.w,
    urut = (a, n) => Array.isArray(a) && a.length == n && [...a].sort((x, y) => x - y).every((v, k) => v === k);
  return w && Array.isArray(w.a) && w.i >= 0 && w.i < QZ.length && urut(w.o, QZ.length) && Array.isArray(w.x) && w.x.length == QZ.length && w.x.every((x, j) => urut(x, QZ[j][1].length)) ? w : null;
}
const evJ = (e, i = e.i) => (e.o ? e.o[i] : i); // nomor soal bank di posisi i
const evB = (e) => {
  const r = QZ.map(() => null);
  QZ.forEach((_, i) => e.a[i] != null && (r[evJ(e, i)] = e.a[i]));
  return r;
};
function evGo(baru) {
  R.ev = (!baru && evW()) || evNew();
  go('evaluasi', 0, 'f');
}
SCR.evaluasi = () => {
  const e = R.ev;
  if (!e) return S.ev.tries && !evW() ? evRes() : evIn();
  if (e.i >= QZ.length) return evRes(e);
  const j = evJ(e),
    q = QZ[j],
    a = e.a[e.i],
    last = e.i == QZ.length - 1;
  return `<article class="card pane"><div class="ph"><div class="row" style="justify-content:space-between"><span class="tag">Post-test · Soal ${e.i + 1} dari ${QZ.length}</span>${S.ev.best != null ? `<span class="small">Nilai terbaik: ${S.ev.best}</span>` : ''}</div><div class="qbar" style="margin-top:12px"><i style="width:${(e.i / QZ.length) * 100}%"></i></div></div><div class="pb scroll"><p class="q">${q[0]}</p><div class="opts">${(e.x ? e.x[j] : q[1].map((_, k) => k)).map((k, n) => `<button class="op ${a != null ? (k == q[2] ? 'ok' : k == a ? 'no' : '') : ''}" ${a != null ? 'disabled' : ''} onclick="evA(${k})"><span class="l">${'ABCD'[n]}</span><span>${q[1][k]}</span></button>`).join('')}</div>${a != null ? `<div class="fb ${a == q[2] ? 'ok' : 'no'}">${I(a == q[2] ? 'chk' : 'x')}<span><b>${a == q[2] ? 'Benar.' : 'Kurang tepat.'}</b> ${q[4]}</span></div>` : ''}</div><div class="pf"><span></span><button class="btn" ${a == null ? 'disabled' : ''} onclick="${last ? "loadBtn(this,evN,'Menghitung nilai...')" : 'evN()'}">${last ? 'Lihat hasil' : 'Soal berikutnya'} ${I('arr')}</button></div></article>`;
};
function evIn() {
  const w = evW(),
    n = w ? w.a.filter((v) => v != null).length : 0;
  return qzIn({
    ic: 'flag',
    tag: 'Setelah praktik',
    h: 'Post-test',
    p: 'Soalnya sama dengan pre-test, urutannya saja yang diacak.',
    k: [
      ['task', `${QZ.length} soal`, 'Dua soal untuk tiap materi'],
      ['flag', 'Sekitar 10 menit', 'Nggak ada batas waktu'],
      ['chk', 'Ada pembahasan', 'Muncul setelah kamu jawab'],
    ],
    tip: 'Nilai 70 ke atas bisa ambil sertifikat. Boleh diulang, tapi yang dibandingkan sama pre-test cuma percobaan pertama.',
    btn: n ? `Lanjut dari soal ${w.i + 1}` : 'Mulai post-test',
    on: 'evGo()',
  });
}
// hasil: e = percobaan yang baru selesai, kosong = percobaan terbaik yang tersimpan
function evRes(e) {
  const A = e ? evB(e) : S.ev.a,
    sc = e ? evSc(e) : S.ev.best,
    wrong = Array.isArray(A) && A.length == QZ.length ? QZ.map((_, j) => j).filter((j) => !qHit(A, j)) : [],
    mt = [...new Set(wrong.map((j) => QZ[j][3]))];
  return `<article class="card pane"><div class="pb scroll"><div class="res" style="padding:10px 0">${qzRing(sc, sc >= 70 ? 'var(--ok)' : 'var(--p)')}<div><h2 data-type class="pp" style="color:var(--pd);font-size:clamp(20px,2.6vw,26px)">${sc >= 85 ? 'Mantap, hampir semua benar.' : sc >= 70 ? 'Bagus, sebagian besar sudah kamu pahami.' : 'Lumayan. Ada beberapa bagian yang perlu dibaca lagi.'}</h2><p style="color:var(--mute);margin-top:6px">Nilai terbaik ${S.ev.best} · percobaan ke-${S.ev.tries}</p>${cmpH()}${sc >= 70 ? `<button class="btn sm" style="margin-top:12px" onclick="sheet('cert')">${I('award')} Ambil sertifikatmu</button>` : ''}${mt.length ? `<p style="margin-top:12px;font-weight:600">Coba baca ulang:</p><div class="chips">${mt.map((m) => `<button class="chip" onclick="go('materi',${m})">Materi ${m + 1}: ${M[m].t}</button>`).join('')}</div>` : ''}</div></div>${wrong.length ? `<p class="kh">Bahas lagi soal yang belum tepat</p><div class="rvl">${wrong.map((j) => `<details class="rvq"><summary><span>${QZ[j][0]}</span>${I('dn')}</summary><div>${A[j] != null ? `<p class="rvn">${I('x')}<span><b>Jawabanmu:</b> ${QZ[j][1][A[j]] || '-'}</span></p>` : ''}<p class="rvy">${I('chk')}<span><b>Yang tepat:</b> ${QZ[j][1][QZ[j][2]]}</span></p><p>${QZ[j][4]}</p></div></details>`).join('')}</div>` : ''}</div><div class="pf"><button class="btn g" onclick="evGo(1)">${I('rst')}<span class="lbl">Coba lagi</span></button><button class="btn" onclick="go('refleksi')">Ke refleksi ${I('arr')}</button></div></article>`;
}
const evSc = (e) => qPct(evB(e));
function evA(k) {
  const e = R.ev;
  e.a[e.i] = k;
  if (e.o) S.ev.w = e;
  save();
  sfx(k == QZ[evJ(e)][2] ? 'ok' : 'no');
  go('evaluasi');
}
function evN() {
  const e = R.ev;
  e.i++;
  if (e.i >= QZ.length) {
    const sc = evSc(e);
    if (!S.ev.tries) S.ev.f = sc;
    S.ev.tries++;
    if (S.ev.best == null || sc >= S.ev.best) S.ev.a = evB(e);
    S.ev.best = Math.max(S.ev.best ?? 0, sc);
    S.ev.w = null;
    save();
    if (sc >= 70) {
      conf();
      sfx('ok');
    }
  } else save();
  go('evaluasi', 0, 'f');
}

/* ---------- refleksi ---------- */
SCR.refleksi =
  () => `<article class="card pane"><div class="ph"><span class="tag">Refleksi</span><h2>Sekarang giliran kamu menilai diri sendiri</h2><p>Tulis apa adanya, nggak ada jawaban salah.</p></div><div class="pb scroll">${RQ.map((q, j) => `<p style="font-weight:600;margin:${j ? '16px' : '0'} 0 8px">${j + 1}. ${q}</p><textarea class="inp" maxlength="500" placeholder="Tulis di sini..." aria-label="Jawaban ${j + 1}" oninput="S.rf.t${j}=this.value;save();document.getElementById('c${j}').textContent=this.value.length+'/500';rfChk()">${esc(S.rf['t' + j])}</textarea><div class="small" style="text-align:right" id="c${j}">${S.rf['t' + j].length}/500</div>`).join('')}
 <p style="font-weight:600;margin:14px 0 4px">3. Kalau dinilai 1 sampai 4, portofoliomu sekarang ada di angka berapa?</p>${rbR(S.rf.r, 'rfR')}</div>
 <div class="pf"><span class="small" id="rfh"></span><button class="btn" id="rfb" onclick="if(rfOk())morph(this,rfDone)">Simpan dan selesai ${I('chk')}</button></div></article>`;
AFT.refleksi = () => rfChk();
AFT.praktik = () => {
  if (R.pm == 'sim') simU();
};
function rfR(j, v, b) {
  S.rf.r[j] = v;
  save();
  rbU(j, v, b);
  rfChk();
}
const rfOk = () => S.rf.t0.trim().length >= 5 && S.rf.t1.trim().length >= 5 && Object.keys(S.rf.r).length == 3;
function rfChk() {
  const b = document.getElementById('rfb'),
    h = document.getElementById('rfh');
  if (!b) return;
  b.disabled = !rfOk();
  h.textContent = rfOk() ? '' : 'Isi semuanya dulu ya.';
}
function rfDone() {
  if (!rfOk()) return;
  const f = !S.rf.done;
  S.rf.done = 1;
  save();
  sfx('ok');
  if (f) conf();
  go('rapor', 0, 'f');
}

/* ---------- rapor ---------- */
SCR.rapor = () => {
  const p = pct(),
    r = S.rf.r,
    avg = Object.keys(r).length == 3 ? ((r[0] + r[1] + r[2]) / 3).toFixed(1) : '-';
  return `<article class="card pane"><div class="pb scroll"><div class="res" style="padding:8px 0 18px"><div class="bring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="var(--pl)"/><circle cx="60" cy="60" r="52" stroke="${p >= 100 ? 'var(--ok)' : 'var(--p)'}" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="${326.7 * (1 - p / 100)}"/></svg><div class="v"><div>${p}%<small>progres</small></div></div></div><div><span class="tag">${I('star')} Rapor belajar</span><h2 data-cine class="pp" style="color:var(--pd);margin-top:8px;font-size:clamp(20px,2.8vw,28px)">${p >= 100 ? `Selesai${S.name ? ', ' + esc(S.name) : ''}. Portofoliomu siap dipakai melamar.` : 'Rapor sementara. Masih ada bagian yang belum selesai.'}</h2><p style="color:var(--mute);margin-top:6px">${p >= 100 ? 'Jangan lupa perbarui portofoliomu setiap ada karya baru.' : ''}</p></div></div>
 <div class="stats">${[
   ['Materi', mN() + '/8', mN() == 8],
   ['Aktivitas', aN() + '/7', aN() == 7],
   ['Praktik', prN() + '/4', prN() == 4],
   ['Pre-test', S.pre.sc ?? '-', S.pre.sc != null],
   ['Post-test', S.ev.best ?? '-', S.ev.best >= 70],
   ['Nilai diri', avg, !!S.rf.done],
 ]
   .map((x) => `<div class="st ${x[2] ? 'ok' : ''}"><b>${x[1]}</b><small>${x[0]}</small></div>`)
   .join('')}</div>
 ${/^https?:\/\//.test(S.link) ? `<p style="margin-top:14px" class="small">Tautan portofoliomu: <a href="${esc(S.link)}" target="_blank" rel="noopener">${esc(S.link)}</a></p>` : ''}
 ${cmpH()}${rpT()}${S.rf.t1 ? `<div class="say" style="margin-top:14px"><b>Rencana perbaikanmu:</b> ${esc(S.rf.t1)}</div>` : ''}<div class="rpx"><button class="rpb" onclick="sheet('cert')">${I('award')}<b>Sertifikat</b><small>${S.ev.best >= 70 ? 'Siap diunduh' : 'Nilai post-test min. 70'}</small></button><button class="rpb" onclick="go('konsep')">${I('net')}<b>Peta konsep</b><small>Rangkuman 8 materi</small></button><button class="rpb" onclick="sheet('book')">${I('doc')}<b>Contoh portofolio</b><small>Bandingkan sama punyamu</small></button></div><p style="font-weight:600;margin:16px 0 8px">Lencana (${bdN()} dari ${BD.length})</p>${bdGrid()}</div>
 <div class="pf"><button class="btn g" onclick="sheet('reset')">${I('rst')}<span class="lbl">Mulai dari awal</span></button><div class="row"><button class="btn g" onclick="sheet('survey')">${I('star')}<span class="lbl">Beri penilaian</span></button><button class="btn g" onclick="loadBtn(this,copyR,'Menyalin...',1)">${I('copy')}<span class="lbl">Salin ringkasan</span></button><button class="btn" onclick="go('home',0,'b')">${I('home')} Beranda</button></div></div></article>`;
};
/* hasil per materi: pre-test dan post-test 2 soal, formatif 3 soal (dihitung yang benar di percobaan pertama) */
function rpT() {
  const P = S.pre.done ? S.pre.a : null,
    c = (v, n) => (v == null ? '<td class="nil">-</td>' : `<td class="${v == n ? 'ok' : v == 0 ? 'lo' : ''}">${v}/${n}</td>`);
  return `<p style="font-weight:600;margin:16px 0 8px">Hasil per materi</p><table class="rpt"><thead><tr><th scope="col">Materi</th><th scope="col">Pre-test</th><th scope="col">Formatif</th><th scope="col">Post-test</th></tr></thead><tbody>${M.map(
    (m, i) =>
      `<tr><th scope="row"><button class="link" onclick="go('materi',${i})">${i + 1}. ${m.t}</button></th>${c(qMt(P, i), qMn(i))}${c(S.fq && S.fq[i] && fqs(i).every((_, j) => S.fq[i][j]) ? fqSc(i) : null, fqs(i).length)}${c(qMt(S.ev.a, i), qMn(i))}</tr>`,
  ).join('')}</tbody></table><p class="small" style="margin-top:6px">Formatif dihitung dari jawaban pertamamu. Klik nama materi buat baca ulang.</p>`;
}
function copyR() {
  const f1 = evF(),
    g = S.pre.sc != null && f1 != null && S.pre.sc < 100 ? (f1 - S.pre.sc) / (100 - S.pre.sc) : null;
  const t = `Rapor belajar FolioKit${S.name ? ' - ' + S.name : ''}\nMateri ${mN()}/8, Aktivitas ${aN()}/7, Praktik ${prN()}/4\nPre-test ${S.pre.sc ?? '-'}, Post-test ${f1 ?? '-'}${S.ev.best > f1 ? ` (terbaik ${S.ev.best})` : ''}${g != null ? `, N-gain ${koma(g, 2)}` : ''}\nProgres ${pct()}%${S.link ? '\nPortofolio: ' + S.link : ''}`;
  const f = () => toast('Browser ini nggak bisa nyalin otomatis. Salin manual aja ya.', 'x');
  try {
    navigator.clipboard.writeText(t).then(() => toast('Ringkasan disalin.', 'chk'), f);
  } catch (e) {
    f();
  }
}

/* ---------- panel ---------- */
function sheet(k) {
  const sh = document.getElementById('sh'),
    b = document.getElementById('shb');
  sh.classList.toggle('mid', k != 'menu' && k != 'mlist' && k != 'acc');
  sh.classList.toggle(
    'xwide',
    k == 'nama' || k == 'owner' || k == 'intro' || k == 'book' || k == 'cert' || k == 'tpl' || k == 'aicek',
  );
  sh.classList.toggle('aish', k == 'ai');
  // jendela menu tampil sebagai laci yang geser dari kiri (menu utama di HP, pencarian di laptop)
  // menu, profil, dan daftar materi tampil sebagai laci dari kiri supaya nyambung dengan sidebar kiri
  sh.classList.toggle('drawer', k == 'menu' || k == 'acc' || k == 'mlist');
  sh.classList.toggle('radial', k == 'radial');
  if (k != 'owner' && OWU) {
    OWU();
    OWU = null;
  }
  sh.classList.toggle('wide', k == 'badges');
  const SH = {
    menu: [
      'Menu',
      () => {
        const mi = (ic, t, on, sm, lk) =>
          `<button class="mi ${lk ? 'lk' : ''}" onclick="${on}"><span class="ic">${I(lk ? 'lock' : ic)}</span><b>${t}</b>${sm ? `<small>${lk ? 'Terkunci' : sm}</small>` : lk ? '<small>Terkunci</small>' : ''}</button>`;
        const nav = [
          ['home', 'Beranda', 'home', ''],
          ['bulb', 'Pre-test', 'pre', S.pre.done ? 'Nilai ' + S.pre.sc : ''],
          ['book', 'Materi', 'materi', `${mN()}/8`],
          ['task', 'Aktivitas', 'akt', `${aN()}/7`],
          ['lap', 'Praktik', 'praktik', `${prN()}/4`],
          ['flag', 'Post-test', 'evaluasi', S.ev.best != null ? 'Nilai ' + S.ev.best : ''],
          ['ref', 'Refleksi', 'refleksi', S.rf.done ? 'Selesai' : ''],
          ['star', 'Rapor', 'rapor', ''],
        ]
          .map((x) => mi(x[0], x[1], x[2] == 'materi' ? "go('materi',firstM())" : `go('${x[2]}')`, x[3], lock(x[2], 0)))
          .join('');
        const help =
          mi('chat', 'Tanya Kak Folio', "sheet('ai')", 'Tanya jawab') +
          mi('doc', 'Contoh portofolio jadi', "sheet('book')", '8 halaman') +
          mi('grid', 'Gaya template Canva', "sheet('tpl')", '3 gaya') +
          (lock('konsep') ? '' : mi('net', 'Peta konsep', "go('konsep')", 'Rangkuman')) +
          (S.ev.best >= 70 ? mi('award', 'Sertifikat', "sheet('cert')", 'Siap diunduh') : '') +
          mi('doc', 'Sumber materi', "sheet('src')", REFS.length + VIDS().length + ' rujukan');
        const etc =
          mi('out', 'Halaman awal', "go('welcome',0,'b')", '') +
          mi(
            'info',
            'Ulangi tur panduan',
            "closeSh();setTimeout(()=>tourStart(cur.r=='materi'?'materi':'home',1),350)",
            '',
          ) +
          mi('star', 'Beri penilaian', "sheet('survey')", S.sv && S.sv.at ? 'Terkirim' : '1 menit') +
          (ROLE.edit ? mi('eye', 'Mode pratinjau', "sheet('prev')", S.prev ? 'Aktif' : 'Untuk penguji') : '') +
          mi('gear', 'Pengaturan', "sheet('set')", 'Teks, animasi, suara') +
          mi('target', 'Tentang', "sheet('about')", '') +
          mi('rst', 'Mulai dari awal', "sheet('reset')", '');
        return (
          `<label class="msr">${I('search')}<input id="msq" type="search" placeholder="Cari materi atau pertanyaan..." autocomplete="off" oninput="mSearch(this.value)" aria-label="Cari"></label><div id="msres" hidden></div><div id="mlist0">` +
          (ROLE.owner
            ? `<button class="mi own" onclick="sheet('owner')"><span class="ic">${I('crown')}</span><b>Panel pemilik</b><small>Khusus kamu</small></button>`
            : '') +
          `<p class="mgh">Belajar</p>${nav}<p class="mgh">Studio</p>${mi('spark', 'Bikin portofolio sendiri', "go('studio')", 'Studio')}${mi('copy', 'Bahan portofoliomu', "sheet('bahan')", 'Dari tugas')}<p class="mgh">Bantuan</p>${help}<p class="mgh">Lainnya</p><div class="mgo">${etc}</div></div>`
        );
      },
    ],
    acc: ['Profil', accSheet],
    bid: ['Bidang yang kamu incar', bidSheet],
    bahan: ['Bahan portofoliomu', bahanSheet],
    nama: ['Sebelum mulai', nameSheet],
    ai: ['Tanya Kak Folio', aiSheet],
    cert: ['Sertifikat', certSheet],
    tpl: ['Gaya template Canva', tplSheet],
    intro: ['Video intro', introSheet],
    owner: ['Panel pemilik', ownSheet],
    survey: ['Beri penilaian', svSheet],
    prev: [
      'Mode pratinjau',
      () =>
        `<p>${S.prev ? 'Mode pratinjau sedang aktif. Semua bagian terbuka tanpa harus menyelesaikan materi dulu.' : 'Mode ini membuka semua bagian sekaligus, cocok untuk dosen atau penguji yang ingin melihat isi course dengan cepat.'}</p><p class="small" style="margin-top:8px">Progres belajar tidak berubah. Kunci akan kembali seperti biasa setelah mode ini dimatikan.</p><div class="row" style="margin-top:16px;justify-content:flex-end">${S.prev ? `<button class="btn g" onclick="closeSh()">Tutup</button><button class="btn" onclick="prevOff()">Matikan pratinjau</button>` : `<button class="btn g" onclick="closeSh()">Batal</button><button class="btn" onclick="prevOn(1)">${I('eye')} Buka semua bagian</button>`}</div>`,
    ],
    badges: [
      'Lencana',
      () => `<p class="small" style="margin-bottom:10px">${bdN()} dari ${BD.length} lencana terbuka.</p>${bdGrid()}`,
    ],
    mlist: ['Peta materi', () => `<div class="mapb">${mapInner(cur.r == 'materi' ? cur.i : firstM())}</div>`],
    book: ['Contoh portofolio jadi', bookH],
    goal: [
      'Tujuan belajar',
      () =>
        `<p class="small" style="margin-bottom:6px">Setelah selesai, kamu bisa:</p>${GOAL.map((x, j) => `<div class="goal"><span>${j + 1}</span><div><p>${x[0]}</p><p class="small">${x[1]}</p></div></div>`).join('')}<p class="small" style="margin-top:10px">Tiap tujuan diukur lewat pre-test, evaluasi formatif, dan post-test. Hasil akhirnya: satu portofolio digital buatanmu sendiri.</p>`,
    ],
    how: [
      'Cara pakai',
      () =>
        [
          ['bulb', 'Pre-test', `${QZ.length} soal buat tahu titik awalmu. Nggak ada nilai lulus.`],
          ['book', '8 materi', 'Isi, landasan teori, latihan, evaluasi formatif, lalu tugas kecil buat portofoliomu. Bisa per slide (Cerita) atau sekaligus (Ringkasan).'],
          ['task', '7 aktivitas', 'Terbuka setelah 8 materi selesai. Boleh diulang.'],
          ['lap', 'Praktik di Canva', '4 langkah sambil membuka Canva di tab lain. Bahannya diambil dari tugas materimu.'],
          ['flag', 'Post-test', 'Soalnya sama dengan pre-test, jadi kelihatan kamu naik berapa.'],
          ['ref', 'Refleksi dan rapor', 'Nilai portofoliomu sendiri, lalu lihat hasil tiap materi dan ambil sertifikat.'],
        ]
          .map(
            (x) =>
              `<div class="goal"><span>${I(x[0])}</span><div><b>${x[1]}</b><p class="small">${x[2]}</p></div></div>`,
          )
          .join('') + ``,
    ],
    src: ['Sumber materi', srcSheet],
    set: ['Pengaturan', setSheet],
    radial: ['Menu', radSheet],
    about: [
      'Tentang',
      () =>
        `<div class="team">${TEAM.map((x) => `<div><span class="av">${x[0][0]}</span><b>${x[0]}</b>${x[1]}</div>`).join('')}</div><div class="kv"><b>Judul</b><span>Pembelajaran Pembuatan Portofolio Digital Menggunakan Canva bagi Fresh Graduate</span><b>Jenis</b><span>Multimedia pembelajaran interaktif</span><b>Mata kuliah</b><span>Pengembangan Multimedia Pembelajaran</span><b>Prodi</b><span>Teknologi Pendidikan, Universitas Negeri Jakarta</span><b>Model</b><span>Hannafin and Peck</span></div><p style="font-weight:600;font-size:14px;margin-bottom:4px">Rujukan</p><div class="refs">${REFS.map((r) => `<a href="${r[1]}" target="_blank" rel="noopener">${r[0]}</a>`).join('')}</div>${ROLE.edit ? `<div class="sep"></div><button class="mi" onclick="sheet('prev')"><span class="ic">${I('eye')}</span><b>Mode pratinjau</b><small>${S.prev ? 'Aktif' : 'Mati'}</small></button>` : ''}`,
    ],
    vid: [
      'Tutorial membuat portofolio',
      () => ytB('lqKBnNoWVVU', 'Tutorial Lengkap Membuat Portofolio Digital dengan Canva'),
    ],
    vplay: [
      'Video materi',
      () =>
        (VSEL ? ytB(VSEL[0], VSEL[1]) : '') +
        `<button class="link" style="margin-top:10px" onclick="sheet('src')">${I('arr')} Kembali ke sumber materi</button>`,
    ],
    reset: [
      'Mulai dari awal?',
      () =>
        `<p>Semua progres, jawaban, dan refleksi akun ini di browser ini akan dihapus. Ini tidak bisa dibatalkan.</p><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" onclick="closeSh()">Batal</button><button class="btn" style="background:var(--no)" onclick="doReset()">Ya, hapus</button></div>`,
    ],
  };
  // jendela yang sudah dihapus (misalnya cek portofolio AI) diarahkan ke Kak Folio
  if (!SH[k]) k = 'ai';
  document.getElementById('sht').textContent = SH[k][0];
  b.innerHTML = SH[k][1]();
  b.scrollTop = 0;
  document.getElementById('ov').classList.add('on');
  sh.classList.add('on');
  setTimeout(() => {
    const f = sh.querySelector('.shh .ib');
    if (f) f.focus({ preventScroll: true });
  }, 50);
}
function closeSh() {
  const sh = document.getElementById('sh');
  if (!sh.classList.contains('on')) return;
  sh.querySelectorAll('video').forEach((v) => {
    try {
      v.pause();
    } catch (e) {}
  });
  // intro animasi: hentikan jam dan semua animasinya supaya tidak jalan di belakang
  if (IV) {
    clearInterval(IV.id);
    IV.root.classList.add('ivpz');
    IV = null;
    ivaStop();
  }
  if (OWU) {
    OWU();
    OWU = null;
  }
  unload(sh);
  sh.classList.remove('on');
  document.getElementById('ov').classList.remove('on');
}
function doReset() {
  ls.r(KEY + ':' + UID);
  loadUser('guest');
  Object.keys(R).forEach((k) => delete R[k]);
  Object.assign(CV, { sel: null, edit: null, hist: [], fut: [] });
  closeSh();
  toast('Progres udah dihapus.', 'rst');
  go('welcome', 0, 'b');
}

/* ===== Efek interaksi ===== */
function salam() {
  const h = new Date().getHours();
  return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam';
}
function mprog() {
  const all = document.querySelectorAll('#pb .acc'),
    n = document.querySelectorAll('#pb .acc.seen').length,
    i = document.getElementById('mpi'),
    t = document.getElementById('mpt');
  if (!i || !all.length) return;
  i.style.width = Math.round((n / all.length) * 100) + '%';
  t.textContent = n >= all.length ? 'Semua bagian sudah kamu buka' : `${n} dari ${all.length} bagian dibuka`;
}
const RM = matchMedia('(prefers-reduced-motion:reduce)'),
  HOV = matchMedia('(hover:hover) and (pointer:fine)');
/* transisi antarlayar dengan View Transitions (kalau browser mendukung) */
{
  const go0 = go;
  go = function (r, i = 0, dir) {
    const same = r == cur.r && i == cur.i;
    if (!cur.r || lock(r, i) || same || RM.matches || document.getElementById('splash')) return go0(r, i, dir);
    if (txBusy) {
      txPend = [r, i, dir];
      return;
    }
    txGo(() => go0(r, i, dir));
  };
}
/* efek riak saat diklik */
document.addEventListener(
  'pointerdown',
  (e) => {
    const el = e.target.closest(
      '.btn,.at,.stg,.op,.kc,.chip,.mi,.ri,.ah,.tick,.vm,.pv,.tl button,.steps button,.mt button',
    );
    if (!el || el.disabled) return;
    el.classList.add('rp');
    const r = el.getBoundingClientRect(),
      d = Math.max(r.width, r.height) * 2.2,
      sp = document.createElement('span');
    sp.className = 'rpl';
    sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    el.appendChild(sp);
    setTimeout(() => sp.remove(), 650);
  },
  { passive: true },
);
/* kartu sedikit miring dan bercahaya mengikuti kursor */
function fx() {
  if (!HOV.matches || RM.matches || document.documentElement.classList.contains('lite')) return; // kartu miring dilewati di perangkat lemah
  document.querySelectorAll('.at,.stg,.pv,.vm,.qki,.nextc,.kc,.op').forEach((el) => {
    if (el._fx) return;
    el._fx = 1;
    el.classList.add('tilt', 'glow');
    // dihitung paling banyak sekali per frame: mouse bisa mengirim 125-1000 gerakan per detik,
    // dan tiap baca posisi + tulis gaya memaksa browser menghitung ulang
    let ev = null,
      raf = 0,
      box = null,
      gen = -1; // ukuran kartu diukur sekali saat kursor masuk (diulang kalau ada yang digulir)
    el.addEventListener('pointerenter', () => (box = null));
    el.addEventListener('pointermove', (e) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(tiltF);
    });
    const tiltF = () => {
      raf = 0;
      const e = ev;
      if (!e || !el.isConnected) return;
      if (gen != pxGen) (box = null), (gen = pxGen);
      const r = box || (box = el.getBoundingClientRect()),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', x * 100 + '%');
      el.style.setProperty('--my', y * 100 + '%');
      // kartu kecil miring lebih jelas, kartu lebar lebih halus supaya tetap nyaman dibaca
      const k = r.width > 420 ? 4 : 10;
      el.style.setProperty('--rx', ((0.5 - y) * k).toFixed(2) + 'deg');
      el.style.setProperty('--ry', ((x - 0.5) * k * 1.2).toFixed(2) + 'deg');
      // bayangan bergeser berlawanan arah miring, supaya kartu terasa terangkat
      el.style.setProperty('--shx', ((0.5 - x) * 14).toFixed(1) + 'px');
      el.style.setProperty('--shy', (8 + (y - 0.5) * 12).toFixed(1) + 'px');
    };
    el.addEventListener('pointerleave', () => {
      ev = null;
      cancelAnimationFrame(raf);
      raf = 0;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}
/* angka naik pelan */
function countUp(el, to, suf = '') {
  if (RM.matches) {
    el.firstChild.nodeValue = to + suf;
    return;
  }
  const t0 = performance.now(),
    d = 900;
  (function f(t) {
    const k = Math.min(1, (t - t0) / d),
      e = 1 - Math.pow(1 - k, 3);
    el.firstChild.nodeValue = Math.round(to * e) + suf;
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}
function nums() {
  document.querySelectorAll('.bring .v>div').forEach((d) => {
    const n = d.firstChild;
    if (!n || n.nodeType != 3) return;
    const m = n.nodeValue.match(/^(\d+)(%?)$/);
    if (m) countUp(d, +m[1], m[2]);
  });
}
let lastP = null;
{
  const h0 = hdr;
  hdr = function () {
    h0();
    const el = document.getElementById('rgt'),
      p = pct();
    if (lastP != null && lastP !== p && !RM.matches) {
      const a = lastP,
        t0 = performance.now();
      (function f(t) {
        const k = Math.min(1, (t - t0) / 700);
        el.textContent = Math.round(a + (p - a) * (1 - Math.pow(1 - k, 3))) + '%';
        if (k < 1) requestAnimationFrame(f);
      })(t0);
    }
    lastP = p;
  };
}
/* jalankan setelah tiap layar dirender */
new MutationObserver(() => {
  fx();
  nums();
  mprog();
}).observe(document.getElementById('view'), { childList: true });

/* transisi antarlayar: balok, garis, dan belah ketupat bergantian */
const TXS = ['bars', 'panels', 'diamond'];
let txi = 0,
  txBusy = false,
  txPend = null;
function txGo(run) {
  const el = document.getElementById('tx');
  if (!el) {
    run();
    return;
  }
  txBusy = true;
  const st = TXS[txi++ % TXS.length],
    // dipercepat: layar cuma tertutup sekitar 0,3 detik, dan saat penutup membuka klik sudah langsung bisa
    inT = st == 'diamond' ? 350 : 290,
    outT = st == 'diamond' ? 330 : 290;
  document.documentElement.classList.add('tx');
  el.className = 'on ' + st + ' in';
  setTimeout(() => {
    try {
      run();
    } catch (e) {
      console.error(e);
    }
    el.classList.remove('in');
    void el.offsetWidth;
    el.classList.add('out');
    setTimeout(() => {
      el.className = '';
      document.documentElement.classList.remove('tx');
      txBusy = false;
      if (txPend) {
        const q = txPend;
        txPend = null;
        go(q[0], q[1], q[2]);
      }
    }, outT);
  }, inT);
}

/* ===== Warna sampul materi dan rak buku dekorasi ===== */
const COVC = [
  ['#1e4fb0', '#3b82f6'],
  ['#7c3aed', '#a78bfa'],
  ['#0f766e', '#2dd4bf'],
  ['#2d6fd6', '#93c5fd'],
  ['#be123c', '#fb7185'],
  ['#123a8f', '#5aa3f0'],
  ['#b45309', '#fbbf24'],
  ['#4338ca', '#818cf8'],
];
function shelfH() {
  const cov = (j) =>
      `<div class="cov" style="--a:${COVC[j][0]};--b:${COVC[j][1]}"><small>MATERI ${j + 1}</small><b>${M[j].t}</b><i></i></div>`,
    col = (c) => {
      const ids = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => (k + c * 2) % 8);
      return `<div class="bkc">${[...ids, ...ids].map(cov).join('')}</div>`;
    };
  return `<div class="bk lgbk" aria-hidden="true"><div class="bkg">${[0, 1, 2, 3].map(col).join('')}</div></div>`;
}
/* efek tombol "unduh": panah turun, bar terisi, lalu centang */
function loadBtn(b, cb, txt, restore) {
  if (!b || b.classList.contains('run')) return;
  if (RM.matches) {
    cb();
    return;
  }
  const h = b.innerHTML;
  b.style.minWidth = b.offsetWidth + 'px';
  b.classList.add('ldb', 'run');
  b.innerHTML = `<span class="dli"><svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5"/></svg></span><span>${txt || 'Memproses...'}</span><i class="dlp"></i>`;
  setTimeout(() => {
    b.classList.remove('run');
    b.classList.add('done');
    b.querySelector('.dli').innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
    sfx('ok');
    setTimeout(() => {
      if (!b.isConnected) return;
      cb();
      if (restore)
        setTimeout(() => {
          if (!b.isConnected) return;
          b.classList.remove('ldb', 'done');
          b.style.minWidth = '';
          b.innerHTML = h;
        }, 1400);
    }, 420);
  }, 950);
}

/* ===== mode pratinjau ===== */
function prevOn(direct) {
  if (!ROLE.edit) {
    toast('Mode pratinjau cuma buat pemilik.', 'lock');
    return;
  }
  if (!direct && !S.prev) {
    sheet('prev');
    return;
  }
  S.prev = 1;
  if (!S.started) S.started = 1;
  save();
  closeSh();
  toast('Mode pratinjau aktif. Semua bagian terbuka.', 'eye');
  go(cur.r == 'welcome' ? 'home' : cur.r, cur.i, 'f');
  hdr();
}
function prevOff() {
  S.prev = 0;
  save();
  closeSh();
  toast('Mode pratinjau dimatikan.', 'info');
  const L = lock(cur.r);
  if (L) go('home', 0, 'b');
  else {
    go(cur.r, cur.i);
    hdr();
  }
}
/* ===== kuesioner uji coba ===== */
const SVQ = [
  'Tampilan course ini menarik dan nyaman dilihat.',
  'Materinya mudah dipahami.',
  'Navigasinya mudah, aku tidak bingung harus ke mana.',
  'Aktivitas dan contoh membantu aku paham.',
  'Aku merasa siap membuat portofolio sendiri di Canva.',
];
function svSheet() {
  const v = S.sv || { r: {}, t: '' };
  if (v.at) {
    const avg = (SVQ.reduce((a, _, i) => a + (v.r[i] || 0), 0) / SVQ.length).toFixed(1);
    return `<div class="svdone"><span class="md" style="width:56px;height:56px;border-radius:50%;margin:0 auto 8px;display:grid;place-items:center;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#fff">${I('star')}</span><b class="pp" style="font-size:18px;color:#123a8f">Terima kasih atas penilaianmu!</b><div class="big2">${avg}<span class="small"> / 5</span></div><p class="small">Rata-rata dari ${SVQ.length} pertanyaan.</p></div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn g" onclick="S.sv.at=0;save();sheet('survey')">${I('rst')} Ubah jawaban</button><button class="btn" onclick="loadBtn(this,svCopy,'Menyalin...',1)">${I('copy')} Salin jawaban</button></div>`;
  }
  return `<p class="small" style="margin-bottom:6px">1 = sangat tidak setuju, 5 = sangat setuju.</p>${SVQ.map((q, i) => `<div class="svq"><p>${i + 1}. ${q}</p><div class="sv5">${[1, 2, 3, 4, 5].map((n) => `<button class="${v.r[i] == n ? 'on' : ''}" onclick="svSet(${i},${n},this)" aria-label="Nilai ${n}">${n}</button>`).join('')}</div><div class="svl"><span>Sangat tidak setuju</span><span>Sangat setuju</span></div></div>`).join('')}<div class="svq"><p>6. Ada saran atau bagian yang bikin bingung?</p><textarea class="inp" maxlength="500" placeholder="Boleh dikosongkan" oninput="svD().t=this.value;save()">${esc(v.t || '')}</textarea></div><div class="row" style="justify-content:space-between;margin-top:8px"><span class="small" id="svh">${Object.keys(v.r).length}/${SVQ.length} dijawab</span><button class="btn" id="svb" ${Object.keys(v.r).length < SVQ.length ? 'disabled' : ''} onclick="loadBtn(this,svSend,'Mengirim...')">Kirim penilaian ${I('arr')}</button></div>`;
}
const svD = () => S.sv || (S.sv = { r: {}, t: '', at: 0 });
function svSet(i, n, b) {
  const v = svD();
  v.r[i] = n;
  save();
  only(b, 'button');
  const k = Object.keys(v.r).length,
    h = document.getElementById('svh'),
    bt = document.getElementById('svb');
  if (h) h.textContent = k + '/' + SVQ.length + ' dijawab';
  if (bt) bt.disabled = k < SVQ.length;
}
function svSend() {
  const v = svD();
  v.at = Date.now();
  save();
  conf();
  sheet('survey');
}
function svCopy() {
  const v = svD(),
    t =
      `Penilaian media FolioKit${S.name ? ' - ' + S.name : ''}\n` +
      SVQ.map((q, i) => `${i + 1}. ${q} ${v.r[i] || '-'}/5`).join('\n') +
      (v.t ? `\nSaran: ${v.t}` : '');
  const f = () => toast('Browser ini nggak bisa nyalin otomatis. Salin manual aja ya.', 'x');
  try {
    navigator.clipboard.writeText(t).then(() => toast('Jawaban disalin.', 'chk'), f);
  } catch (e) {
    f();
  }
}

/* ===== Akses pemilik vs pengguna (panel pemilik) ===== */
let ADB = null,
  VID = null,
  OWU = null,
  pushT = null,
  lastPush = '',
  canPush = true;
(async () => {
  try {
    if (window.claude && claude.use) {
      const u = await claude.use('user');
      if (u) {
        ROLE.owner = !!(await u.isOwner());
        ROLE.edit = ROLE.owner || !!(await u.canEdit());
        VID = await u.id();
      }
      ADB = await claude.use('db');
    }
  } catch (e) {}
  ROLE.ready = true;
  hdr();
  if (cur.r == 'welcome' && !document.getElementById('sh').classList.contains('on')) go('welcome');
  pushLater(true);
})();
function progDoc() {
  const v = S.sv && S.sv.at ? { r: S.sv.r, t: S.sv.t || '' } : null;
  return {
    nm: (S.name || '').slice(0, 24),
    p: pct(),
    m: mN(),
    a: aN(),
    pr: prN(),
    ev: S.ev.best,
    pre: S.pre.sc,
    rf: S.rf.done ? 1 : 0,
    sv: v,
  };
}
function pushLater(now) {
  if (!ADB || !VID || !canPush || !S.started) return;
  clearTimeout(pushT);
  pushT = setTimeout(pushNow, now ? 300 : 2500);
}
async function pushNow() {
  const d = progDoc(),
    k = JSON.stringify(d);
  if (k === lastPush) return;
  try {
    d.t = Date.now();
    await ADB.doc('progress/' + VID).set(d);
    lastPush = k;
  } catch (e) {
    if (
      e &&
      (e.code == 'invalid_argument' ||
        e.code == 'not_granted' ||
        e.code == 'revoked' ||
        e.code == 'capability_disabled')
    )
      canPush = false;
  }
}
function ownSheet() {
  if (!ROLE.owner) return `<p class="owe">Panel ini khusus pemilik.</p>`;
  if (!ADB) return `<p class="owe">Data peserta tidak bisa dibaca di tampilan ini.</p>`;
  setTimeout(ownSub, 0);
  return `<div id="owv"><div class="owe"><span class="dots3"><i></i><i></i><i></i></span><p style="margin-top:10px">Memuat data peserta...</p></div></div>`;
}
let OWD = [],
  OWTAB = 'p';
function ownSub() {
  if (OWU) OWU();
  const tm = setTimeout(() => {
    const v = document.getElementById('owv');
    if (v && !OWD.length) v.innerHTML = '<p class="owe">Data belum bisa dimuat. Coba buka lagi sebentar lagi.</p>';
  }, 10000);
  OWU = ADB.collection('progress').onSnapshot(
    (sn) => {
      clearTimeout(tm);
      OWD = sn.docs.filter((d) => d.exists).map((d) => Object.assign({ id: d.id }, d.data()));
      ownRender();
    },
    (e) => {
      clearTimeout(tm);
      const v = document.getElementById('owv');
      if (v) v.innerHTML = '<p class="owe">Data peserta tidak bisa dibaca.</p>';
    },
  );
}
function ago(t) {
  if (!t) return '-';
  const m = Math.round((Date.now() - t) / 60000);
  return m < 1
    ? 'baru saja'
    : m < 60
      ? m + ' menit lalu'
      : m < 1440
        ? Math.round(m / 60) + ' jam lalu'
        : Math.round(m / 1440) + ' hari lalu';
}
function ownRender() {
  const v = document.getElementById('owv');
  if (!v) return;
  const L = OWD.slice().sort((a, b) => (b.t || 0) - (a.t || 0)),
    n = L.length,
    avgP = n ? Math.round(L.reduce((a, x) => a + (x.p || 0), 0) / n) : 0,
    evs = L.filter((x) => x.ev != null),
    avgE = evs.length ? Math.round(evs.reduce((a, x) => a + x.ev, 0) / evs.length) : '-',
    svs = L.filter((x) => x.sv && x.sv.r),
    both = L.filter((x) => x.pre != null && x.ev != null),
    gain = both.length ? Math.round(both.reduce((a, x) => a + (x.ev - x.pre), 0) / both.length) : '-';
  const tabs = `<div class="seg2"><button class="${OWTAB == 'p' ? 'on' : ''}" onclick="OWTAB='p';ownRender()">${I('task')} Peserta</button><button class="${OWTAB == 's' ? 'on' : ''}" onclick="OWTAB='s';ownRender()">${I('star')} Penilaian (${svs.length})</button></div>`;
  const stats = `<div class="ows"><div><b>${n}</b><small>Peserta</small></div><div><b>${avgP}%</b><small>Rata-rata progres</small></div><div><b>${avgE}</b><small>Rata-rata post-test</small></div><div><b>${gain == '-' ? '-' : (gain >= 0 ? '+' : '') + gain}</b><small>Rata-rata kenaikan</small></div><div><b>${svs.length}</b><small>Mengisi penilaian</small></div></div>`;
  let body = '';
  if (OWTAB == 'p')
    body = n
      ? `<div class="owl">${L.map((x) => `<div class="owr"><div><b class="ownm"></b><span class="small">Materi ${x.m || 0}/8 · Aktivitas ${x.a || 0}/7 · Praktik ${x.pr || 0}/4${x.pre != null ? ' · Pre-test ' + x.pre : ''} · ${ago(x.t)}</span></div><span class="owb"><i style="width:${x.p || 0}%"></i></span><span class="ownil">${x.ev != null ? x.ev : '-'}</span></div>`).join('')}</div>`
      : '<p class="owe">Belum ada peserta. Data muncul setelah orang yang kamu undang mulai belajar.</p>';
  else {
    if (!svs.length) body = '<p class="owe">Belum ada yang mengisi penilaian.</p>';
    else {
      const av = SVQ.map((_, i) => svs.reduce((a, x) => a + (+x.sv.r[i] || 0), 0) / svs.length);
      body =
        SVQ.map(
          (q, i) =>
            `<div class="owq"><span>${i + 1}. ${q}</span><span class="owb"><i style="width:${(av[i] / 5) * 100}%"></i></span><b>${av[i].toFixed(1)}</b></div>`,
        ).join('') +
        `<p style="font-weight:600;margin:12px 0 4px">Saran</p>` +
        (svs
          .filter((x) => x.sv.t)
          .map(
            (x) =>
              `<div class="ownote"><b class="ownm" style="display:block;font-size:12px;color:#53638a"></b><span class="owtx"></span></div>`,
          )
          .join('') || '<p class="small">Belum ada saran tertulis.</p>');
    }
  }
  v.innerHTML =
    stats +
    `<div class="row" style="justify-content:space-between;margin-bottom:10px">${tabs}<button class="btn sm g" onclick="loadBtn(this,ownCSV,'Menyalin...',1)">${I('copy')} Salin data (CSV)</button></div>` +
    body +
    `<p class="small" style="margin-top:12px">Data tercatat dari orang yang kamu undang dengan akses Contributor atau Editor. Orang dengan akses Viewer tetap bisa belajar, tapi progresnya tidak tercatat di sini.</p>`;
  /* nama peserta adalah ketikan orang lain: pasang dengan textContent */
  if (OWTAB == 'p') {
    const els = v.querySelectorAll('.owr .ownm');
    L.forEach((x, i) => {
      if (els[i]) els[i].textContent = x.nm || 'Tanpa nama';
    });
  } else {
    const w = svs.filter((x) => x.sv.t),
      els = v.querySelectorAll('.ownote');
    w.forEach((x, i) => {
      if (els[i]) {
        els[i].querySelector('.ownm').textContent = x.nm || 'Tanpa nama';
        els[i].querySelector('.owtx').textContent = x.sv.t;
      }
    });
  }
}
function ownCSV() {
  const q = (s) => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"',
    h = [
      'Nama',
      'Progres %',
      'Materi',
      'Aktivitas',
      'Praktik',
      'Pre-test',
      'Nilai post-test',
      'Kenaikan',
      'Refleksi',
      ...SVQ.map((_, i) => 'P' + (i + 1)),
      'Saran',
      'Terakhir aktif',
    ];
  const rows = OWD.map((x) => [
    x.nm || 'Tanpa nama',
    x.p,
    x.m,
    x.a,
    x.pr,
    x.pre,
    x.ev,
    x.pre != null && x.ev != null ? x.ev - x.pre : '',
    x.rf ? 'Ya' : 'Belum',
    ...SVQ.map((_, i) => (x.sv && x.sv.r ? x.sv.r[i] : '')),
    x.sv ? x.sv.t : '',
    x.t ? new Date(x.t).toLocaleString('id-ID') : '',
  ]);
  const t = [h, ...rows].map((r) => r.map(q).join(',')).join('\n'),
    f = () => toast('Browser ini nggak bisa nyalin otomatis. Salin manual aja ya.', 'x');
  try {
    navigator.clipboard.writeText(t).then(() => toast('Data disalin. Tempel di Excel atau Google Sheets.', 'chk'), f);
  } catch (e) {
    f();
  }
}

/* ===== Intro animasi (pengganti video intro) ===== */
/* Cerita pendek tokoh Raka yang digambar langsung di halaman, tanpa file video (0 MB, selalu tajam, bisa dijeda).
   Cara kerja: adegan .ivn<k> tampil saat .ivs punya kelas .ivc<k>. Animasi CSS di dalamnya mulai dari awal tiap adegan tampil.
   Jam sendiri hanya maju saat diputar. Jeda menghentikan jam dan semua animasi (.ivpz).
   Mode Tenang dan kurangi animasi: animasi langsung ke pose akhir, adegan dan teks tetap berganti.
   Semua kelas diawali "iv" supaya tema gelap tidak mengubah warnanya (seperti video). */
const IVSC = [
  { n: 'Raka', d: 7, c: [[0, 'Kenalin, ini Raka. Baru lulus dan siap cari kerja.']] },
  { n: 'Melamar', d: 8.5, c: [[0, 'Puluhan lamaran dia kirim tiap minggu...'], [4.4, 'Tapi jarang dibalas. CV cuma bilang bisa, belum ada buktinya.']] },
  { n: 'Portofolio', d: 9, c: [[0, 'Sampai Raka nemu caranya: portofolio digital.'], [2.4, 'Isinya karya nyata, disusun rapi pakai Canva. Perekrut langsung lihat buktinya.']] },
  { n: 'Belajar', d: 9, c: [[0, 'Di FolioKit, Raka belajar pelan-pelan:'], [2.2, 'pre-test, 8 materi, 7 aktivitas, praktik di Canva, post-test, lalu refleksi.']] },
  { n: 'Dipanggil', d: 7, c: [[0, 'Portofolionya bikin perekrut yakin.'], [2.6, 'Raka dipanggil interview!']] },
  { n: 'Giliranmu', d: 6.5, c: [[0, 'Sekarang giliran kamu.']] },
];
const IVLEN = IVSC.reduce((t, s) => t + s.d, 0);
// tokoh Raka: x = tambahan (topi toga, ijazah, bohlam, keringat) yang ikut bergerak bersama badan
const ivRk = (c = '', x = '') =>
  `<div class="ivrk ${c}"><i class="ivlg l"></i><i class="ivlg r"></i><div class="ivbd"><i class="ivar l"></i><i class="ivar r"></i><i class="ivcol"></i></div><div class="ivhd"><i class="ivhr"></i><i class="ivey l"></i><i class="ivey r"></i><i class="ivck l"></i><i class="ivck r"></i><i class="ivmo"></i><i class="ivmo2"></i></div>${x}</div>`;
const ivConf = (n, k = '') =>
  `<div class="ivcf ${k}">${[...Array(n)]
    .map((_, j) => `<i style="--x:${((j * 37) % 100) - 50};--d:${((j * 13) % 10) / 20}s;--r:${(j * 47) % 360}deg;--c:${['#3b82f6', '#fbbf24', '#7c3aed', '#34d399', '#f472b6'][j % 5]}"></i>`)
    .join('')}</div>`;
function ivStage() {
  const city = [
    [2, 9, 15],
    [9, 7, 11],
    [15, 10, 18],
    [24, 6, 9],
    [43, 9, 16],
    [51, 7, 12],
    [57, 6, 8],
  ]
    .map((b) => `<i class="ivbl" style="left:${b[0]}em;width:${b[1]}em;height:${b[2]}em"></i>`)
    .join('');
  const st = [
    ['bulb', 'Pre-test', '16 soal', 5.5, 23, 0.9],
    ['book', 'Materi', '8 topik', 16, 13, 2],
    ['task', 'Aktivitas', '7 latihan', 26.5, 23, 3.2],
    ['lap', 'Praktik', 'di Canva', 37.5, 12, 4.5],
    ['flag', 'Post-test', '16 soal', 48, 22, 5.8],
    ['ref', 'Refleksi', 'nilai diri', 58.5, 14, 7.2],
  ];
  return `<div class="ivs ivc0" id="ivs" role="img" aria-label="Animasi intro: cerita Raka, fresh graduate yang bikin portofolio digital">
  <div class="ivn ivn0"><div class="ivsky"></div><i class="ivsun"></i><i class="ivcl a"></i><i class="ivcl b"></i><div class="ivcity">${city}</div><div class="ivgr"></div>
    <div class="ivw1">${ivRk('ivwalk', '<i class="ivcap"></i><i class="ivdip"></i>')}</div>${ivConf(14, 'ivcf1')}</div>
  <div class="ivn ivn1"><div class="ivwall"></div><div class="ivwin"><i></i></div><div class="ivclk"><i class="h"></i><i class="m"></i></div><i class="ivshelf"></i>
    <div class="ivme">${ivRk('ivtype', '<i class="ivsw"></i><i class="ivq">?</i>')}</div><div class="ivdesk"></div><div class="ivlap"><i></i></div><div class="ivmug"><i></i></div>
    <div class="ivmail">${[0, 1, 2].map((j) => `<i style="--j:${j}">${I('mail')}</i>`).join('')}</div>
    <div class="ivphn"><b>0</b><span>balasan</span></div>
    <div class="ivmsg"><b>Kirim lamaran</b><span>CV_Raka.pdf</span><i class="ivbar"></i></div></div>
  <div class="ivn ivn2"><div class="ivwall"></div><div class="ivme2">${ivRk('', '<i class="ivbulb">' + I('bulb') + '</i>')}</div>
    <div class="ived"><div class="ivtop"><i></i><i></i><i></i><span>Desain portofolio</span></div><div class="ivtool">${'<i></i>'.repeat(5)}</div>
      <div class="ivpg"><i class="ivph"></i><b class="ivnm">Raka Pratama</b><span class="ivjob">Desainer Grafis</span><div class="ivkr"><i></i><i></i><i></i></div><span class="ivct">raka@email.com · Behance · LinkedIn</span></div>
      <i class="ivcur"></i><div class="ivok">${I('chk')} Siap dibagikan</div></div></div>
  <div class="ivn ivn3"><div class="ivsoft"></div><svg class="ivpath" viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true"><path d="M55 230 C 107 230 107 130 160 130 S 212 230 265 230 S 320 120 375 120 S 427 220 480 220 S 532 140 585 140"/></svg>
    ${st.map((s) => `<div class="ivst" style="--x:${s[3]};--y:${s[4]};--t:${s[5]}s"><span>${I(s[0])}<i>${I('chk')}</i></span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}
    <div class="ivw4">${ivRk('ivwalk4')}</div></div>
  <div class="ivn ivn4"><div class="ivsoft b"></div><div class="ivme5">${ivRk('ivjoy')}</div>
    <div class="ivcall"><div class="ivnt"><b>Undangan interview</b><span>Halo Raka, kami suka portofoliomu. Bisa interview hari Kamis?</span></div><i class="ivscr"></i></div>${ivConf(26, 'ivcf2')}</div>
  <div class="ivn ivn5"><div class="ivend"></div>${[[7, 4, -10, '#7c8cf0', 0], [51, 3.5, 8, '#fbbf24', -1], [11, 23, 7, '#34d399', -2], [47, 22, -6, '#f472b6', -3]].map((f) => `<i class="ivfc" style="left:${f[0]}em;top:${f[1]}em;--r:${f[2]}deg;--c:${f[3]};animation-delay:${f[4]}s"></i>`).join('')}
    <div class="ivfin"><span class="ivlogo">${I('lap')}</span><h3>Portofolio Digital <br>dengan Canva</h3><p>8 materi · 7 aktivitas · praktik langsung</p></div></div>
</div>
<div class="ivcap0" aria-live="polite"><span id="ivtx"></span></div>
<div class="ivctl"><button class="ivpb" id="ivpb" onclick="ivToggle()" aria-label="Jeda">${I('pause')}</button><div class="ivprog" role="group" aria-label="Bagian intro">${IVSC.map((s, k) => `<button onclick="ivSeek(${k})" title="${s.n}" aria-label="Putar bagian ${k + 1}: ${s.n}" style="flex:${s.d}"><i></i></button>`).join('')}</div><span class="ivtm" id="ivtm">0:00 / ${ivFmt(IVLEN)}</span><button class="ivpb" id="ivsn" onclick="ivMute()" aria-label="${S.ivm ? 'Nyalakan suara' : 'Bisukan suara'}">${I(S.ivm ? 'mute' : 'vol')}</button><button class="ivpb" onclick="ivSeek(0)" aria-label="Putar ulang dari awal">${I('rst')}</button></div>`;
}
function ivFmt(s) {
  s = Math.max(0, Math.floor(s));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
// IV: status pemutar yang sedang terbuka (null kalau tidak ada)
var IV = null; // var: closeSh() bisa memanggilnya sebelum baris ini dijalankan
function ivRun() {
  clearInterval(IV && IV.id);
  const root = document.getElementById('ivs');
  if (!root) return;
  IV = { t: 0, k: -1, ci: -1, paused: false, auto: false, last: performance.now(), root, end: false };
  const tick = () => {
    if (!root.isConnected) {
      clearInterval(IV.id);
      IV = null;
      ivaStop();
      return;
    }
    const now = performance.now();
    // tab disembunyikan: berhenti sementara, lanjut sendiri saat kembali
    const hide = document.hidden;
    if (hide && !IV.paused) {
      IV.auto = true;
      ivPause(true);
    } else if (!hide && IV.auto) {
      IV.auto = false;
      ivPause(false);
    }
    if (!IV.paused) IV.t = Math.min(IVLEN, IV.t + (now - IV.last) / 1000);
    IV.last = now;
    ivShow();
    ivaRun();
    if (IV.t >= IVLEN && !IV.end) {
      IV.end = true;
      ivPause(true, true);
      ivEnd();
    }
  };
  IV.id = setInterval(tick, 100);
  ivShow(true);
  ivaRun();
}
// tampilkan adegan, teks, dan progres sesuai jam
function ivShow(force) {
  if (!IV) return;
  let t = IV.t,
    k = 0;
  while (k < IVSC.length - 1 && t >= IVSC[k].d) {
    t -= IVSC[k].d;
    k++;
  }
  const r = IV.root;
  if (k != IV.k || force) {
    for (let j = 0; j < IVSC.length; j++) r.classList.remove('ivc' + j);
    void r.offsetWidth; // mulai ulang animasi adegan
    r.classList.add('ivc' + k);
    if (IV.k >= 0 && k != IV.k && k == 4) sfx('ok');
    IV.k = k;
    IV.ci = -1;
  }
  const cs = IVSC[k].c;
  let ci = 0;
  cs.forEach((c, j) => t >= c[0] && (ci = j));
  if (ci != IV.ci) {
    IV.ci = ci;
    const tx = document.getElementById('ivtx');
    if (tx) {
      tx.classList.remove('in');
      void tx.offsetWidth;
      tx.textContent = cs[ci][1];
      tx.classList.add('in');
      ivaSay(cs[ci][1]);
    }
  }
  r.parentNode.querySelectorAll('.ivprog i').forEach((e, j) => {
    const f = j < k ? 1 : j > k ? 0 : Math.min(1, t / IVSC[k].d);
    e.style.transform = `scaleX(${f})`;
  });
  const tm = document.getElementById('ivtm');
  if (tm) tm.textContent = ivFmt(IV.t) + ' / ' + ivFmt(IVLEN);
}
function ivPause(on, quiet) {
  if (!IV) return;
  IV.paused = on;
  IV.root.classList.toggle('ivpz', on);
  if (on && !quiet) ivaStop(); // selesai (quiet): biarkan akor penutup berbunyi sampai habis
  if (!on) IVA.at = IV.t;
  const b = document.getElementById('ivpb');
  if (b) {
    b.innerHTML = I(on ? 'play' : 'pause');
    b.setAttribute('aria-label', on ? (IV.end ? 'Putar ulang' : 'Putar') : 'Jeda');
  }
}
function ivToggle() {
  if (!IV) return;
  if (IV.end) return ivSeek(0);
  IV.auto = false;
  ivPause(!IV.paused);
  const tx = document.getElementById('ivtx');
  if (!IV.paused && tx) ivaSay(tx.textContent);
}
function ivSeek(k) {
  if (!IV) return;
  IV.t = IVSC.slice(0, k).reduce((t, s) => t + s.d, 0);
  IV.end = false;
  IV.auto = false;
  IV.last = performance.now();
  ivaStop();
  ivPause(false);
  ivShow(true);
  const b = document.getElementById('ivgo');
  if (b && k == 0) b.classList.remove('shim');
}
function introSheet() {
  const first = mN() == 0 && S.started;
  if (!S.iv && S.started) {
    S.iv = 1;
    save();
  }
  setTimeout(ivRun, 60);
  return `<div class="ivw">${ivStage()}</div><div class="row" style="justify-content:space-between;margin-top:12px"><span></span><div class="row">${S.started ? `<button class="btn ${first ? '' : 'g'}" id="ivgo" onclick="S.iv=1;save();closeSh();${first ? 'goNext()' : "go('materi',firstM())"}">${first ? (preOk() ? 'Mulai Materi 1' : 'Lanjut ke pre-test') : 'Ke materi'} ${I('arr')}</button>` : `<button class="btn" id="ivgo" onclick="closeSh();sheet('nama')">Mulai belajar ${I('arr')}</button>`}</div></div>`;
}
function ivEnd() {
  const b = document.getElementById('ivgo');
  if (b) {
    b.classList.remove('g');
    b.classList.add('shim');
    b.focus({ preventScroll: true });
  }
}
/* ---------- Suara intro: musik, efek suara, dan narasi ----------
   Semua dibuat langsung di browser (Web Audio + suara bawaan perangkat), tanpa file, jadi intro tetap 0 MB.
   Musik dan efek dijadwalkan mengikuti jam intro (IV.t), jadi tetap pas saat dijeda, dilompati, atau diputar ulang.
   Narasi membacakan teks di bawah panggung pakai suara bahasa Indonesia bawaan perangkat (kalau ada).
   Tombol bisu di bilah kontrol (S.ivm). Musik latar course dipelankan selama intro berbunyi. */
const IVA = { ev: null, at: 0, out: null, rv: null, nz: null, seg: null, mb: null, fb: null, spk: 0, tok: 0, nov: 0 };
function ivaSeg() {
  const ac = AC;
  if (!IVA.out) {
    IVA.out = ac.createGain();
    IVA.out.gain.value = 0.85;
    const c = ac.createDynamicsCompressor(); // jaga supaya tidak pecah di speaker HP
    c.threshold.value = -12;
    c.ratio.value = 8;
    IVA.out.connect(c).connect(ac.destination);
    IVA.rv = ac.createConvolver();
    const sr = ac.sampleRate,
      n = Math.floor(sr * 1.8),
      ir = ac.createBuffer(2, n, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    }
    IVA.rv.buffer = ir;
    const wet = ac.createGain();
    wet.gain.value = 0.22;
    IVA.rv.connect(wet).connect(IVA.out);
    IVA.nz = ac.createBuffer(1, sr, sr);
    const d = IVA.nz.getChannelData(0);
    for (let i = 0; i < sr; i++) d[i] = Math.random() * 2 - 1;
  }
  IVA.seg = ac.createGain();
  IVA.seg.connect(IVA.out);
  IVA.seg.connect(IVA.rv);
  IVA.mb = ac.createGain();
  IVA.mb.gain.value = IVA.spk ? 0.4 : 1;
  IVA.mb.connect(IVA.seg);
  IVA.fb = ac.createGain();
  IVA.fb.connect(IVA.seg);
}
function ivaStop() {
  if (IVA.seg) {
    const g = IVA.seg;
    try {
      g.gain.setTargetAtTime(0, AC.currentTime, 0.03);
    } catch (e) {}
    setTimeout(() => g.disconnect(), 300);
    IVA.seg = IVA.mb = IVA.fb = null;
  }
  IVA.tok++;
  if (window.speechSynthesis) speechSynthesis.cancel();
  IVA.spk = 0;
  IVA.at = IV ? IV.t : 0;
}
/* ---- alat musik kecil ---- */
function ivaEnv(g, w, a, v, d) {
  g.gain.setValueAtTime(0.0001, w);
  g.gain.exponentialRampToValueAtTime(v, w + a);
  g.gain.exponentialRampToValueAtTime(0.0001, w + d);
}
function ivaOsc(type, f, w, d, v, dst, a = 0.005, f2, cut) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, w);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, w + Math.min(d, 0.5));
  let n = o;
  if (cut) {
    const fl = AC.createBiquadFilter();
    fl.type = 'lowpass';
    fl.frequency.value = cut;
    n.connect(fl);
    n = fl;
  }
  n.connect(g).connect(dst);
  ivaEnv(g, w, a, v, d);
  o.start(w);
  o.stop(w + d + 0.05);
}
// derau tersaring: sapuan (whoosh/riser) atau ketukan pendek
function ivaNz(w, d, type, f0, f1, v, q = 1, swell = false, dst = IVA.fb) {
  const s = AC.createBufferSource(),
    fl = AC.createBiquadFilter(),
    g = AC.createGain();
  s.buffer = IVA.nz;
  s.loop = true;
  fl.type = type;
  fl.Q.value = q;
  fl.frequency.setValueAtTime(f0, w);
  fl.frequency.exponentialRampToValueAtTime(f1, w + d);
  s.connect(fl).connect(g).connect(dst);
  if (swell) {
    g.gain.setValueAtTime(0.0001, w);
    g.gain.exponentialRampToValueAtTime(v, w + d * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, w + d);
  } else ivaEnv(g, w, 0.004, v, d);
  s.start(w, Math.random() * 0.5);
  s.stop(w + d + 0.05);
}
function ivaPad(ns, w, d, v, cut) {
  const fl = AC.createBiquadFilter(),
    g = AC.createGain();
  fl.type = 'lowpass';
  fl.frequency.value = cut;
  fl.connect(g).connect(IVA.mb);
  g.gain.setValueAtTime(0, w);
  g.gain.linearRampToValueAtTime(v, w + 0.35);
  g.gain.setValueAtTime(v, w + Math.max(0.4, d - 0.45));
  g.gain.linearRampToValueAtTime(0, w + d);
  ns.forEach((n) =>
    [-7, 7].forEach((dt) => {
      const o = AC.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = mtof(n);
      o.detune.value = dt;
      o.connect(fl);
      o.start(w);
      o.stop(w + d + 0.05);
    }),
  );
}
const ivaPluck = (n, w, v) => {
  ivaOsc('triangle', mtof(n), w, 0.4, v, IVA.mb, 0.004, 0, 2600);
  ivaOsc('square', mtof(n), w, 0.12, v * 0.25, IVA.mb, 0.004, 0, 1800);
};
const ivaBass = (n, w, d, v) => {
  ivaOsc('sine', mtof(n), w, d, v, IVA.mb, 0.01);
  ivaOsc('triangle', mtof(n), w, d * 0.7, v * 0.4, IVA.mb, 0.01, 0, 500);
};
const ivaBell = (n, w, v, dst = IVA.mb) => {
  const f = mtof(n);
  ivaOsc('sine', f, w, 1.3, v, dst, 0.003);
  ivaOsc('sine', f * 2.01, w, 0.5, v * 0.35, dst, 0.003);
  ivaOsc('sine', f * 3.02, w, 0.25, v * 0.15, dst, 0.003);
};
const ivaKick = (w, v) => ivaOsc('sine', 150, w, 0.32, v, IVA.mb, 0.003, 42);
const ivaSnare = (w, v) => {
  ivaNz(w, 0.16, 'bandpass', 1900, 1500, v, 0.8, false, IVA.mb);
  ivaOsc('triangle', 190, w, 0.08, v * 0.5, IVA.mb, 0.002);
};
const ivaHat = (w, v) => ivaNz(w, 0.045, 'highpass', 7500, 7500, v, 0.7, false, IVA.mb);
/* ---- efek suara ---- */
const ivaStep = (w, v = 0.07) => {
  ivaNz(w, 0.08, 'lowpass', 500, 180, v, 1);
  ivaOsc('sine', 95, w, 0.07, v * 0.6, IVA.fb, 0.003, 60);
};
const ivaWhoosh = (w, d = 0.5, v = 0.16, up = true) => ivaNz(w, d, 'bandpass', up ? 350 : 3200, up ? 3200 : 350, v, 1.4, true);
const ivaKey = (w, v = 0.05) => ivaNz(w, 0.025, 'highpass', 2600, 2600, v, 0.9);
const ivaPop = (w, f = 600, v = 0.12) => ivaOsc('sine', f, w, 0.13, v, IVA.fb, 0.003, f * 2.2);
const ivaChime = (w, ns, v = 0.09, gap = 0.08) => ns.forEach((n, j) => ivaBell(n, w + j * gap, v, IVA.fb));
const ivaSad = (w) => {
  ivaOsc('triangle', mtof(69), w, 0.28, 0.11, IVA.fb, 0.01, mtof(68), 1800);
  ivaOsc('triangle', mtof(65), w + 0.3, 0.5, 0.11, IVA.fb, 0.01, mtof(63), 1500);
};
const ivaTick = (w, v = 0.04) => ivaOsc('sine', 2100, w, 0.025, v, IVA.fb, 0.002);
const ivaRing = (w, d) => {
  for (let t = 0, j = 0; t < d; t += 0.05, j++) if (t % 0.8 < 0.6) ivaOsc('square', j % 2 ? 1660 : 1320, w + t, 0.05, 0.03, IVA.fb, 0.003, 0, 3200);
};
const ivaNotif = (w) => {
  ivaBell(83, w, 0.08, IVA.fb);
  ivaBell(88, w + 0.11, 0.08, IVA.fb);
};
const ivaCrackle = (w, d, n) => {
  for (let j = 0; j < n; j++) {
    const t = ((j * 0.618) % 1) * d,
      f = 1500 + ((j * 997) % 2600);
    ivaNz(w + t, 0.02, 'bandpass', f, f, 0.05, 3);
  }
};
const ivaImpact = (w) => {
  ivaOsc('sine', 110, w, 1.3, 0.5, IVA.fb, 0.004, 34);
  ivaNz(w, 1.1, 'lowpass', 900, 90, 0.22, 0.8);
};
const ivaRiser = (w, d) => {
  ivaNz(w, d, 'bandpass', 400, 6500, 0.13, 1.2, true);
  ivaOsc('sawtooth', 200, w, d, 0.025, IVA.mb, d * 0.8, 820, 1400);
};
const ivaBoing = (w) => ivaOsc('sine', 300, w, 0.18, 0.06, IVA.fb, 0.004, 640);
/* ---- partitur: semua bunyi dalam detik jam intro ---- */
function ivaBuild() {
  const E = [],
    at = (t, f) => E.push({ t, f }),
    O = [];
  let acc = 0;
  IVSC.forEach((s) => {
    O.push(acc);
    acc += s.d;
  });
  const B = 0.3125; // seperdelapan ketukan, 96 bpm
  // musik tiap adegan: akor, tebal pad, pola arpeggio, bass, drum, terang-gelap (cut)
  const SC = [
    { ch: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], pad: 0.05, arp: 1, bass: 1, drum: 0, cut: 1600 }, // Raka: cerah
    { ch: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [52, 56, 59]], pad: 0.06, bell: 1, bass: 1, drum: 0, cut: 900 }, // melamar: sendu
    { ch: [[53, 57, 60], [55, 59, 62], [57, 60, 64], [60, 64, 67]], pad: 0.05, arp: 2, bass: 1, drum: 1, cut: 2000 }, // portofolio: naik
    { ch: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], pad: 0.045, arp: 1, bass: 2, drum: 2, cut: 2600 }, // belajar: semangat
    { ch: [[53, 57, 60], [55, 59, 62], [60, 64, 67], [60, 64, 67]], pad: 0.06, arp: 1, bass: 2, drum: 2, cut: 3200 }, // dipanggil: menang
    { ch: [[60, 64, 67, 72]], pad: 0.065, arp: 3, bass: 1, drum: 0, cut: 2400 }, // penutup
  ];
  SC.forEach((m, k) => {
    const o = O[k],
      d = IVSC[k].d,
      cd = d / m.ch.length;
    m.ch.forEach((c, j) => {
      const t0 = o + j * cd,
        last = k == SC.length - 1;
      at(t0, (w) => ivaPad(c, w, last ? cd + 1.5 : cd + 0.35, m.pad, m.cut));
      if (m.bass) {
        const st = m.bass == 2 ? B : B * 4;
        for (let b = 0; b < cd - 0.05; b += st) at(t0 + b, (w) => ivaBass(c[0] - 12, w, st * 0.9, 0.15));
      }
      for (let b = 0, n = 0; b < cd - 0.05; n++) {
        const t = t0 + b,
          nn = n;
        if (m.arp == 1) at(t, (w) => ivaPluck(c[nn % c.length] + 12, w, 0.06));
        if (m.arp == 2) at(t, (w) => ivaPluck(c[nn % 3] + 12 + (Math.floor(nn / 3) % 2) * 12, w, 0.03 + 0.04 * ((t - o) / d)));
        if (m.arp == 3 && t - o < 3.2) at(t, (w) => ivaBell(c[nn % c.length] + 24, w, 0.04 * (1 - (t - o) / 3.4)));
        if (m.bell && nn % 2 == 0) at(t, (w) => ivaBell(c[(nn / 2) % 3] + 12, w, 0.045));
        if (m.drum) {
          if (nn % 2 == 0) at(t, (w) => ivaKick(w, m.drum == 2 ? 0.38 : 0.22));
          if (m.drum == 2 && nn % 4 == 2) at(t, (w) => ivaSnare(w, 0.12));
          if (m.drum == 2 || (t - o) > 2) at(t, (w) => ivaHat(w, m.drum == 2 ? 0.035 : 0.022));
        }
        b += m.arp == 2 || m.arp == 3 ? B / 2 : B;
      }
    });
  });
  // perpindahan adegan
  for (let k = 1; k < O.length; k++) at(O[k] - 0.32, (w) => ivaWhoosh(w, 0.55, 0.14));
  ivaRiserAt(at, O[3] - 1.8, 1.8);
  ivaRiserAt(at, O[5] - 1.4, 1.4);
  // adegan 1: Raka berjalan, lempar topi toga
  for (let i = 0; i < 10; i++) at(O[0] + 0.15 + i * 0.35, (w) => ivaStep(w, 0.05));
  at(O[0] + 3.6, (w) => ivaWhoosh(w, 0.3, 0.08));
  at(O[0] + 4.2, (w) => ivaWhoosh(w, 0.6, 0.14));
  at(O[0] + 4.3, (w) => ivaPop(w, 700, 0.1));
  at(O[0] + 4.35, (w) => ivaCrackle(w, 1.6, 22));
  at(O[0] + 4.4, (w) => ivaChime(w, [72, 76, 79, 84]));
  // adegan 2: kirim lamaran, nggak dibalas
  at(O[1] + 0.2, (w) => ivaPop(w, 520, 0.08));
  for (let t = 0.1, j = 0; t < 3.9; t += 0.11, j++) if ((j * 7) % 5 != 0) at(O[1] + t, (w) => ivaKey(w, 0.035 + (j % 3) * 0.01));
  [0, 1, 2].forEach((j) => at(O[1] + 0.55 + j * 1.2, (w) => ivaWhoosh(w, 0.9, 0.12)));
  for (let t = 4.4; t < 7.4; t += 0.125) at(O[1] + t, (w) => ivaTick(w, 0.03));
  at(O[1] + 4.6, ivaSad);
  at(O[1] + 5.0, (w) => ivaPop(w, 1200, 0.04));
  at(O[1] + 5.6, (w) => ivaPop(w, 480, 0.1));
  // adegan 3: dapat ide, menyusun portofolio di Canva
  at(O[2] + 0.5, (w) => ivaChime(w, [91], 0.12));
  at(O[2] + 1.5, (w) => ivaWhoosh(w, 0.6, 0.14));
  [2.6, 3.2, 3.6, 4.2, 4.6, 5.0, 5.6].forEach((t, j) =>
    at(O[2] + t, (w) => {
      ivaKey(w, 0.06);
      ivaPop(w + 0.02, 500 * Math.pow(1.122, j), 0.09);
    }),
  );
  at(O[2] + 6.6, (w) => ivaChime(w, [79, 84, 88], 0.1));
  // adegan 4: perjalanan belajar, centang tiap tahap
  [0.9, 2, 3.2, 4.5, 5.8, 7.2].forEach((t, j) =>
    at(O[3] + t, (w) => {
      ivaPop(w, 650, 0.08);
      ivaBell([72, 74, 76, 79, 81, 84][j] + 12, w + 0.03, 0.08, IVA.fb);
    }),
  );
  for (let t = 0.6; t < 7.2; t += 0.35) at(O[3] + t, (w) => ivaStep(w, 0.025));
  // adegan 5: dipanggil interview
  at(O[4] + 0.3, (w) => ivaRing(w, 1.44));
  at(O[4] + 1.1, ivaNotif);
  at(O[4] + 2.4, (w) => ivaWhoosh(w, 0.4, 0.12));
  at(O[4] + 2.5, (w) => {
    ivaCrackle(w, 1.9, 34);
    ivaChime(w, [72, 76, 79, 84, 88], 0.09, 0.07);
  });
  [2.6, 3.2, 3.8].forEach((t) => at(O[4] + t, ivaBoing));
  // adegan 6: penutup
  at(O[5] + 0.15, ivaImpact);
  at(O[5] + 0.2, (w) => ivaChime(w, [84, 91], 0.1, 0.05));
  at(O[5] + 0.5, (w) => ivaWhoosh(w, 0.5, 0.1));
  at(O[5] + 0.8, (w) => ivaBell(96, w, 0.05, IVA.fb));
  return E.sort((a, b) => a.t - b.t);
}
function ivaRiserAt(at, t, d) {
  at(t, (w) => ivaRiser(w, d));
}
// dijalankan tiap detak jam intro: jadwalkan bunyi 0,4 detik ke depan
function ivaRun() {
  if (!IV || IV.paused || S.ivm) return;
  // browser tanpa Web Audio (lama / bawaan aplikasi): intro tetap jalan tanpa musik dan efek, narasi tetap
  if (!(window.AudioContext || window.webkitAudioContext)) return;
  let ac;
  try {
    ac = muCtx();
  } catch (e) {
    return;
  }
  if (ac.state != 'running') return;
  if (!IVA.seg) ivaSeg();
  const ev = IVA.ev || (IVA.ev = ivaBuild()),
    until = IV.t + 0.4,
    now = ac.currentTime;
  for (const e of ev)
    if (e.t >= IVA.at && e.t < until)
      try {
        e.f(now + 0.03 + Math.max(0, e.t - IV.t));
      } catch (x) {}
  IVA.at = until;
}
/* ---- narasi ---- */
function ivaVoice() {
  if (!window.speechSynthesis) return null;
  const vs = speechSynthesis.getVoices().filter((v) => /^(id|in)[-_]/i.test(v.lang) || /indones/i.test(v.name));
  const sc = (v) => (/natural|online|neural/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (/gadis|damayanti|female|wanita/i.test(v.name) ? 1 : 0);
  return vs.sort((a, b) => sc(b) - sc(a))[0] || null;
}
if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => {}); // memancing daftar suara dimuat lebih awal
function ivaDuck(on) {
  IVA.spk = on;
  if (IVA.mb) IVA.mb.gain.setTargetAtTime(on ? 0.4 : 1, AC.currentTime, 0.15);
}
// kalimat berikutnya antre (tidak memotong yang sedang dibacakan); jeda, lompat, dan bisu menghentikannya lewat ivaStop()
const IVSAY = false; // narasi suara dimatikan atas permintaan pemilik (terdengar seperti AI); teks tetap tampil, musik dan efek tetap
function ivaSay(tx) {
  if (!IVSAY) return;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  const tok = IVA.tok;
  if (!IV || IV.paused || S.ivm) return;
  const v = ivaVoice();
  if (!v) {
    if (!IVA.nov && speechSynthesis.getVoices().length) {
      IVA.nov = 1;
      toast('Perangkat ini belum punya suara bahasa Indonesia, jadi narasi tampil sebagai teks saja.', 'info');
    }
    return;
  }
  // jeda sedikit: beberapa browser membuang ucapan yang langsung menyusul cancel()
  setTimeout(() => {
    if (tok != IVA.tok || !IV || IV.paused || S.ivm) return;
    const u = new SpeechSynthesisUtterance(tx.replace(/FolioKit/g, 'Folio Kit').replace(/\bCV\b/g, 'C V'));
    u.voice = v;
    u.lang = v.lang;
    u.rate = 1.03;
    u.pitch = 1.05;
    u.onstart = () => tok == IVA.tok && ivaDuck(1);
    u.onend = u.onerror = () => tok == IVA.tok && ivaDuck(0);
    speechSynthesis.speak(u);
  }, 80);
}
function ivMute() {
  S.ivm = S.ivm ? 0 : 1;
  save();
  const b = document.getElementById('ivsn');
  if (b) {
    b.innerHTML = I(S.ivm ? 'mute' : 'vol');
    b.setAttribute('aria-label', S.ivm ? 'Nyalakan suara' : 'Bisukan suara');
  }
  if (S.ivm) ivaStop();
  else if (IV) {
    IVA.at = IV.t;
    const tx = document.getElementById('ivtx');
    if (tx && !IV.paused) ivaSay(tx.textContent);
  }
}

/* ===== homepage: judul muncul per kata & sorotan kursor ===== */
function wTitle() {
  const h = document.querySelector('.wel h1');
  if (!h || h.dataset.sp) return;
  h.dataset.sp = 1;
  if (RM.matches) return;
  let k = 0;
  [...h.childNodes].forEach((n) => {
    if (n.nodeType == 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) {
          f.appendChild(document.createTextNode(w));
          return;
        }
        const sp = document.createElement('span');
        sp.className = 'w';
        sp.style.animationDelay = 0.25 + k++ * 0.09 + 's';
        sp.textContent = w;
        f.appendChild(sp);
      });
      n.replaceWith(f);
    } else if (n.nodeType == 1 && n.classList.contains('shine')) {
      const sp = document.createElement('span');
      sp.className = 'w';
      sp.style.animationDelay = 0.25 + k++ * 0.09 + 's';
      n.replaceWith(sp);
      sp.appendChild(n);
    }
  });
}
function wSpot() {
  const w = document.querySelector('.wel');
  if (!w || !HOV.matches) return;
  w.addEventListener(
    'pointermove',
    (e) => {
      const r = w.getBoundingClientRect();
      w.style.setProperty('--mx', e.clientX - r.left + 'px');
      w.style.setProperty('--my', e.clientY - r.top + 'px');
    },
    { passive: true },
  );
}

/* ===== homepage: jaring titik bergerak (ikut kursor) ===== */
const LITE = (() => {
  try {
    const n = navigator,
      c = n.connection || {};
    return (
      (n.hardwareConcurrency && n.hardwareConcurrency <= 4) ||
      (n.deviceMemory && n.deviceMemory <= 4) ||
      c.saveData === true ||
      matchMedia('(hover:none) and (max-width:760px)').matches
    );
  } catch (e) {
    return false;
  }
})();
document.documentElement.classList.toggle('lite', LITE);
document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('hid', document.hidden));
/* titik-titik jaringan halaman awal (wNet, #wcv) dihapus atas permintaan pemilik supaya lebih ringan */

/* ===== materi: gambaran singkat beranimasi (mesin linimasa sederhana) ===== */
const CUR =
  '<svg viewBox="0 0 18 22"><path d="M1 1 L1 17 L5.5 12.8 L9 20 L12 18.6 L8.6 11.6 L14.5 11.6 Z" fill="#0f2b66" stroke="#fff" stroke-width="1.4"/></svg>';
const VCAP = [
  'CV bilang kamu bisa. Portofolio menunjukkan buktinya, jadi perekrut lebih yakin.',
  'Lima bagian, dibaca dari atas ke bawah. Bagian karya yang paling banyak dilihat.',
  'Semua karya disaring dulu: relevan, berkualitas, dan jelas buktinya. Yang lolos cukup 3 sampai 6.',
  'Empat menu yang paling sering dipakai: Desain (template), Teks, Elemen, dan Unggahan.',
  'Rapi itu soal layout, warna, tipografi, dan gaya yang konsisten di semua halaman.',
  'Kerjakan berurutan: pilih template, isi data, masukkan karya, lalu rapikan.',
  'Cek dulu, simpan dalam format yang pas, lalu bagikan dengan akses hanya lihat.',
  'Nilai dirimu dengan skala 1 sampai 4, lalu perbaiki yang paling penting dulu.',
];
const VIS = [
  () => `<div class="vis" data-len="7.5">
 <div class="a vp vdoc" style="left:5%;top:7%;width:37%;height:64%"><div class="vhd"><span class="vav"></span><div><b class="vt">Nadia Putri</b><small>CV · Desainer Grafis</small></div></div>${[80, 62, 72, 50].map((w, k) => `<i class="vl grow" data-on="${0.4 + k * 0.3}" style="width:${w}%"></i>`).join('')}<span class="vtag" data-on="1.9">"Aku jago desain"</span></div>
 <div class="a vvs pop" data-on="2.5" style="left:50%;top:44%">vs</div>
 <div class="a vp vdoc" style="left:58%;top:7%;width:37%;height:64%"><div class="vhd"><span class="vav"></span><div><b class="vt">Portofolio</b><small>3 karya pilihan</small></div></div><div class="vtiles">${[['linear-gradient(160deg,#1e4fb0,#7c3aed)', 'Poster'], ['linear-gradient(160deg,#fde68a,#f59e0b)', 'Logo'], ['linear-gradient(160deg,#a5f3fc,#38bdf8)', 'Feed']].map((c, k) => `<i class="pop vimg" data-on="${3 + k * 0.3}" style="background:${c[0]}"><em>${c[1]}</em></i>`).join('')}</div><span class="vtag ok" data-on="4.1">✓ Ada buktinya</span></div>
 <div class="a vban" data-on="4.9">Perekrut lebih yakin karena ada bukti</div></div>`,
  () => {
    const R = ['Profil', 'Pendidikan & pengalaman', 'Skill', 'Karya', 'Kontak'];
    return `<div class="vis" data-len="8">
 ${R.map((r, k) => `<div class="a vrow slide ${k == 3 ? 'key' : ''}" data-on="${0.4 + k * 0.55}" style="top:${8 + k * 17}%">${'<em>' + (k + 1) + '</em>'}${r}${k == 3 ? ' <small style="margin-left:auto;color:#7c3aed">paling dilihat</small>' : ''}</div>`).join('')}
 <div class="a vpage v1p" style="left:64%;top:8%;width:28%;height:84%">${[
   [18, '50%'],
   [12, '80%'],
   [12, '65%'],
   [38, '100%'],
   [10, '55%'],
 ]
   .map(
     (b, k) =>
       `<i class="pop ${k == 3 ? 'hi' : ''}" data-on="${0.4 + k * 0.55}" style="height:${b[0]}%;width:${b[1]}"></i>`,
   )
   .join('')}</div></div>`;
  },
  () => {
    const F = [
      ['ART', 1],
      ['GAME', 0],
      ['LOGO', 1],
      ['SERT', 0],
      ['FEED', 1],
      ['FOTO', 0],
    ];
    return `<div class="vis" data-len="8.5">
 ${F.map((f, k) => `<div class="a vfile ${f[1] ? '' : 'bad'}" data-on="${0.2 + k * 0.12}" data-off="${1.95 + [4, 2, 0, 1, 3, 5][k] * 0.45}" data-path="0:${10 + k * 16},30;${1.4 + [4, 2, 0, 1, 3, 5][k] * 0.45}:50,54" style="left:${10 + k * 16}%;top:30%">${f[0]}</div>`).join('')}
 <div class="a vfun" data-on="0.6"></div><div class="a vlab" data-on="0.8" style="left:4%;top:4%;padding:3px 9px;border-radius:99px;background:#fff;box-shadow:inset 0 0 0 1px #bcd6f6">Saringan: relevan · berkualitas · terbukti</div>
 ${['#93c5fd', '#fcd34d', '#c4b5fd'].map((c, k) => `<div class="a vout pop" data-on="${4.4 + k * 0.35}" style="left:${36 + k * 14}%;top:82%;background:${c}"></div>`).join('')}
 <div class="a vlab v2l" data-on="5.6" style="left:72%;top:76%">3–6 karya terbaik</div><div class="a vlab" data-on="3.6" style="left:4%;top:52%;color:#b91c1c">✗ tidak nyambung<br>dibuang</div></div>`;
  },
  () => {
    const M2 = [
      ['Desain', 28],
      ['Teks', 44],
      ['Elemen', 60],
      ['Unggahan', 76],
    ];
    const cx = (k) => 14.5,
      cy = (k) => [33, 46, 59, 72][k];
    return `<div class="vis" data-len="9">
 <div class="a ved"><div class="bar">Canva</div><div class="vsd">${[0, 1, 2, 3].map((k) => `<i style="top:${10 + k * 20}%"></i>`).join('')}</div><div class="cv">
  <div class="a" data-on="1.6" style="left:0;top:0;width:32%;height:100%;background:#1e4fb0;border-radius:4px 0 0 4px"></div>
  <div class="a vl grow" data-on="3.4" style="left:40%;top:16%;width:40%;height:12%;background:#123a8f"></div>
  <div class="a pop" data-on="5.2" style="left:40%;top:44%;width:16%;height:30%;border-radius:50%;background:#c4b5fd"></div>
  <div class="a pop" data-on="7" style="left:62%;top:40%;width:28%;height:40%;border-radius:6px;background:linear-gradient(135deg,#93c5fd,#fcd34d)"></div></div></div>
 ${M2.map((m, k) => `<div class="a vtip" data-on="${0.9 + k * 1.8}" data-off="${2 + k * 1.8}" style="left:20%;top:${[30, 43, 56, 69][k]}%">${m[0]}</div>`).join('')}
 <div class="a vcur" data-on="0.2" data-path="0:60,80;0.8:14,32;2.6:14,45;4.4:14,58;6.2:14,71;7.6:62,60" style="left:60%;top:80%">${CUR}</div></div>`;
  },
  () => `<div class="vis" data-len="8">
 <div class="a vcell" style="left:2%"><div class="a vbx" data-path="0:12,18;1:12,14" style="left:12%;top:18%"></div><div class="a vbx" data-path="0:58,30;1:60,14" style="left:58%;top:30%;background:#c4b5fd"></div><div class="a vbx" data-path="0:20,52;1:12,44" style="left:20%;top:52%;width:74%;background:#fcd34d"></div><span class="vlab">Layout</span></div>
 <div class="a vcell" style="left:26.5%">${[
   ['#2d6fd6', 60],
   ['#93c5fd', 30],
   ['#fcd34d', 10],
 ]
   .map(
     (c, k) =>
       `<div class="a vsw grow" data-on="${2.2 + k * 0.3}" style="left:${10 + k * 28}%;width:24%;background:${c[0]}"></div><div class="a vlab" data-on="${2.4 + k * 0.3}" style="left:${10 + k * 28}%;top:16%;width:24%;text-align:center;font-size:10px">${c[1]}%</div>`,
   )
   .join('')}<span class="vlab">Warna</span></div>
 <div class="a vcell" style="left:51%"><div class="a vaa pop" data-on="3.6">Aa</div>${[70, 50, 60].map((w, k) => `<i class="a vl grow" data-on="${4 + k * 0.25}" style="left:12%;top:${52 + k * 10}%;width:${w}%;height:${k ? 6 : 9}px"></i>`).join('')}<span class="vlab">Tipografi</span></div>
 <div class="a vcell" style="left:75.5%">${[0, 1, 2].map((k) => `<div class="a vmini" style="left:${6 + k * 31}%"><i class="vmh" data-on="${5.2 + k * 0.2}" style="opacity:1;transform:none"></i></div>`).join('')}<div class="a vlab v5k" data-on="5.9" style="left:0;right:0;top:70%;text-align:center;color:#15803d">✓ sama semua</div><span class="vlab">Konsistensi</span></div></div>`,
  () => {
    const ST = ['Template', 'Isi data', 'Karya', 'Rapikan'];
    return `<div class="vis" data-len="8">
 <div class="a vtrack"></div><div class="a vfill grow" data-on="0.3" style="width:76%;transition:transform 5.4s linear,opacity .3s"></div>
 ${ST.map((t, k) => `<div class="a vnode" data-on="${0.6 + k * 1.6}" style="left:${12 + k * 25.3}%;top:18%;opacity:1;transform:none">${k + 1}</div><div class="a vlab" style="left:${12 + k * 25.3}%;top:30%;transform:translateX(-50%)">${t}</div>`).join('')}
 <div class="a vpage" style="left:34%;top:44%;width:32%;height:50%;flex-direction:row;flex-wrap:wrap;align-content:flex-start;gap:4px">
  <i class="pop" data-on="0.8" style="width:100%;height:18%;background:#2d6fd6"></i><i class="grow" data-on="2.4" style="width:70%;height:9%"></i><i class="grow" data-on="2.6" style="width:50%;height:9%"></i>
  ${['#93c5fd', '#fcd34d', '#c4b5fd'].map((c, k) => `<i class="pop" data-on="${4 + k * 0.25}" style="width:30%;height:34%;background:${c}"></i>`).join('')}</div>
 <div class="a vlab pop" data-on="5.8" style="left:68%;top:56%;color:#15803d">✓ rapi &amp; siap</div></div>`;
  },
  () => `<div class="vis" data-len="8">
 <div class="a vpage v6p" style="left:6%;top:12%;width:24%;height:70%"><i style="height:18%;width:60%;background:#2d6fd6"></i><i style="height:8%;width:85%"></i><i style="height:8%;width:70%"></i><i style="height:30%;width:100%;background:#c4b5fd"></i></div>
 ${['Ejaan', 'Gambar', 'Tautan'].map((c, k) => `<div class="a vck slide v6c" data-on="${0.6 + k * 0.5}" style="left:33%;top:${20 + k * 18}%"><b>✓</b>${c}</div>`).join('')}
 ${[
   ['PDF', '#dc2626', 'Lamaran via email'],
   ['PNG', '#2d6fd6', 'Media sosial'],
   ['🔒', '#16a34a', 'Tautan hanya lihat'],
 ]
   .map(
     (b, k) =>
       `<div class="a vbadge v6b" data-on="${2.8 + k * 0.6}" data-path="0:66,${22 + k * 28};${2.8 + k * 0.6}:58,${22 + k * 28}" style="left:66%;top:${22 + k * 28}%"><i style="background:${b[1]}">${b[0]}</i><span>${b[2]}</span></div>`,
   )
   .join('')}</div>`,
  () => `<div class="vis" data-len="9">
 ${[
   ['Kelengkapan isi', 75, '#2d6fd6'],
   ['Kerapian desain', 50, '#f59e0b'],
   ['Kesan pertama', 75, '#2d6fd6'],
 ]
   .map(
     (r, k) =>
       `<div class="a vrub" style="top:${22 + k * 24}%"><span>${r[0]}</span><div class="tr2"></div><div class="fl grow" data-on="${0.5 + k * 0.4}" style="width:${r[1]}%;background:${r[2]}"></div>${k == 1 ? `<div class="fl grow" data-on="4.4" style="width:100%;background:#16a34a"></div>` : ''}</div>`,
   )
   .join('')}
 <div class="a vlab pop v7l" data-on="2.6" data-off="4.4" data-x="v7l" style="left:34%;top:38%;font-size:12px;color:#b45309;background:#fef3c7;padding:2px 8px;border-radius:99px">perlu diperbaiki</div><div class="a vlab pop v7l" data-on="4.6" style="left:34%;top:38%;font-size:12px;color:#15803d;background:#dcfce7;padding:2px 8px;border-radius:99px">sudah diperbaiki ✓</div>
 ${[
   ['Informasi salah', '#dc2626'],
   ['Desain besar', '#f59e0b'],
   ['Detail kecil', '#2d6fd6'],
 ]
   .map(
     (o, k) =>
       `<div class="a vord slide" data-on="${5.4 + k * 0.45}" style="top:${18 + k * 24}%"><em style="background:${o[1]}">${k + 1}</em>${o[0]}</div>`,
   )
   .join('')}
 <div class="a vlab vol" data-on="5.2" style="left:64%;top:6%">Urutan perbaikan</div></div>`,
];
let visIds = [];
function visRun(root) {
  const len = +root.dataset.len || 8,
    els = [...root.querySelectorAll('[data-on]')],
    mv = [...root.querySelectorAll('[data-path]')].map((e) => ({
      e,
      p: e.dataset.path.split(';').map((x) => {
        const [a, b] = x.split(':');
        return [+a, b.split(',')];
      }),
    }));
  // gerakan memakai translate (diurus kartu grafis) dari titik awal, bukan left/top yang memaksa hitung ulang tata letak tiap frame;
  // satuan cqw/cqh mengikuti ukuran kotak .vis, jadi tetap pas saat layar berubah ukuran
  const pos = (m, c) => {
    const o = m.p[0][1];
    m.e.style.left = o[0] + '%';
    m.e.style.top = o[1] + '%';
    m.e.style.translate = c[0] == o[0] && c[1] == o[1] ? '' : `calc(${c[0] - o[0]} * 1cqw) calc(${c[1] - o[1]} * 1cqh)`;
  };
  if (RM.matches) {
    els.forEach((e) => e.classList.add('on'));
    mv.forEach((m) => pos(m, m.p[m.p.length - 1][1]));
    return;
  }
  // jam sendiri yang hanya maju saat animasi berjalan: berhenti di posisinya saat mode hemat (IDLE),
  // tab tersembunyi, atau jendela terbuka, lalu lanjut dari situ
  let jalan = 0,
    lalu = performance.now();
  const tick = () => {
      if (!root.isConnected) {
        clearInterval(id);
        return;
      }
      const kini = performance.now();
      if (IDLE || document.hidden || document.documentElement.classList.contains("shon")) {
        lalu = kini;
        return;
      }
      jalan += kini - lalu;
      lalu = kini;
      const t = (jalan / 1000) % len;
      els.forEach((e) => {
        const on = +e.dataset.on,
          off = e.dataset.off ? +e.dataset.off : len - 0.45;
        e.classList.toggle('on', t >= on && t < off);
      });
      mv.forEach((m) => {
        let c = m.p[0][1];
        for (const [a, b] of m.p) if (t >= a) c = b;
        const k = c.join();
        if (m.e._c !== k) {
          m.e._c = k;
          pos(m, c);
        }
      });
    };
  tick();
  const id = setInterval(tick, 90);
  visIds.push(id);
}
function visStart() {
  visIds.forEach(clearInterval);
  visIds = [];
  document.querySelectorAll('#pb .vis').forEach(visRun);
}
function visReplay(b) {
  const v = b.closest('.vcard,.sld').querySelector('.vis'),
    n = v.cloneNode(true);
  n.querySelectorAll('.on').forEach((e) => e.classList.remove('on'));
  v.replaceWith(n);
  visRun(n);
}
/* sorotan kata kunci */
const KW = [
  'bukti',
  'buktinya',
  'karya',
  'kemampuan',
  'tiga saringan',
  'satu kalimat',
  '5 sampai 8',
  'Bagian paling penting',
  'masih aktif',
  'Tiga sampai enam',
  'Maksimal dua',
  'gaya yang sama',
  'kalimat pendek',
  '2 sampai 3 baris',
  'hanya lihat',
  'kesalahan informasi',
  'minimal 3',
  'pendapat orang lain',
  '10 detik',
  'saling melengkapi',
];
function hl(t) {
  t = glo(t);
  let n = 0;
  const used = new Set();
  for (const k of KW) {
    if (n >= 2) break;
    const re = new RegExp('(^|[^\\p{L}])(' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\p{L}])', 'iu');
    if (re.test(t) && !used.has(k.toLowerCase())) {
      t = t.replace(re, (m, a, b) => a + '<mark class="hl">' + b + '</mark>');
      used.add(k.toLowerCase());
      n++;
    }
  }
  return t;
}

/* kotak tambahan di tiap bagian materi: daftar, langkah bernomor, atau dua contoh yang dibandingkan */
function pbH(b) {
  if (!b) return '';
  if (b.x)
    return `<div class="s-two pbx">${[b.x, b.y].map((c, j) => `<div class="s-box${b.s ? '' : j ? ' t' : ' w'}"><h4>${I(b.s ? (j ? 'star' : 'doc') : j ? 'chk' : 'x')} ${c[0]}</h4><p>${c[1]}</p></div>`).join('')}</div>`;
  const t = b.n ? 'ol' : 'ul';
  return `<div class="s-box pbx"><h4>${I(b.n ? 'task' : 'chk')} ${b.k}</h4><${t}>${b.l.map((x) => `<li>${x}</li>`).join('')}</${t}></div>`;
}

/* ===== mode cerita: slide berurutan per materi ===== */
const TK = [
  [
    'Portofolio itu bukti kemampuan, bukan sekadar daftar.',
    'CV dan portofolio saling melengkapi.',
    'Dengan bukti karya, perekrut lebih cepat yakin.',
  ],
  [
    'Lima bagian: profil, pendidikan dan pengalaman, skill, karya, kontak.',
    'Karya adalah bagian yang paling penting.',
    'Tiap skill sebaiknya punya bukti karya.',
  ],
  [
    'Pilih yang relevan dengan posisi yang kamu lamar.',
    'Cukup 3 sampai 6 karya terbaik. Tugas kuliah dan organisasi juga boleh.',
    'Tulis peran dan hasil di setiap karya.',
  ],
  [
    'Pakai ukuran Presentasi (16:9) atau Website.',
    'Menu utama: Desain, Teks, Elemen, Unggahan.',
    'Pertahankan susunan template supaya tetap rapi.',
  ],
  [
    'Beri ruang kosong dan jarak yang sama.',
    'Satu warna utama, satu pendukung, sisanya netral.',
    'Maksimal dua jenis huruf, gayanya konsisten.',
  ],
  [
    'Urutannya: template, konten, karya, tampilan.',
    'Kalimat pendek, keterangan karya 2 sampai 3 baris.',
    'Rapikan satu halaman dulu, baru lanjut.',
  ],
  [
    'Cek ejaan, gambar, dan tautan sebelum dibagikan.',
    'Minta izin dan samarkan data orang lain.',
    'PDF untuk email, tautan "hanya lihat" untuk versi online.',
  ],
  [
    'Nilai dengan skala 1 sampai 4, targetnya minimal 3.',
    'Perbaiki kesalahan informasi lebih dulu.',
    'Minta pendapat orang lain.',
  ],
];
const SIC = [
  ['doc', 'copy', 'target', 'star'],
  ['home', 'book', 'spark', 'lap', 'flag'],
  ['eye', 'target', 'bulb', 'map'],
  ['lap', 'copy', 'doc', 'spark'],
  ['map', 'star', 'doc', 'copy'],
  ['copy', 'doc', 'lap', 'spark'],
  ['eye', 'lock', 'dl', 'send', 'target'],
  ['task', 'eye', 'ref', 'bulb'],
];
// hasil pre-test untuk materi ini, supaya pengguna tahu seberapa pelan perlu membacanya
function preL(i) {
  const n = preMt(i),
    t = qMn(i);
  return n == null
    ? ''
    : `<div class="fb n">${I('bulb')}<span>Di pre-test kamu benar ${n} dari ${t} soal bagian ini. ${n == t ? 'Modalnya sudah ada, sekarang tinggal dipraktikkan.' : n ? 'Lengkapi yang masih kurang.' : 'Baca pelan-pelan, nanti dites lagi di akhir.'}</span></div>`;
}
function slides(i) {
  const m = M[i],
    c = COVC[i],
    o = [];
  o.push(
    `<div class="st1" style="display:flex;align-items:center;justify-content:space-between;gap:10px"><div class="s-h" style="margin-bottom:0">${I('play')} Gambaran singkat</div><button class="link" onclick="visReplay(this)">${I('rst')} Putar ulang</button></div><div style="height:12px"></div><div class="st2">${VIS[i]()}<p class="vcap">${VCAP[i]}</p></div><div class="s-goal st3">${I('target')}<span><b>Di materi ini:</b> ${m.s}</span></div>`,
  );
  o.push(`<div class="s-h st1">${I('target')} Tujuan belajar</div><p class="small st2" style="margin-bottom:10px">Setelah materi ini, kamu bisa:</p><div class="st2">${tjH(i)}${preL(i)}</div>`);
  m.p.forEach((x, j) =>
    o.push(
      `<div class="s-sub"><div class="st1"><div class="ill2" style="--c1:${c[0]};--c2:${c[1]}"><span class="o2"></span><span class="o1"></span><span class="core">${I(SIC[i][j] || 'book')}</span><b class="nb2">${j + 1}</b></div></div><div class="s-txt"><span class="s-num st2">Bagian ${j + 1} dari ${m.p.length}</span><h3 class="st2">${x[0]}</h3><p class="st3">${hl(x[1])}</p>${x[2] ? `<div class="st4">${pbH(x[2])}</div>` : ''}</div></div>`,
    ),
  );
  o.push(`<div class="s-h st1">${I('book')} Landasan teori</div><p class="small st2" style="margin-bottom:10px">Yang kamu pelajari tadi didukung oleh para ahli dan penelitian berikut.</p><div class="st2">${ldH(i)}</div>`);
  o.push(
    `<div class="s-h st1">${I('spark')} Coba sendiri</div><div class="exw st2">${exH(i)}</div>${i == 1 || i == 5 || i == 6 ? `<div class="st3" style="margin-top:12px"><button class="btn sm g" onclick="sheet('book')">${I('doc')} Lihat contoh portofolio jadi</button></div>` : ''}`,
  );
  o.push(
    `<div class="s-h st1">${I('bulb')} Hindari dan tips</div><div class="s-two st2"><div class="s-box w"><h4>${I('warn')} Yang sering salah</h4><ul>${m.h.map((x) => `<li>${x}</li>`).join('')}</ul></div><div class="s-box t"><h4>${I('bulb')} Tips</h4><p>${m.tip}</p></div></div>${m.v ? `<div class="st3" style="margin-top:14px"><p class="small" style="margin-bottom:6px">Video contoh</p>${ytB(m.v[0], m.v[1])}</div>` : ''}`,
  );
  o.push(`<div class="s-h st1">${I('target')} Evaluasi formatif · 3 soal</div><div class="st2">${fqH(i)}</div>`);
  o.push(`<div class="s-h st1">${I('lap')} Kerjakan buat portofoliomu</div><div class="st2">${kmH(i)}</div>`);
  o.push(
    `<div class="s-h st1">${I('chk')} Yang perlu kamu ingat</div><ul class="sumL">${TK[i].map((t, k) => `<li style="--k:${k}"><b>${I('chk')}</b>${t}</li>`).join('')}</ul><p class="small st4"></p>`,
  );
  return o;
}
const SL = { k: 0 };
function slShow(k, dir) {
  const t = document.getElementById('slt');
  if (!t) return;
  const all = [...t.children],
    n = all.length,
    i = cur.i;
  k = Math.max(0, Math.min(n - 1, k));
  const fqk = all.findIndex((x) => x.querySelector('.fqw'));
  if (fqk >= 0 && k > fqk && !fqOk(i) && !(S.prev && ROLE.edit)) k = fqk;
  SL.k = k;
  R.sl = R.sl || {};
  R.sl[i] = k;
  S.sr = S.sr || {};
  if (k > (S.sr[i] || 0)) {
    S.sr[i] = k;
    save();
  }
  all.forEach((sd, j) => {
    const on = j == k;
    if (!on && sd.classList.contains('on')) unload(sd);
    sd.classList.toggle('on', on);
    sd.classList.remove('in-r', 'in-l');
    sd.setAttribute('aria-hidden', !on);
    if (on) {
      if (dir) {
        void sd.offsetWidth;
        sd.classList.add(dir > 0 ? 'in-r' : 'in-l');
      }
      sd.scrollTop = 0;
    }
  });
  document.querySelectorAll('#sdots i').forEach((d, j) => {
    d.classList.toggle('on', j == k);
    d.classList.toggle('done', j <= (S.sr[i] || 0) && j != k);
  });
  const c = document.getElementById('slc'),
    p = document.getElementById('slp'),
    nx = document.getElementById('sln');
  if (c) c.textContent = `${k + 1} / ${n}`;
  if (p) p.disabled = k == 0;
  if (nx) {
    const last = k == n - 1;
    nx.classList.remove('mph', 'ldb', 'done', 'run');
    nx.disabled = k == fqk && !fqOk(i) && !(S.prev && ROLE.edit);
    nx.style.width = nx.style.height = nx.style.minWidth = '';
    nx.innerHTML = last
      ? S.md[i]
        ? (i < 7 ? 'Materi berikutnya ' : mN() == 8 ? 'Ke aktivitas ' : 'Lanjut ') + I('arr')
        : 'Sudah paham ' + I('chk')
      : 'Lanjut ' + I('arr');
    nx.classList.toggle('shim', last && !S.md[i]);
  }
  visIds.forEach(clearInterval);
  visIds = [];
  if (k == 0) all[0].querySelectorAll('.vis').forEach(visRun);
}
function slStep(d) {
  const t = document.getElementById('slt');
  if (!t) return;
  const n = t.children.length;
  if (d > 0 && t.children[SL.k] && t.children[SL.k].querySelector('.fqw') && !fqGate(cur.i)) return;
  if (d > 0 && SL.k == n - 1) {
    const b = document.getElementById('sln');
    if (S.md[cur.i]) doneM(cur.i);
    else mDone(b, cur.i);
    return;
  }
  if (d < 0 && SL.k == 0) return;
  slShow(SL.k + d, d);
}
function slGo(k) {
  const i = cur.i;
  if (!S.md[i] && k > ((S.sr && S.sr[i]) || 0) + 1 && !(S.prev && ROLE.edit)) {
    toast('Ikuti urutannya ya, satu per satu.', 'info');
    return;
  }
  slShow(k, k > SL.k ? 1 : -1);
}
function slSwipe() {
  const pb = document.getElementById('pb');
  if (!pb) return;
  let x0 = null,
    y0 = 0;
  pb.addEventListener(
    'touchstart',
    (e) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    },
    { passive: true },
  );
  pb.addEventListener(
    'touchend',
    (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0,
        dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4 && !e.target.closest('.cmp,input,textarea'))
        slStep(dx < 0 ? 1 : -1);
      x0 = null;
    },
    { passive: true },
  );
}
function setMode(m) {
  S.mode = m;
  save();
  go('materi', cur.i);
}
function listDone(b, i) {
  if (!S.md[i]) {
    const rows = [...document.querySelectorAll('#pb .acc')].filter((a) => a.querySelector('.ic.num, .ic.req'));
    const left = rows.filter((a) => !a.classList.contains('seen')).length;
    if (left) {
      toast(`Buka dulu semua bagian isi materi. Masih ${left} lagi.`, 'info');
      sfx('no');
      return;
    }
  }
  if (!fqGate(i)) return;
  mDone(b, i);
}
/* ===== peta materi ===== */
const MSH = ['Konsep', 'Struktur', 'Isi', 'Canva', 'Desain', 'Membuat', 'Publikasi', 'Evaluasi'];
const MPOS = [
  [28, 6],
  [72, 17],
  [28, 28],
  [72, 39],
  [28, 50],
  [72, 61],
  [28, 72],
  [72, 83],
  [40, 95],
];
function mpath(n = MPOS.length - 1) {
  let d = `M${MPOS[0][0]} ${MPOS[0][1]}`;
  for (let k = 1; k <= n; k++) {
    const a = MPOS[k - 1],
      b = MPOS[k],
      my = (a[1] + b[1]) / 2;
    d += ` C${a[0]} ${my} ${b[0]} ${my} ${b[0]} ${b[1]}`;
  }
  return d;
}
function mapInner(i) {
  const d = mpath(),
    done = mN(),
    pr = Math.min(1, done / 8) * 100;
  const nodes = MSH.map((t, k) => {
    const lk = lock('materi', k),
      st = S.md[k] ? 'ok' : k == i ? 'on' : lk ? 'lk' : '';
    return `<div class="mnd ${st}" style="left:${MPOS[k][0]}%;top:${MPOS[k][1]}%"><button onclick="go('materi',${k})" aria-label="Materi ${k + 1}: ${M[k].t}${lk ? ' (terkunci)' : ''}">${S.md[k] ? I('chk') : lk ? I('lock') : k + 1}</button>${S.md[k] ? '<span class="stx">★</span>' : ''}<small>${t}</small></div>`;
  }).join('');
  const fin = lock('akt');
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="mp0" d="${d}"/>${done ? `<path class="mp1" d="${mpath(done)}"/>` : ''}<path class="mp2" d="${d}"/></svg>${nodes}<div class="mnd fin ${fin ? 'lk' : ''}" style="left:${MPOS[8][0]}%;top:${MPOS[8][1]}%"><button onclick="go('akt')" aria-label="Aktivitas">${I(fin ? 'lock' : 'task')}</button><small>Aktivitas</small></div><div class="mme" data-k="${i}" style="left:${MPOS[i][0]}%;top:${MPOS[i][1]}%"><span>${esc((S.name || 'K')[0].toUpperCase())}</span></div>`;
}
function mapH(i) {
  return `<h3><span>Peta materi</span><span style="color:#2d6fd6">${mN()}/8</span></h3><div class="mapb">${mapInner(i)}</div>`;
}
function mapAnim() {
  const me = document.querySelector('.mapr .mme');
  if (!me || RM.matches) return;
  const k = +me.dataset.k,
    from = S.mk != null ? S.mk : k;
  if (from !== k && MPOS[from]) {
    me.style.transition = 'none';
    me.style.left = MPOS[from][0] + '%';
    me.style.top = MPOS[from][1] + '%';
    void me.offsetWidth;
    me.style.transition = '';
    requestAnimationFrame(() => {
      me.style.left = MPOS[k][0] + '%';
      me.style.top = MPOS[k][1] + '%';
    });
  }
  S.mk = k;
  save();
}
/* ===== Contoh portofolio jadi (16:9, benar vs kurang tepat) ===== */
const BKF = (n, t) =>
  `<div class="pgf"><span>Nadia Putri · Portofolio Desain Grafis</span><span>${t ? t + ' · ' : ''}${String(n).padStart(2, '0')} / 08</span></div>`;
const BKAV = `<svg viewBox="0 0 120 120" class="pgav"><circle cx="60" cy="60" r="60" fill="#F4C7B8"/><path d="M22 120c4-26 20-38 38-38s34 12 38 38z" fill="#1D3557"/><path d="M50 84l10 12 10-12" fill="#F8F5F0"/><rect x="53" y="66" width="14" height="18" rx="6" fill="#E9A98B"/><circle cx="60" cy="52" r="22" fill="#F1B596"/><path d="M37 52c0-18 11-28 25-28 13 0 22 9 22 22-7-6-17-9-27-8-6 4-10 10-12 17-4 0-6-1-8-3z" fill="#2B2D42"/><circle cx="64" cy="22" r="9" fill="#2B2D42"/><circle cx="68" cy="53" r="1.8" fill="#2B2D42"/><circle cx="55" cy="53" r="1.8" fill="#2B2D42"/><path d="M57 61q4 3 8 0" stroke="#9A3412" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
const BKPOSTER = `<div class="art-poster"><i class="c1"></i><i class="c2"></i><div class="bk1"></div><div class="bk2"></div><div class="bk3"></div><small>12–14 MEI 2026 · AULA UTAMA</small><b>FESTIVAL<br>LITERASI<br>KAMPUS</b><span>Baca. Diskusi. Berkarya.</span><em>Gratis untuk mahasiswa</em></div>`;
const BKLOGO = (bad) =>
  bad
    ? `<div class="art-logobad"><b>Kopi Senja!!</b><small>~ ngopi yuk ~</small></div>`
    : `<svg viewBox="0 0 120 120" class="art-logo"><circle cx="60" cy="60" r="56" fill="#1D3557"/><path d="M28 70a32 32 0 0164 0z" fill="#E76F51"/><path d="M20 70h80" stroke="#F8F5F0" stroke-width="3"/><path d="M44 78h32l-4 16a6 6 0 01-6 5H54a6 6 0 01-6-5z" fill="#F8F5F0"/><path d="M76 82h4a5 5 0 010 10h-6" fill="none" stroke="#F8F5F0" stroke-width="3"/><path d="M52 40c-3 4 3 6 0 10M60 36c-3 4 3 6 0 10M68 40c-3 4 3 6 0 10" stroke="#F8F5F0" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
const BKCUP = `<svg viewBox="0 0 120 150" class="art-cup"><ellipse cx="60" cy="140" rx="38" ry="6" fill="#00000018"/><path d="M24 30h72l-8 104a8 8 0 01-8 7H40a8 8 0 01-8-7z" fill="#F8F5F0" stroke="#E5E0D8" stroke-width="2"/><rect x="20" y="20" width="80" height="14" rx="5" fill="#1D3557"/><circle cx="60" cy="84" r="20" fill="#1D3557"/><path d="M45 88a15 15 0 0130 0z" fill="#E76F51"/><path d="M42 88h36" stroke="#F8F5F0" stroke-width="1.6"/></svg>`;
const BKFEED = [
  `<div class="ig" style="background:#1D3557;color:#F8F5F0"><small>OPEN RECRUITMENT</small><b>Divisi Kreatif 2026</b><i style="background:#E76F51"></i></div>`,
  `<div class="ig" style="background:#F8F5F0;color:#1D3557"><small>TIPS</small><b>3 cara bikin poster yang enak dibaca</b><em>1 · 2 · 3</em></div>`,
  `<div class="ig" style="background:#E76F51;color:#fff"><b style="font-size:20px">"Desain yang baik itu jelas."</b></div>`,
  `<div class="ig" style="background:#F8F5F0;color:#1D3557"><small>DATA</small><span class="bars"><i style="height:40%"></i><i style="height:65%"></i><i style="height:85%;background:#E76F51"></i></span><b>Pengikut naik 40%</b></div>`,
  `<div class="ig" style="background:#2A4A73;color:#fff"><small>ACARA</small><b>Webinar Portofolio</b><em>Sabtu, 19.00</em></div>`,
  `<div class="ig" style="background:#F4C7B8;color:#1D3557"><small>GESER →</small><b>Behind the scene festival</b></div>`,
];
const BKFEEDBAD = [
  `<div class="ig" style="background:linear-gradient(45deg,#ff0,#f0f);color:#00f;font-family:'Comic Sans MS',cursive"><b>OPREC!!!</b></div>`,
  `<div class="ig" style="background:#0f0;color:#f00;font-family:Impact,sans-serif"><b>TIPS DESAIN</b></div>`,
  `<div class="ig" style="background:#fff;color:#ccc"><small>quote hari ini kata2 bijak buat kalian semua yang lagi semangat kuliah dan organisasi</small></div>`,
  `<div class="ig" style="background:#000;color:#ff0;font-family:'Courier New',monospace"><b>DATA</b></div>`,
  `<div class="ig" style="background:#f60;color:#00f;font-family:Georgia,serif"><b>WEBINAR</b></div>`,
  `<div class="ig" style="background:repeating-linear-gradient(45deg,#f9c,#f9c 8px,#9cf 8px,#9cf 16px)"><b style="color:#fff">BTS</b></div>`,
];
const BKP2 = [
  {
    t: 'Sampul',
    g: `<div class="pg pgg"><div class="pgcov"><div><span class="pgk">PORTOFOLIO 2026</span><h1>Nadia Putri</h1><p class="pgsub">Desainer Grafis · Fresh Graduate</p><p class="pgtag">Poster, identitas brand, dan konten media sosial yang jelas dan mudah diingat.</p><div class="pgbar"><i></i><i></i></div></div><div class="pgstack"><div class="s1">${BKPOSTER}</div><div class="s2">${BKLOGO()}</div><div class="s3">${BKFEED[0]}</div></div></div>${BKF(1)}</div>`,
    gn: [
      [37, 30, 'Nama dan posisi langsung terbaca', 'Dalam 3 detik pembaca tahu siapa dia dan melamar sebagai apa.'],
      [47, 50, 'Satu kalimat nilai jual', 'Menjelaskan bidangnya tanpa paragraf panjang.'],
      [94, 18, 'Cuplikan karya terbaik', 'Sampul sudah memamerkan karya, bikin penasaran buka halaman berikutnya.'],
    ],
    b: `<div class="pg pgb1"><b class="bt1">PORTOFOLIO SAYA!!!</b><span class="bs1">★</span><span class="bs2">✿</span><span class="bs3">♥</span><small class="bn1">by nadia</small><small class="bfile">Desain tanpa judul</small></div>`,
    bn: [
      [10, 17, 'Judul tidak memberi informasi', '"Portofolio saya" tidak menjelaskan siapa dan posisi apa.'],
      [80, 64, 'Hiasan dan warna berlebihan', 'Pelangi dan clip art bikin kesan tidak profesional.'],
      [16, 87, 'Nama kecil, posisi tidak ada', 'Hal terpenting justru paling susah dicari.'],
    ],
  },
  {
    t: 'Profil',
    g: `<div class="pg pgg"><div class="pgprof">${BKAV}<div><span class="pgk">TENTANG SAYA</span><h2>Halo, saya Nadia.</h2><p class="pgp">Lulusan Teknologi Pendidikan yang suka mengubah informasi rumit jadi visual yang gampang dipahami. Terbiasa mendesain untuk acara kampus dan UMKM.</p><div class="pgch"><span>Poster & publikasi</span><span>Identitas brand</span><span>Konten media sosial</span></div><div class="pgfact"><div><small>Domisili</small><b>Jakarta</b></div><div><small>Lulus</small><b>2026</b></div><div><small>Siap kerja</small><b>Penuh waktu</b></div></div></div></div>${BKF(2, 'Profil')}</div>`,
    gn: [
      [72, 30, 'Kalimat pembuka yang hangat', 'Singkat, langsung menyebut nama.'],
      [95, 44, 'Profil 2–3 kalimat', 'Fokus ke kekuatan dan bidang, bukan cerita hidup.'],
      [
        70,
        78,
        'Info cepat yang berguna',
        'Domisili, tahun lulus, dan ketersediaan menjawab pertanyaan pertama perekrut.',
      ],
    ],
    b: `<div class="pg pgb2"><h2>Tentang aku :)</h2><p>Halo semuanya!! Perkenalkan nama aku Nadia, aku lahir di Jakarta tanggal 5 Mei, aku anak kedua dari tiga bersaudara. Dari kecil aku suka menggambar dan nonton drama Korea. Waktu SD aku pernah juara lomba mewarnai. Aku orangnya rajin, jujur, ramah, mudah bergaul, dan suka belajar hal baru. Hobi aku masak, jalan-jalan, main game, dan dengerin musik. Cita-cita aku pengen jadi orang sukses dan membahagiakan orang tua...</p><small>Hobi: masak · traveling · game · musik · kucing</small></div>`,
    bn: [
      [50, 40, 'Paragraf terlalu panjang', 'Cerita hidup bikin perekrut berhenti membaca.'],
      [41, 90, 'Info tidak relevan', 'Hobi dan cita-cita umum tidak membuktikan kemampuan desain.'],
      [34, 11, 'Huruf dan warna campur aduk', 'Teks pucat di latar terang susah dibaca.'],
    ],
  },
  {
    t: 'Pendidikan & pengalaman',
    g: `<div class="pg pgg"><span class="pgk" style="position:absolute;left:56px;top:48px">PERJALANAN</span><h2 style="position:absolute;left:56px;top:66px">Pendidikan & pengalaman</h2><div class="pgtl">${[
      [
        '2025 · 3 bulan',
        'Magang Desainer Junior',
        'Agensi kreatif, Jakarta',
        'Membuat 40+ desain konten untuk 3 klien UMKM.',
      ],
      [
        '2024 – 2025',
        'Koordinator Divisi Kreatif',
        'Himpunan Mahasiswa',
        'Memimpin 6 orang dan menyusun panduan visual organisasi.',
      ],
      ['2022 – 2026', 'S1 Teknologi Pendidikan', 'Universitas Negeri Jakarta', 'Fokus pada desain media pembelajaran.'],
    ]
      .map(
        (x) =>
          `<div><span class="pgdot"></span><small>${x[0]}</small><b>${x[1]}</b><em>${x[2]}</em><p>${x[3]}</p></div>`,
      )
      .join('')}</div>${BKF(3, 'Perjalanan')}</div>`,
    gn: [
      [34, 29, 'Yang terbaru di atas', 'Pengalaman paling relevan langsung terlihat.'],
      [34, 55, 'Ada hasil yang terukur', '"40+ desain untuk 3 klien" lebih meyakinkan daripada "membuat desain".'],
      [95, 29, 'Cuma yang nyambung', 'Kegiatan yang tidak berkaitan dengan desain tidak dimasukkan.'],
    ],
    b: `<div class="pg pgb3"><h2>RIWAYAT PENDIDIKAN DAN PENGALAMAN</h2><p>SD Negeri 01 Jakarta (2010-2016)<br>SMP Negeri 5 Jakarta (2016-2019)<br>SMA Negeri 8 Jakarta (2019-2022)<br>S1 Teknologi Pendidikan (2022-sekarang)<br>Anggota paduan suara SMP<br>Panitia konsumsi 17 Agustus RT<br>Peserta seminar nasional (5 kali)<br>Magang di agensi kreatif<br>Ketua kelas kelas 4 SD<br>Anggota pramuka</p></div>`,
    bn: [
      [35, 16, 'Semua dimasukkan sejak SD', 'Perekrut fresh graduate cukup melihat jenjang terakhir.'],
      [72, 26, 'Tanpa peran dan hasil', 'Cuma daftar nama kegiatan, tidak ada yang dikerjakan.'],
      [57, 8, 'Tidak ada hierarki', 'Semua tulisan sama besar, mata bingung mulai dari mana.'],
    ],
  },
  {
    t: 'Skill',
    g: `<div class="pg pgg"><span class="pgk" style="position:absolute;left:56px;top:48px">KEAHLIAN</span><h2 style="position:absolute;left:56px;top:66px">Skill</h2><div class="pgsk">${[
      ['Desain', 'Layout dan tata letak', 'Tipografi', 'Warna dan kontras'],
      ['Aplikasi', 'Canva', 'Figma', 'Adobe Illustrator'],
      ['Kerja tim', 'Presentasi ide', 'Menerima masukan'],
    ]
      .map(
        (g) =>
          `<div><b>${g[0]}</b>${g
            .slice(1)
            .map((x) => `<span>${x}</span>`)
            .join('')}</div>`,
      )
      .join(
        '',
      )}</div><p class="pgproof">Bukti: semua skill desain di atas bisa dilihat di Karya 1 sampai 3.</p>${BKF(4, 'Keahlian')}</div>`,
    gn: [
      [31, 30, 'Dikelompokkan', 'Desain, aplikasi, dan kerja tim terpisah, gampang dipindai.'],
      [64, 30, 'Cuma 8 skill pilihan', 'Masih dalam batas 5 sampai 8, jadi tidak berlebihan.'],
      [53, 86, 'Ada buktinya', 'Skill dihubungkan ke karya, bukan sekadar klaim.'],
    ],
    b: `<div class="pg pgb4"><h2>MY SKILLS</h2><div>${[
      ['Photoshop', 95],
      ['Illustrator', 90],
      ['Canva', 100],
      ['Figma', 85],
      ['Microsoft Word', 100],
      ['Excel', 80],
      ['Public speaking', 75],
      ['Leadership', 90],
    ]
      .map((x) => `<p><span>${x[0]}</span><i><b style="width:${x[1]}%"></b></i><em>${x[1]}%</em></p>`)
      .join(
        '',
      )}</div><small>rajin · jujur · ramah · disiplin · kreatif · teliti · tanggung jawab · mudah bergaul · cepat belajar · suka tantangan</small></div>`,
    bn: [
      [50, 37, 'Persentase tidak berarti', '"Photoshop 95%" tidak bisa dibuktikan dan terkesan asal.'],
      [50, 79, 'Daftar sifat umum', 'Semua pelamar menulis rajin dan jujur. Tidak membedakan kamu.'],
      [95, 11, 'Tanpa bukti karya', 'Tidak ada satu pun skill yang dihubungkan ke hasil kerja.'],
    ],
  },
  {
    t: 'Karya 1 · Poster',
    g: `<div class="pg pgg"><div class="pgwork"><div class="pgart">${BKPOSTER}</div><div class="pgcase"><span class="pgk">KARYA 01 · POSTER ACARA</span><h2>Festival Literasi Kampus</h2>${[
      ['Masalah', 'Acara tahun lalu sepi karena publikasinya kurang menarik.'],
      ['Peranku', 'Desainer utama: konsep, poster, dan turunan media sosial.'],
      ['Alat', 'Canva dan Figma'],
    ]
      .map((x) => `<div class="pgrow"><small>${x[0]}</small><p>${x[1]}</p></div>`)
      .join(
        '',
      )}<div class="pgres"><div><b>1.200+</b><small>pengunjung</small></div><div><b>3x</b><small>lipat dari tahun lalu</small></div></div></div></div>${BKF(5, 'Karya')}</div>`,
    gn: [
      [34, 9, 'Karya tampil besar', 'Gambar jadi pusat perhatian di halamannya.'],
      [96, 32, 'Masalah, peran, alat', 'Pembaca paham konteks dan kontribusi pribadimu.'],
      [97, 66, 'Hasil dalam angka', 'Bukti dampak yang paling diingat perekrut.'],
    ],
    b: `<div class="pg pgb5"><h2>Poster</h2><div class="blurart">${BKPOSTER}</div><p>ini poster yang aku bikin</p></div>`,
    bn: [
      [31, 48, 'Gambar kecil dan buram', 'Resolusi rendah bikin karya bagus jadi terlihat jelek.'],
      [52, 62, 'Tanpa keterangan', 'Tidak ada masalah, peran, alat, maupun hasil.'],
      [18, 9, 'Judul tidak spesifik', '"Poster" saja tidak menjelaskan untuk apa dan siapa.'],
    ],
  },
  {
    t: 'Karya 2 · Logo',
    g: `<div class="pg pgg"><span class="pgk" style="position:absolute;left:56px;top:48px">KARYA 02 · REBRANDING UMKM</span><h2 style="position:absolute;left:56px;top:66px">Logo baru Kopi Senja</h2><div class="pglogo"><div class="pgba"><div>${BKLOGO(1)}<small>Sebelum</small></div><span class="pgar">→</span><div>${BKLOGO()}<small>Sesudah</small></div></div><div class="pgmock">${BKCUP}<div class="pgpal"><i style="background:#1D3557"></i><i style="background:#E76F51"></i><i style="background:#F8F5F0"></i></div></div><div class="pgcase2"><p><b>Masalah:</b> logo lama susah dibaca dari jauh dan tidak cocok di kemasan.</p><p><b>Solusi:</b> simbol matahari terbenam dan cangkir, huruf tegas, dua warna utama.</p><p><b>Hasil:</b> dipakai di gelas, menu, dan papan nama sejak Maret 2026.</p></div></div>${BKF(6, 'Karya')}</div>`,
    gn: [
      [30, 24, 'Sebelum dan sesudah', 'Perbandingan langsung menunjukkan kontribusimu.'],
      [66, 44, 'Contoh penerapan', 'Logo terlihat di gelas, bukti desainnya benar-benar dipakai.'],
      [60, 86, 'Cerita singkat', 'Masalah, solusi, hasil dalam tiga baris.'],
    ],
    b: `<div class="pg pgb6"><h2>karya2 aku</h2><div class="bcol">${BKLOGO(1)}<div class="blurart s">${BKPOSTER}</div>${BKFEEDBAD[0]}${BKFEEDBAD[1]}<div class="bl">LOGO??</div>${BKFEEDBAD[4]}</div></div>`,
    bn: [
      [50, 50, 'Karya ditumpuk berantakan', 'Pembaca tidak tahu mana yang harus dilihat.'],
      [20, 18, 'Tanpa judul dan penjelasan', '"karya2 aku" tidak memberi konteks apa pun.'],
      [80, 80, 'Tidak dikurasi', 'Semua karya dimasukkan, termasuk yang kurang bagus.'],
    ],
  },
  {
    t: 'Karya 3 · Media sosial',
    g: `<div class="pg pgg"><div class="pgwork"><div class="pgfeed">${BKFEED.join('')}</div><div class="pgcase"><span class="pgk">KARYA 03 · KONTEN INSTAGRAM</span><h2>Feed Himpunan Mahasiswa</h2>${[
      ['Masalah', 'Feed lama tidak konsisten, akun jarang dilihat.'],
      ['Peranku', 'Membuat panduan visual dan 24 konten dalam 2 bulan.'],
      ['Alat', 'Canva (Brand Kit dan template)'],
    ]
      .map((x) => `<div class="pgrow"><small>${x[0]}</small><p>${x[1]}</p></div>`)
      .join(
        '',
      )}<div class="pgres"><div><b>+40%</b><small>pengikut</small></div><div><b>2x</b><small>interaksi per unggahan</small></div></div></div></div>${BKF(7, 'Karya')}</div>`,
    gn: [
      [43, 24, 'Gaya feed konsisten', 'Warna dan huruf sama di semua unggahan, langsung terasa rapi.'],
      [96, 46, 'Peran yang jelas', 'Menyebut jumlah konten dan durasi kerja.'],
      [97, 70, 'Dampak terukur', 'Angka pertumbuhan jadi bukti kuat.'],
    ],
    b: `<div class="pg pgb7"><div class="pgfeed bad">${BKFEEDBAD.join('')}</div><p>Desain IG</p></div>`,
    bn: [
      [28, 70, 'Warna dan huruf beda-beda', 'Tidak ada konsistensi, terlihat seperti dibuat orang berbeda.'],
      [74, 40, 'Keterangan cuma dua kata', 'Tidak ada peran, proses, atau hasil.'],
      [46, 30, 'Kontras buruk', 'Teks abu-abu di latar putih nyaris tidak terbaca.'],
    ],
  },
  {
    t: 'Kontak',
    g: `<div class="pg pgg pgend"><span class="pgk">MARI TERHUBUNG</span><h1 style="font-size:52px">Terima kasih!</h1><p class="pgsub" style="margin-top:6px">Saya siap berdiskusi tentang posisi Desainer Grafis di tim Anda.</p><div class="pgct">${[
      ['Email', 'nadia.putri@email.com'],
      ['LinkedIn', 'linkedin.com/in/nadiaputri'],
      ['Telepon', '0812-3456-xxxx'],
    ]
      .map((x) => `<div><small>${x[0]}</small><b>${x[1]}</b></div>`)
      .join(
        '',
      )}</div><p class="pgnote">Versi PDF tersedia · tautan Canva dengan akses "hanya lihat"</p>${BKF(8, 'Kontak')}</div>`,
    gn: [
      [72, 31, 'Penutup yang sopan', 'Mengajak lanjut ke tahap berikutnya.'],
      [93, 57, 'Kontak lengkap dan profesional', 'Email nama asli, LinkedIn, dan nomor aktif.'],
      [73, 69, 'Akses aman', 'Tautan "hanya lihat" dan cadangan PDF.'],
    ],
    b: `<div class="pg pgb8"><h1>THANK YOU ♥♥♥</h1><p>kontak: nadia_cute99@email.com</p><small>link canva (bisa diedit): canva.com/design/xxxx/edit</small></div>`,
    bn: [
      [68, 56, 'Email tidak profesional', 'Pakai email dengan nama asli, bukan nama panggilan.'],
      [75, 62, 'Tautan bisa diedit', 'Siapa pun bisa mengubah portofoliomu. Atur jadi "hanya lihat".'],
      [50, 73, 'Kontak tidak lengkap', 'Tidak ada LinkedIn atau nomor yang bisa dihubungi.'],
    ],
  },
];
let BK = 0,
  BKV = 'g',
  BKS = 0;
function bookH() {
  BK = 0;
  BKV = 'g';
  BKS = 0;
  setTimeout(() => {
    bkUpd();
    bkFit();
  }, 20);
  return `<div class="bk2"><div class="bk2h"><div class="seg2 bkseg" role="tablist"><button role="tab" class="on" id="bkvg" onclick="bkVer('g')">${I('chk')} Versi benar</button><button role="tab" id="bkvb" onclick="bkVer('b')">${I('x')} Versi kurang tepat</button></div><button class="link" onclick="bkFull()">${I('ext')} Layar penuh</button></div><div class="bk2v" id="bkv"><div class="bk2c" id="bkc"></div></div><div class="bk2n" id="bkn2"></div><div class="bkc2"><button class="btn g sm" id="bkp" onclick="bkGo(-1)" aria-label="Halaman sebelumnya">${I('bk')}<span class="bkl">Sebelumnya</span></button><div style="text-align:center"><b class="pp" id="bkt" style="color:#123a8f"></b><div class="bkd" id="bkd" style="justify-content:center;margin-top:6px">${BKP2.map((_, k) => `<i onclick="bkTo(${k})"></i>`).join('')}</div></div><button class="btn sm" id="bkn" onclick="bkGo(1)" aria-label="Halaman berikutnya"><span class="bkl">Berikutnya</span>${I('arr')}</button></div></div>`;
}
function bkPage() {
  const p = BKP2[BK],
    bad = BKV == 'b',
    notes = bad ? p.bn : p.gn;
  return `${bad ? p.b : p.g}${notes.map((n, j) => `<button class="hsp ${bad ? 'bad' : ''} ${j == BKS ? 'on' : ''}" style="left:${n[0]}%;top:${n[1]}%" onclick="bkSel(${j})" aria-label="${esc(n[2])}">${j + 1}</button>`).join('')}`;
}
function bkNotes() {
  const p = BKP2[BK],
    bad = BKV == 'b',
    notes = bad ? p.bn : p.gn;
  return `<p class="bkh ${bad ? 'bad' : ''}">${bad ? I('x') + ' Kenapa halaman ini kurang tepat' : I('chk') + ' Kenapa halaman ini sudah bagus'}</p><ol>${notes.map((n, j) => `<li class="${j == BKS ? 'on' : ''}" onclick="bkSel(${j})"><span>${j + 1}</span><div><b>${n[2]}</b><small>${n[3]}</small></div></li>`).join('')}</ol>`;
}
function bkUpd(anim) {
  const c = document.getElementById('bkc'),
    n = document.getElementById('bkn2');
  if (!c) return;
  c.innerHTML = bkPage();
  if (anim) {
    c.classList.remove('turnf', 'turnb');
    void c.offsetWidth;
    c.classList.add(anim);
  }
  if (n) n.innerHTML = bkNotes();
  const t = document.getElementById('bkt');
  if (t) t.textContent = `${BK + 1}. ${BKP2[BK].t}`;
  document.querySelectorAll('#bkd i').forEach((d, k) => d.classList.toggle('on', k == BK));
  const p = document.getElementById('bkp'),
    nx = document.getElementById('bkn');
  if (p) p.disabled = BK == 0;
  if (nx) nx.disabled = BK == BKP2.length - 1;
  ['g', 'b'].forEach((v) => {
    const b = document.getElementById('bkv' + v);
    if (b) b.classList.toggle('on', BKV == v);
  });
  bkFsSync();
}
function bkFit() {
  const v = document.getElementById('bkv'),
    c = document.getElementById('bkc');
  if (!v || !c) return;
  const w = v.clientWidth,
    s = w / 960;
  c.style.transform = `scale(${s})`;
  v.style.height = 540 * s + 'px';
}
addEventListener('resize', () => {
  bkFit();
  bkFsFit();
});
function bkGo(d) {
  const nb = Math.max(0, Math.min(BKP2.length - 1, BK + d));
  if (nb == BK) return;
  BK = nb;
  BKS = 0;
  sfx('up');
  bkUpd(d > 0 ? 'turnf' : 'turnb');
}
function bkTo(k) {
  if (k == BK) return;
  const d = k > BK ? 1 : -1;
  BK = k;
  BKS = 0;
  sfx('up');
  bkUpd(d > 0 ? 'turnf' : 'turnb');
}
function bkVer(v) {
  if (BKV == v) return;
  BKV = v;
  BKS = 0;
  sfx('tap');
  bkUpd('flipv');
}
function bkSel(j) {
  BKS = j;
  document.querySelectorAll('.bk2c .hsp,#bkfs .hsp').forEach((h, k) => h.classList.toggle('on', k % 3 == j || k == j));
  document.querySelectorAll('#bkn2 li').forEach((l, k) => l.classList.toggle('on', k == j));
  const fsn = document.getElementById('bkfsn');
  if (fsn) {
    const p = BKP2[BK],
      n = (BKV == 'b' ? p.bn : p.gn)[j];
    fsn.innerHTML = `<b>${j + 1}. ${n[2]}</b> ${n[3]}`;
  }
  sfx('tap');
}
/* layar penuh: di HP berdiri, halaman diputar biar besar */
function bkFull() {
  if (document.getElementById('bkfs')) return;
  const o = document.createElement('div');
  o.id = 'bkfs';
  o.innerHTML = `<div class="bkfw" id="bkfw"><div class="bk2c" id="bkfc"></div></div><div class="bkfb"><button class="ib" onclick="bkGo(-1)" aria-label="Sebelumnya">${I('bk')}</button><span id="bkfsn" class="bkfsn"></span><button class="ib" onclick="bkGo(1)" aria-label="Berikutnya">${I('arr')}</button><button class="ib" onclick="bkFsClose()" aria-label="Tutup layar penuh">${I('x')}</button></div>`;
  document.body.appendChild(o);
  requestAnimationFrame(() => o.classList.add('on'));
  bkFsSync();
  bkFsFit();
}
function bkFsSync() {
  const c = document.getElementById('bkfc');
  if (!c) return;
  c.innerHTML = bkPage();
  const p = BKP2[BK],
    n = (BKV == 'b' ? p.bn : p.gn)[BKS],
    s = document.getElementById('bkfsn');
  if (s && n) s.innerHTML = `<b>${BKS + 1}. ${n[2]}</b> ${n[3]}`;
}
function bkFsFit() {
  const w = document.getElementById('bkfw'),
    c = document.getElementById('bkfc');
  if (!w || !c) return;
  const W = innerWidth,
    H = innerHeight - 64,
    rot = H > W * 1.15 && W < 760;
  const s = rot ? Math.min(H / 960, W / 540) * 0.96 : Math.min(W / 960, H / 540) * 0.96;
  c.style.transform = `scale(${s})`;
  w.style.width = 960 * s + 'px';
  w.style.height = 540 * s + 'px';
  w.classList.toggle('rot', rot);
}
function bkFsClose() {
  const o = document.getElementById('bkfs');
  if (o) {
    o.classList.remove('on');
    setTimeout(() => o.remove(), 200);
  }
}
document.addEventListener(
  'keydown',
  (e) => {
    const fs = document.getElementById('bkfs');
    if (fs && e.key == 'Escape') {
      bkFsClose();
      e.stopPropagation();
      return;
    }
    if (document.getElementById('bkv') && (fs || document.getElementById('sh').classList.contains('on'))) {
      if (e.key == 'ArrowRight') bkGo(1);
      if (e.key == 'ArrowLeft') bkGo(-1);
    }
  },
  true,
);
{
  let x0 = null;
  document.addEventListener(
    'touchstart',
    (e) => {
      if (e.target.closest('#bkv,#bkfs')) x0 = e.touches[0].clientX;
    },
    { passive: true },
  );
  document.addEventListener(
    'touchend',
    (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      const rot = document.querySelector('#bkfw.rot');
      if (Math.abs(dx) > 50 && !rot) bkGo(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
}

/* ===== kamus istilah ===== */
const GL = {
  perekrut: 'Orang dari perusahaan yang menyaring dan menilai pelamar kerja.',
  kompetensi: 'Kemampuan yang kamu punya: pengetahuan, keterampilan, dan sikap kerja.',
  template: 'Kerangka desain siap pakai. Kamu tinggal mengganti isinya.',
  Unggahan: 'Menu di Canva untuk memasukkan file milikmu sendiri, misalnya foto karya.',
  Toolbar: 'Deretan tombol di atas kanvas untuk mengatur huruf, warna, ukuran, dan posisi.',
  Layout: 'Susunan posisi elemen di halaman supaya rapi dan enak dibaca.',
  Tipografi: 'Urusan memilih jenis, ukuran, dan gaya huruf.',
  Konsistensi: 'Gaya yang sama diulang di semua halaman.',
  kontras: 'Perbedaan terang-gelap antara teks dan latar, supaya teks mudah dibaca.',
  'ruang kosong': 'Area kosong di sekitar elemen. Bikin desain terasa lega dan tidak sumpek.',
  PDF: 'Format dokumen yang tampil sama di perangkat apa pun. Paling aman untuk lamaran.',
  PNG: 'Format gambar. Cocok untuk diunggah ke media sosial.',
  'jendela penyamaran': 'Mode browser tanpa akun yang login. Berguna untuk cek apakah tautanmu bisa dibuka orang lain.',
  'Presentasi (16:9)': 'Ukuran desain melebar seperti layar laptop. Paling serbaguna untuk portofolio.',
  relevan: 'Nyambung dengan posisi kerja yang kamu lamar.',
};
function glo(t) {
  let n = 0;
  for (const k in GL) {
    if (n >= 2) break;
    const re = new RegExp('(^|[^\\p{L}])(' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\p{L}])', 'iu');
    if (re.test(t)) {
      t = t.replace(re, (m, a, b) => a + `<button type="button" class="term" data-g="${k}">${b}</button>`);
      n++;
    }
  }
  return t;
}
document.addEventListener(
  'click',
  (e) => {
    const pop = document.getElementById('gpop'),
      tb = e.target.closest('.term');
    if (!pop) return;
    if (!tb) {
      if (!e.target.closest('#gpop')) pop.classList.remove('on');
      return;
    }
    e.stopPropagation();
    const k = tb.dataset.g;
    pop.innerHTML = `<b>${I('book')}<span></span></b><div></div>`;
    pop.querySelector('b span').textContent = tb.textContent;
    pop.querySelector('div').textContent = GL[k] || '';
    const r = tb.getBoundingClientRect();
    pop.classList.remove('on');
    pop.style.left = '0px';
    pop.style.top = '0px';
    const pw = Math.min(290, innerWidth - 24);
    let x = Math.min(Math.max(12, r.left + r.width / 2 - pw / 2), innerWidth - pw - 12),
      y = r.bottom + 10;
    pop.style.maxWidth = pw + 'px';
    pop.style.left = x + 'px';
    pop.style.top = y + 'px';
    requestAnimationFrame(() => {
      const h = pop.offsetHeight;
      if (y + h > innerHeight - 12) pop.style.top = r.top - h - 10 + 'px';
      pop.classList.add('on');
    });
    sfx('tap');
  },
  true,
);
document.addEventListener('keydown', (e) => {
  if (e.key == 'Escape') {
    const p = document.getElementById('gpop');
    if (p) p.classList.remove('on');
  }
});
document.addEventListener(
  'scroll',
  () => {
    const p = document.getElementById('gpop');
    if (p) p.classList.remove('on');
  },
  true,
);

/* ===== Ikon tambahan dan kapabilitas AI/unduhan ===== */
Object.assign(P, {
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/>',
  net: '<circle cx="12" cy="12" r="3"/><circle cx="4.5" cy="5" r="2"/><circle cx="19.5" cy="5" r="2"/><circle cx="4.5" cy="19" r="2"/><circle cx="19.5" cy="19" r="2"/><path d="M6 6.5l3.8 3.8M18 6.5l-3.8 3.8M6 17.5l3.8-3.8M18 17.5l-3.8-3.8"/>',
  grid: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
  chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  x: P.x || '<path d="M6 6l12 12M18 6L6 18"/>',
});
function goNext() {
  const n = nxt();
  go(n.r, n.i);
}
var SMP = window.SMP || null,
  SMPI = null,
  DLS = null;
/* Fitur AI (jawaban AI langsung dan cek portofolio pakai AI) sudah dihapus: hanya jalan di claude.ai, tidak di GitHub Pages.
   Kak Folio tetap jalan dengan kumpulan jawaban bawaan (FAQ). */
(async () => {
  try {
    if (window.claude && claude.use) DLS = await claude.use('downloads');
  } catch (e) {
    DLS = null;
  }
})();

/* ---------- pre-test ---------- */
// jawaban yang sudah diisi dipakai lagi, jadi pre-test bisa dilanjutkan setelah halaman ditutup
function preW() {
  const a = QZ.map((q, j) => (!S.pre.done && Array.isArray(S.pre.a) && q[1][S.pre.a[j]] != null ? S.pre.a[j] : null)),
    n = a.indexOf(null);
  return { st: 0, i: n < 0 ? QZ.length - 1 : n, a };
}
const preNx = () => (S.pre.done ? 0 : preW().a.filter((v) => v != null).length);
SCR.pre = () => {
  const t = R.pre || (R.pre = preW());
  if (S.pre.done && !t.st) {
    const sc = S.pre.sc,
      B = M.map((_, k) => preMt(k)),
      fk = B.map((v, k) => (v === 0 ? k + 1 : 0)).filter(Boolean),
      ls = fk.length > 1 ? fk.slice(0, -1).join(', ') + (fk.length > 2 ? ',' : '') + ' dan ' + fk[fk.length - 1] : fk[0];
    return `<article class="card pane"><div class="pb scroll"><div class="res" style="padding:10px 0">${qzRing(sc, 'var(--p)')}<div><span class="tag">${I('bulb')} Pre-test selesai</span><h2 class="pp" style="color:var(--pd);font-size:clamp(20px,2.6vw,26px);margin-top:8px">Ini titik awalmu${S.name ? ', ' + esc(S.name) : ''}.</h2><p style="color:var(--mute);margin-top:6px">${fk.length && fk.length < 8 ? `Paling perlu dibaca pelan: Materi ${ls}. ` : ''}Nanti dibandingin sama nilai post-test di akhir.</p></div></div><p class="kh" style="margin-top:18px">Yang bakal kamu pelajari</p><div class="prel">${M.map((m, k) => `<button onclick="go('materi',${k})"><span>${S.md[k] ? I('chk') : k + 1}</span><b>${m.t}</b><small>${B[k] != null ? `Benar ${B[k]} dari ${qMn(k)} · ` : ''}sekitar ${estM('materi', k)} menit</small></button>`).join('')}</div></div><div class="pf"><span></span><button class="btn shim" onclick="go('materi',firstM())">${mN() ? 'Lanjut ke materi' : 'Mulai Materi 1'} ${I('arr')}</button></div></article>`;
  }
  if (!t.st) {
    const n = t.a.filter((v) => v != null).length;
    return qzIn({
      ic: 'bulb',
      tag: 'Sebelum belajar',
      h: 'Pre-test dulu, yuk',
      p: 'Jawab sebisanya, salah nggak apa-apa. Nilainya nanti dibandingin sama post-test di akhir.',
      k: [
        ['task', `${QZ.length} soal`, 'Dua soal untuk tiap materi'],
        ['flag', 'Sekitar 8 menit', 'Nggak ada batas waktu'],
        ['eye', 'Tanpa pembahasan', 'Biar nilainya jujur'],
      ],
      tip: 'Nebak juga berguna. Mencoba menjawab sebelum belajar bikin isinya lebih gampang diingat (Richland dkk., 2009).',
      btn: n ? `Lanjut dari soal ${t.i + 1}` : 'Mulai pre-test',
      on: "R.pre.st=1;go('pre',0,'f')",
    });
  }
  const q = QZ[t.i],
    a = t.a[t.i],
    last = t.i == QZ.length - 1;
  return `<article class="card pane"><div class="ph"><div class="row" style="justify-content:space-between"><span class="tag">Pre-test · Soal ${t.i + 1} dari ${QZ.length}</span></div><div class="qbar" style="margin-top:12px"><i style="width:${(t.i / QZ.length) * 100}%"></i></div></div><div class="pb scroll"><p class="q">${q[0]}</p><div class="opts">${q[1].map((o, j) => `<button class="op ${a === j ? 'on' : ''}" onclick="preA(${j})"><span class="l">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div></div><div class="pf"><span class="small prem"></span><button class="btn" ${a == null ? 'disabled' : ''} onclick="${last ? "loadBtn(this,preN,'Menyimpan...')" : 'preN()'}">${last ? 'Selesai' : 'Soal berikutnya'} ${I('arr')}</button></div></article>`;
};
function preA(j) {
  R.pre.a[R.pre.i] = j;
  if (!S.pre.done) {
    S.pre.a = R.pre.a;
    save();
  }
  sfx('tap');
  document.querySelectorAll('#view .opts .op').forEach((b, k) => b.classList.toggle('on', k == j));
  const nb = document.querySelector('#view .pf .btn');
  if (nb) nb.disabled = false;
}
function preN() {
  const t = R.pre;
  t.i++;
  if (t.i >= QZ.length) {
    S.pre = { done: 1, sc: qPct(t.a), skip: 0, a: t.a };
    save();
    sfx('ok');
    R.pre = null;
  }
  go('pre', 0, 'f');
}

/* ---------- Peta konsep ---------- */
var KSEL = 0;
SCR.konsep = () => {
  const n = 8,
    cx = 50,
    cy = 50,
    pos = [...Array(n)].map((_, k) => {
      const a = ((-90 + k * 45) * Math.PI) / 180;
      return [cx + 37 * Math.cos(a), cy + 38 * Math.sin(a)];
    });
  const lines = pos
    .map(
      ([x, y], k) =>
        `<path class="kl" style="--k:${k}" d="M${cx} ${cy} Q${(cx + x) / 2 + (k % 2 ? 4 : -4)} ${(cy + y) / 2 + (k % 2 ? -4 : 4)} ${x} ${y}" pathLength="1"/>`,
    )
    .join('');
  void lines;
  /* Papan catatan: tiap materi jadi kertas tempel, disambung benang sesuai urutan (zig-zag). */
  const NC = ['#ffffff', '#e3effd', '#ede9fe', '#dff5f2', '#fff6d9', '#e8f0ff', '#f3e8ff', '#e0f2fe'],
    ROT = [-3, 2, -2, 3, 2, -3, 3, -2];
  const place = (k) => {
    const dc = k < 4 ? k + 1 : 8 - k,
      dr = k < 4 ? 1 : 2,
      mr = Math.floor(k / 2) + 1,
      mc = Math.floor(k / 2) % 2 == 0 ? (k % 2) + 1 : 2 - (k % 2);
    return { dc, dr, mc, mr };
  };
  const str = (pts) =>
    'M' +
    pts
      .map(([x, y], j) => (j ? `Q${(pts[j - 1][0] + x) / 2} ${(pts[j - 1][1] + y) / 2 + 5} ${x} ${y}` : `${x} ${y}`))
      .join(' ');
  const dPts = [...Array(8)].map((_, k) => { const p = place(k); return [(p.dc - 0.5) * 25, p.dr == 1 ? 25 : 75]; }),
    mPts = [...Array(8)].map((_, k) => { const p = place(k); return [(p.mc - 0.5) * 50, (p.mr - 0.5) * 25]; });
  const notes = M.map((m, k) => {
    const p = place(k);
    return `<button class="knote ${k == KSEL ? 'on' : ''}" style="--nc:${NC[k]};--rot:${ROT[k]}deg;--dc:${p.dc};--dr:${p.dr};--mc:${p.mc};--mr:${p.mr}" onclick="kSel(${k})" aria-label="Materi ${k + 1}: ${m.t}"><i class="kpin" aria-hidden="true"></i><small>Materi ${k + 1}</small><b>${MSH[k]}</b><span>${TK[k][0]}</span></button>`;
  }).join('');
  return `<div class="km"><article class="card kmc"><div class="ph"><span class="tag">${I('net')} Rangkuman</span><h2>Peta konsep</h2><p>Klik kertasnya buat lihat poin pentingnya.</p></div><div class="kboard" id="kmap"><svg class="kstr d" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${str(dPts)}"/></svg><svg class="kstr m" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${str(mPts)}"/></svg>${notes}</div></article><article class="card kpan" id="kpan">${kPan(KSEL)}</article></div>`;
};
function kPan(k) {
  const m = M[k];
  return `<div class="pb scroll"><span class="tag" style="--c:${COVC[k][0]}">Materi ${k + 1} dari 8</span><h3 class="pp kt">${m.t}</h3><p class="small">${m.s}</p><p class="kh">Yang perlu diingat</p><ul class="sumL kl3">${TK[k].map((t, j) => `<li style="--k:${j}"><b>${I('chk')}</b>${t}</li>`).join('')}</ul><p class="kh">Isi materinya</p><div class="chips">${m.p.map((x) => `<span class="chip">${x[0]}</span>`).join('')}</div></div><div class="pf"><div class="row"><button class="btn g sm" ${k == 0 ? 'disabled' : ''} onclick="kSel(${k - 1})" aria-label="Materi sebelumnya">${I('bk')}</button><button class="btn g sm" ${k == 7 ? 'disabled' : ''} onclick="kSel(${k + 1})" aria-label="Materi berikutnya">${I('arr')}</button></div><div class="row"><button class="btn g" onclick="go('materi',${k})">${I('book')}<span class="lbl">Buka materi</span></button>${aN() < 7 ? `<button class="btn" onclick="go('akt')">Ke aktivitas ${I('arr')}</button>` : `<button class="btn" onclick="go('home',0,'b')">${I('home')} Beranda</button>`}</div></div>`;
}
function kSel(k) {
  KSEL = Math.max(0, Math.min(7, k));
  sfx('tap');
  document.querySelectorAll('.kn, .knote').forEach((b) => b.classList.remove('on'));
  document.querySelectorAll('.knote').forEach((b, j) => b.classList.toggle('on', j == KSEL));
  const p = document.getElementById('kpan');
  if (p) {
    p.innerHTML = kPan(KSEL);
    p.classList.remove('kin');
    void p.offsetWidth;
    p.classList.add('kin');
  }
}

/* ---------- Tur panduan ---------- */
const TOURS = {
  home: [
    ['.hello .nextc', 'Mulai dari sini', 'Kotak ini selalu nunjukin bagian yang harus kamu kerjain berikutnya.'],
    ['.hello .btn.big:not([hidden])', 'Tombol utama', 'Klik ini buat mulai atau lanjut belajar dari terakhir kali.'],
    ['.qk', 'Pintasan', 'Video intro, contoh portofolio, tujuan, panduan, dan lencanamu ada di sini.'],
    [
      '.card.path',
      'Alur belajar',
      'Enam tahap ini kebuka berurutan. Yang kekunci bakal kebuka setelah tahap sebelumnya selesai.',
    ],
    ['.side .snav', 'Navigasi', 'Semua tahap belajar ada di sini. Yang bergembok kebuka setelah tahap sebelumnya selesai.'],
    ['#aib:not([hidden]), .side [data-k="ai"]', 'Tanya Kak Folio', 'Bingung soal portofolio atau Canva? Tanya Kak Folio aja.'],
    [
      '.top .ib[aria-label="Buka menu"], .side [data-k="cari"]',
      'Menu',
      'Pindah ke bagian mana pun, buka peta konsep, sertifikat, atau ulangi tur ini.',
    ],
  ],
  materi: [
    [
      '.mseg',
      'Pilih cara belajar',
      'Cerita: materi dibagi per slide. Ringkasan: semua bagian dalam satu halaman, tinggal buka yang kamu mau.',
    ],
    [
      '#sdots',
      'Posisi slide',
      'Titik-titik ini nunjukin kamu lagi di slide ke berapa. Bisa diklik buat balik ke slide sebelumnya.',
    ],
    ['#sln', 'Lanjut', 'Klik ini buat ke slide berikutnya. Di HP kamu juga bisa geser layar ke kiri.'],
    ['.mapr', 'Peta materi', 'Materi yang udah selesai hijau, yang lagi dibuka biru, sisanya kekunci sampai giliran.'],
    ['.mdd', 'Peta materi', 'Ketuk ini buat lihat materi mana yang udah selesai dan mana yang masih kekunci.'],
  ],
};
var TR = null;
function tourMaybe(k) {
  if (S.tour && S.tour[k]) return;
  setTimeout(() => {
    if (
      cur.r !== k ||
      document.getElementById('splash') ||
      document.getElementById('sh').classList.contains('on') ||
      TR
    )
      return;
    tourStart(k);
  }, 1200);
}
/* elemen pertama yang benar-benar terlihat (sidebar di laptop, header di HP) */
function vq(sel) {
  return [...document.querySelectorAll(sel)].find((e) => e.offsetParent && e.getBoundingClientRect().width > 0) || null;
}
function tourStart(k, force) {
  const st = (TOURS[k] || []).filter((x) => {
    return !!vq(x[0]);
  });
  if (!st.length) return;
  tourEnd(true);
  const o = document.createElement('div');
  o.id = 'tour';
  o.innerHTML = `<div class="tsp"></div><div class="tbx" role="dialog" aria-live="polite"><small class="tst"></small><b class="ttl"></b><p class="ttx"></p><div class="tbt"><button class="link tsk">Lewati</button><button class="btn sm tnx"></button></div></div>`;
  document.body.appendChild(o);
  TR = { k, st, i: 0, o };
  o.querySelector('.tsk').onclick = () => tourEnd();
  o.querySelector('.tnx').onclick = () => {
    if (!TR) return; // tur sudah ditutup (misalnya tombol kepencet dua kali)
    TR.i++;
    if (TR.i >= TR.st.length) tourEnd();
    else tourShow();
  };
  o.addEventListener('click', (e) => {
    if (e.target === o) e.stopPropagation();
  });
  tourShow();
  requestAnimationFrame(() => o.classList.add('on'));
}
function tourShow() {
  if (!TR) return;
  const [sel, t, x] = TR.st[TR.i],
    e = vq(sel);
  if (!e) {
    TR.i++;
    if (TR.i >= TR.st.length) return tourEnd();
    return tourShow();
  }
  // bagian yang ditunjuk bisa berada di bawah (misalnya beranda HP yang digulir): gulir dulu supaya terlihat
  let r = e.getBoundingClientRect();
  if (r.top < 60 || r.bottom > innerHeight - 20) {
    e.scrollIntoView({ block: 'center', behavior: 'instant' });
    r = e.getBoundingClientRect();
  }
  const pd = 8,
    sp = TR.o.querySelector('.tsp'),
    bx = TR.o.querySelector('.tbx');
  sp.style.cssText = `left:${r.left - pd}px;top:${r.top - pd}px;width:${r.width + pd * 2}px;height:${r.height + pd * 2}px`;
  bx.querySelector('.tst').textContent = `${TR.i + 1} dari ${TR.st.length}`;
  bx.querySelector('.ttl').textContent = t;
  bx.querySelector('.ttx').textContent = x;
  bx.querySelector('.tnx').innerHTML = TR.i == TR.st.length - 1 ? 'Siap, mulai!' : 'Lanjut ' + I('arr');
  const bw = Math.min(300, innerWidth - 24);
  bx.style.width = bw + 'px';
  const bh = bx.offsetHeight || 150;
  let top = r.bottom + pd + 12;
  if (top + bh > innerHeight - 12) top = r.top - pd - 12 - bh;
  if (top < 12) top = Math.min(innerHeight - bh - 12, r.bottom + pd + 12);
  let left = r.left + r.width / 2 - bw / 2;
  left = Math.max(12, Math.min(innerWidth - bw - 12, left));
  bx.style.left = left + 'px';
  // kotak tur selalu di dalam layar
  bx.style.top = Math.max(12, Math.min(innerHeight - bh - 12, top)) + 'px';
  bx.classList.remove('pop2');
  void bx.offsetWidth;
  bx.classList.add('pop2');
  sfx('tap');
}
function tourEnd(silent) {
  if (!TR) return;
  const o = TR.o,
    k = TR.k;
  S.tour = S.tour || {};
  S.tour[k] = 1;
  save();
  TR = null;
  o.classList.remove('on');
  setTimeout(() => o.remove(), 250);
}
addEventListener('resize', () => {
  if (TR) tourShow();
});
document.addEventListener(
  'keydown',
  (e) => {
    if (TR && e.key == 'Escape') tourEnd();
  },
  true,
);
{
  const h0 = AFT.materi;
  AFT.materi = (i) => {
    h0 && h0(i);
    tourMaybe('materi');
  };
}
AFT.home = () => tourMaybe('home');
AFT.konsep = () => {
  const p = document.getElementById('kpan');
  if (p) p.classList.add('kin');
};

/* ---------- Kak Folio versi bawaan (tanpa internet) ---------- */
const FAQ = [
  [
    'Apa itu portofolio digital?',
    [
      'apa itu portofolio',
      'pengertian portofolio',
      'portofolio itu apa',
      'arti portofolio',
      'maksud portofolio',
      'portofolio digital itu',
      'apa portofolio digital',
    ],
    'Portofolio digital itu kumpulan bukti kemampuanmu, misalnya karya, proyek, sertifikat, dan pengalaman. Semuanya disusun rapi dan bisa dibuka online. Penjelasan lengkapnya ada di Materi 1.',
  ],
  [
    'Bedanya CV sama portofolio apa?',
    ['beda', 'bedanya', 'perbedaan', 'cv', 'resume', 'daftar riwayat hidup'],
    'Gampangnya gini:\n- **CV** bilang kamu bisa.\n- **Portofolio** nunjukin buktinya.\nKeduanya saling melengkapi, bukan saling menggantikan. Jadi tetap kirim dua-duanya ya. Lihat Materi 1.',
  ],
  [
    'Apa fungsi portofolio?',
    ['fungsi', 'gunanya', 'kegunaan', 'buat apa portofolio', 'untuk apa portofolio'],
    'Ada tiga fungsi utama:\n- Menunjukkan kompetensimu.\n- Menyimpan semua karyamu di satu tempat.\n- Membantu perekrut menilai kamu sebelum wawancara.\nDibahas di Materi 1.',
  ],
  [
    'Apa manfaat portofolio buat fresh graduate?',
    [
      'manfaat',
      'keuntungan',
      'kenapa perlu',
      'kenapa harus',
      'harus buat',
      'alasan',
      'penting',
      'fresh graduate perlu',
    ],
    'Manfaatnya:\n- Perekrut lebih cepat paham kemampuanmu.\n- Kamu lebih pede waktu wawancara.\n- Isinya bisa diperbarui kapan aja tanpa cetak ulang.\nLihat Materi 1.',
  ],
  [
    'Bagian apa saja yang harus ada di portofolio?',
    ['bagian', 'struktur', 'isi portofolio', 'susunan', 'komponen', 'apa saja yang ada'],
    'Ada lima bagian yang hampir selalu ada:\n- Profil diri\n- Pendidikan dan pengalaman\n- Skill\n- Proyek atau karya (paling penting)\n- Kontak\nDetailnya di Materi 2.',
  ],
  [
    'Profil diri isinya apa?',
    ['profil', 'tentang saya', 'about me', 'perkenalan diri', 'deskripsi diri'],
    'Cukup tiga kalimat:\n- Siapa kamu: lulusan apa dan fokus di bidang apa.\n- Bisa apa: dua kemampuan utamamu.\n- Buktinya: satu hasil yang pernah kamu capai.\nTugas di Materi 2 bantu kamu menyusunnya.',
  ],
  [
    'Pendidikan dan pengalaman ditulis gimana?',
    ['pendidikan', 'pengalaman', 'magang', 'organisasi', 'kepanitiaan', 'riwayat'],
    'Tulis kampus, jurusan, dan tahun lulus. Lalu tambahkan magang, organisasi, atau kepanitiaan yang nyambung sama bidangmu. Singkat aja, nggak perlu semua kegiatan. Lihat Materi 2.',
  ],
  [
    'Berapa skill yang sebaiknya ditulis?',
    ['skill', 'keahlian', 'kemampuan', 'berapa skill', 'hard skill', 'soft skill'],
    'Cukup 5 sampai 8 skill. Kelompokkan biar gampang dibaca, misalnya Keahlian utama, Aplikasi, dan Kerja tim. Tiap skill sebaiknya punya minimal satu karya yang membuktikannya. Lihat Materi 2.',
  ],
  [
    'Kontak apa saja yang perlu dicantumkan?',
    ['kontak', 'isi kontak', 'bagian kontak', 'email', 'linkedin', 'nomor', 'hubungi', 'whatsapp'],
    'Cantumkan email aktif, LinkedIn, dan nomor yang bisa dihubungi. Taruh di halaman terakhir dan pastikan semuanya masih aktif sebelum dikirim. Lihat Materi 2.',
  ],
  [
    'Bagian mana yang paling penting?',
    ['paling penting', 'terpenting', 'utama', 'fokus'],
    'Bagian proyek atau karya. Di situ perekrut lihat bukti kemampuanmu. Tiap karya kasih judul, peranmu, alat yang dipakai, dan hasilnya. Lihat Materi 2.',
  ],
  [
    'Berapa karya yang ideal dimasukkan?',
    [
      'berapa karya',
      'jumlah karya',
      'banyak karya',
      'berapa proyek',
      'semua karya',
      'karya yang dimasukkan',
      'berapa banyak',
    ],
    'Tiga sampai enam karya terbaik udah cukup. Nggak perlu semua karya masuk. Pilih yang paling nyambung sama posisi yang kamu lamar. Lihat Materi 3.',
  ],
  [
    'Gimana cara memilih karya?',
    ['memilih karya', 'pilih karya', 'seleksi', 'saringan', 'kurasi', 'karya mana', 'karya yang masuk', 'milih karya'],
    'Pakai tiga saringan:\n- Relevan dengan posisi yang dilamar.\n- Kualitasnya bikin kamu bangga.\n- Peran dan hasilnya jelas.\nTips: kalau sebuah karya dihapus dan perekrut nggak kehilangan bukti penting, hapus aja. Lihat Materi 3.',
  ],
  [
    'Aku belum punya karya, gimana?',
    [
      'belum punya karya',
      'tidak punya karya',
      'belum ada karya',
      'tanpa pengalaman',
      'tidak ada pengalaman',
      'belum ada pengalaman',
      'belum punya pengalaman',
      'belum pengalaman',
      'fresh grad',
      'belum kerja',
      'pemula',
      'tidak ada karya',
      'baru lulus',
      'tidak punya pengalaman',
    ],
    'Tenang, banyak fresh graduate yang sama. Kamu bisa pakai:\n- Tugas kuliah atau proyek kelas yang relevan.\n- Kegiatan organisasi atau kepanitiaan, misalnya notulen, jadwal, atau laporan acara.\n- Proyek latihan kecil, asal kamu tulis terus terang bahwa itu latihan.\nYang penting peran dan hasilnya jelas. Lihat Materi 3.',
  ],
  [
    'Keterangan karya yang baik seperti apa?',
    ['keterangan', 'deskripsi karya', 'caption', 'penjelasan karya', 'peran', 'hasil'],
    'Tulis 2 sampai 3 baris: masalahnya apa, peranmu apa, dan hasilnya apa. Contoh: "Pendaftar seminar sepi. Aku merancang posternya di Canva. Pendaftar naik dari 60 jadi 180." Tugas di Materi 6 bantu kamu menyusunnya.',
  ],
  [
    'Portofolio perlu beda untuk tiap lamaran?',
    [
      'menyesuaikan',
      'sesuaikan',
      'beda lamaran',
      'lamaran beda',
      'tiap lamaran',
      'setiap lamaran',
      'posisi berbeda',
      'beda beda',
      'berbeda beda',
      'satu portofolio',
      'lamaran',
    ],
    'Sebaiknya iya. Simpan satu versi lengkap, lalu tampilkan halaman yang paling cocok sama posisinya. Administrasi menonjolkan dokumen yang rapi, pemasaran menonjolkan ide promosi dan angkanya, pendidikan menonjolkan modul dan media ajar. Lihat Materi 3.',
  ],
  [
    'Ukuran desain apa yang dipakai di Canva?',
    ['ukuran', '16:9', 'presentasi', 'website', 'format desain', 'dimensi'],
    'Untuk portofolio pilih ukuran Presentasi (16:9) atau Website. Presentasi paling serbaguna karena enak dilihat di laptop dan gampang disimpan jadi PDF. Lihat Materi 4.',
  ],
  [
    'Apa itu template?',
    ['template', 'apa itu template', 'kerangka'],
    'Template itu kerangka desain siap pakai. Kamu tinggal ganti teks, warna, dan fotonya, tapi pertahankan susunannya supaya tetap rapi. Pilih yang simpel biar lebih aman. Lihat Materi 4.',
  ],
  [
    'Gimana cara memasukkan karya sendiri ke Canva?',
    [
      'unggah',
      'upload',
      'memasukkan karya',
      'masukkan karya',
      'masukkan foto',
      'masukkan hasil',
      'tambah karya',
      'menambahkan karya',
      'tambahkan karya',
      'gambar sendiri',
      'foto sendiri',
      'desain sendiri',
      'karya sendiri',
      'hasil desain',
      'import',
    ],
    'Pakai menu Unggahan. Unggah file karyamu, lalu seret ke halaman. Pastikan gambarnya jelas, jangan yang buram atau resolusinya kecil. Lihat Materi 4.',
  ],
  [
    'Menu apa saja yang sering dipakai di Canva?',
    ['menu canva', 'fitur canva', 'elemen', 'teks', 'toolbar', 'tampilan canva'],
    'Yang paling sering dipakai:\n- **Teks**: buat judul dan isi.\n- **Elemen**: bentuk, garis, ikon, foto.\n- **Unggahan**: karya milikmu sendiri.\n- **Toolbar** di atas kanvas: atur huruf, warna, ukuran, posisi.\nLihat Materi 4.',
  ],
  [
    'Kalau salah klik di Canva gimana?',
    ['salah klik', 'undo', 'batal', 'ctrl z', 'kembali'],
    'Tekan Ctrl+Z (atau Cmd+Z di Mac) buat membatalkan. Klik kanan juga bisa dipakai buat duplikat atau mengunci elemen biar nggak kegeser. Lihat Materi 4.',
  ],
  [
    'Elemen Pro di Canva itu apa?',
    ['pro', 'berbayar', 'premium', 'mahkota', 'bayar'],
    'Ada elemen dan template yang berlabel Pro, artinya berbayar. Hati-hati jangan kepakai tanpa sadar, karena bisa muncul tanda air atau diminta bayar waktu disimpan. Pilih yang gratis aja. Lihat Materi 4.',
  ],
  [
    'Prinsip desain apa yang perlu diperhatikan?',
    ['prinsip desain', 'desain', 'biar rapi', 'tampilan rapi', 'estetik', 'berantakan', 'tidak rapi', 'jelek'],
    'Ada empat:\n- **Layout**: jarak tepi sama dan ada ruang kosong.\n- **Warna**: satu utama, satu pendukung, sisanya netral.\n- **Tipografi**: maksimal dua jenis huruf.\n- **Konsistensi**: gaya sama di semua halaman.\nLihat Materi 5.',
  ],
  [
    'Berapa jenis huruf yang boleh dipakai?',
    ['huruf', 'font', 'tipografi', 'jenis huruf', 'ukuran huruf'],
    'Maksimal dua jenis huruf: satu buat judul, satu buat isi. Bedakan ukurannya, misalnya judul 60, subjudul 36, isi 24 di kanvas Presentasi Canva. Lihat Materi 5.',
  ],
  [
    'Warna apa yang bagus buat portofolio?',
    ['warna', 'palet', 'kombinasi warna', 'kontras'],
    'Pakai satu warna utama, satu pendukung, sisanya netral. Pastikan teks kontras dengan latarnya, misalnya teks gelap di latar terang. Hindari terlalu banyak warna. Lihat Materi 5.',
  ],
  [
    'Apa itu ruang kosong dan kenapa penting?',
    [
      'ruang kosong',
      'whitespace',
      'spasi',
      'jarak',
      'sesak',
      'terlalu padat',
      'terlalu penuh',
      'padat',
      'penuh',
      'ramai',
    ],
    'Ruang kosong itu area kosong di sekitar elemen. Fungsinya bikin desain lega dan mata nggak capek. Kalau halaman terasa padat, kurangi elemen yang nggak penting dan perbesar karya utamanya. Lihat Materi 5.',
  ],
  [
    'Gimana cara cek desainku udah rapi atau belum?',
    ['cek desain', 'sudah rapi', 'sipitkan', 'menilai desain'],
    'Coba sipitkan mata waktu lihat desainmu. Kalau judul dan karya utama masih kelihatan jelas, susunannya udah oke. Lihat Materi 5.',
  ],
  [
    'Apa itu konsistensi dalam desain?',
    ['konsistensi', 'konsisten', 'seragam', 'sama di semua'],
    'Konsistensi artinya gaya yang sama diulang di semua halaman. Warna, huruf, dan posisi judul jangan berubah-ubah tiap halaman. Lihat Materi 5.',
  ],
  [
    'Urutan bikin portofolio di Canva gimana?',
    ['urutan', 'langkah', 'cara membuat', 'cara bikin', 'tahapan', 'step'],
    'Urutannya:\n- Tentukan template.\n- Masukkan konten (profil, pendidikan, skill).\n- Susun karya beserta keterangannya.\n- Rapikan tampilan (layout, warna, huruf).\nKerjakan satu halaman sampai rapi dulu, baru lanjut. Lihat Materi 6.',
  ],
  [
    'Portofolio sebaiknya berapa halaman?',
    ['berapa halaman', 'jumlah halaman', 'halaman', 'panjang portofolio'],
    'Susunan yang disarankan: sampul, profil, pendidikan, skill, 3 sampai 4 halaman karya, lalu kontak. Jangan kebanyakan halaman ya. Lihat Materi 6.',
  ],
  [
    'Kalimat di portofolio sebaiknya seperti apa?',
    ['kalimat', 'tulisan', 'paragraf', 'bahasa', 'teks panjang'],
    'Pakai kalimat pendek, bukan paragraf panjang. Perekrut biasanya cuma memindai sekilas, jadi yang singkat dan jelas lebih gampang dibaca. Lihat Materi 6.',
  ],
  [
    'Apa yang dicek sebelum portofolio dibagikan?',
    [
      'cek sebelum',
      'sebelum kirim',
      'sebelum dikirim',
      'sebelum dibagikan',
      'sebelum share',
      'memeriksa',
      'periksa',
      'salah ketik',
      'typo',
      'cek ulang',
    ],
    'Cek salah ketik, kelengkapan, kualitas gambar, dan tautannya. Minta satu teman membacanya dua menit, biasanya dia nemuin yang kamu lewatkan. Lihat Materi 7.',
  ],
  [
    'Simpan portofolio pakai format apa?',
    ['format', 'pdf', 'png', 'jpg', 'simpan', 'download', 'unduh'],
    'Tergantung tujuannya:\n- **PDF Standar**: buat lamaran lewat email. Tautannya tetap bisa diklik.\n- **PDF Cetak**: kalau mau dicetak.\n- **PNG atau JPG**: buat media sosial.\nKasih nama file yang jelas, misalnya NamaLengkap_Portofolio_Posisi.pdf. Lihat Materi 7.',
  ],
  [
    'Nama file yang baik seperti apa?',
    ['nama file', 'penamaan', 'desain tanpa judul', 'judul file'],
    'Pakai format NamaLengkap_Portofolio_Posisi.pdf. Jangan kirim file bernama "Desain tanpa judul" ya, kesannya kurang profesional. Lihat Materi 7.',
  ],
  [
    'Gimana cara bikin tautan Canva yang hanya lihat?',
    ['tautan', 'link', 'bagikan', 'share', 'hanya lihat', 'akses'],
    'Di Canva klik **Bagikan**, ubah aksesnya jadi "Siapa saja yang memiliki tautan", pilih izin untuk melihat saja, lalu salin tautannya. Habis itu buka di jendela penyamaran buat mastiin orang lain bisa membukanya. Lihat Materi 7.',
  ],
  [
    'Kenapa tautan harus hanya lihat, bukan edit?',
    [
      'akses edit',
      'bisa edit',
      'kenapa hanya lihat',
      'diubah orang',
      'view only',
      'bukan edit',
      'harus hanya lihat',
      'kenapa tautan',
    ],
    'Kalau aksesnya "bisa edit", orang lain bisa mengubah portofoliomu. Dengan "hanya lihat", isinya aman dan tetap seperti yang kamu buat. Lihat Materi 7.',
  ],
  [
    'Apa itu jendela penyamaran?',
    ['penyamaran', 'incognito', 'private', 'mode samaran'],
    'Jendela penyamaran itu mode browser tanpa akun yang login. Dipakai buat ngecek apakah tautan portofoliomu bisa dibuka orang lain yang nggak punya akses ke akunmu. Lihat Materi 7.',
  ],
  [
    'Gimana cara menilai portofolio sendiri?',
    [
      'menilai',
      'tahu sudah bagus',
      'sudah bagus belum',
      'evaluasi diri',
      'nilai sendiri',
      'nilai portofolio',
      'cara nilai',
      'menilai sendiri',
      'skala',
      'rubrik',
      'bagus atau belum',
      'sudah bagus',
    ],
    'Cek dua hal:\n- **Kelengkapan**: lima bagian ada? Karyanya relevan? Informasinya benar?\n- **Desain**: mudah dibaca, rapi, warna nyaman, huruf konsisten?\nBeri nilai 1 sampai 4 tiap poin, targetnya minimal 3. Lihat Materi 8.',
  ],
  [
    'Yang diperbaiki duluan apa?',
    ['diperbaiki', 'perbaikan', 'memperbaiki', 'urutan memperbaiki', 'urutan perbaikan', 'dulu', 'prioritas'],
    'Urutannya: kesalahan informasi dulu, lalu masalah desain yang besar, terakhir detail kecil. Jangan perbaiki semuanya sekaligus. Lihat Materi 8.',
  ],
  [
    'Minta pendapat ke siapa?',
    ['pendapat', 'masukan', 'feedback', 'saran', 'minta tolong'],
    'Masukan paling berguna datang dari orang yang mirip pembacamu, misalnya kakak tingkat yang udah kerja. Tanya juga: kalau aku jadi perekrut, apa kesan pertamaku dalam 10 detik? Lihat Materi 8.',
  ],
  [
    'Kesalahan apa yang sering terjadi?',
    ['kesalahan', 'salah', 'sering salah', 'hindari', 'jangan'],
    'Beberapa yang paling sering:\n- Menganggap portofolio sama dengan CV.\n- Memasukkan semua karya tanpa dipilih.\n- Karya tanpa keterangan peran dan hasil.\n- Terlalu banyak warna dan jenis huruf.\n- Mengirim tautan dengan akses edit.\nCek bagian "Hindari dan tips" di tiap materi.',
  ],
  [
    'Kenapa materi berikutnya terkunci?',
    [
      'terkunci',
      'kekunci',
      'lock',
      'tidak bisa dibuka',
      'tidak bisa dibuka',
      'kunci',
      'tidak bisa masuk',
      'tidak kebuka',
      'belum bisa dibuka',
      'belum kebuka',
      'belum terbuka',
    ],
    'Semuanya dibuka berurutan biar belajarnya runtut:\n- Materi 1 kebuka setelah pre-test.\n- Materi berikutnya kebuka setelah 3 soal evaluasi formatifnya benar dan kamu klik **Sudah paham**.\n- Aktivitas kebuka setelah 8 materi, praktik setelah semua aktivitas, post-test setelah praktik, lalu refleksi.',
  ],
  [
    'Cara pakai course ini gimana?',
    ['cara pakai', 'cara menggunakan', 'panduan', 'bingung pakai', 'navigasi', 'pakai web', 'pakai course', 'tur'],
    'Ikuti tombol utama di Beranda, nanti kamu diarahkan berurutan: pre-test, 8 materi, 7 aktivitas, praktik di Canva, post-test, refleksi, lalu rapor. Mau lihat tur panduannya lagi? Buka menu di kiri, pilih **Ulangi tur panduan**.',
  ],
  [
    'Bedanya mode Cerita dan Ringkasan?',
    ['mode cerita', 'ringkasan', 'cerita', 'mode baca'],
    '**Cerita**: materi dibagi per slide, cocok buat belajar pertama kali.\n**Ringkasan**: semua bagian dalam satu halaman, tinggal buka yang kamu mau. Cocok buat mengulang.',
  ],
  [
    'Pre-test itu buat apa?',
    ['pre test', 'pretest', 'tes awal', 'sebelum belajar'],
    'Pre-test dipakai buat lihat kemampuanmu sebelum belajar. Dari situ kelihatan materi mana yang perlu dibaca pelan, dan nilainya nanti dibandingkan sama post-test di akhir. Salah juga nggak apa-apa.',
  ],
  [
    'Post-test itu apa?',
    ['post test', 'posttest', 'tes akhir', 'evaluasi akhir', 'n gain', 'ulang post test'],
    'Post-test itu tes setelah praktik. Soalnya sama dengan pre-test, urutannya diacak, dan ada pembahasannya. Boleh diulang, tapi yang dibandingkan sama pre-test cuma percobaan pertama.',
  ],
  [
    'Evaluasi formatif itu apa?',
    ['evaluasi formatif', 'formatif', 'soal di materi', 'tiga soal', '3 soal'],
    'Evaluasi formatif itu tiga soal singkat di tiap materi buat ngecek pemahamanmu. Kalau salah, ada petunjuknya dan kamu boleh coba lagi. Materi bisa diselesaikan setelah ketiganya benar.',
  ],
  [
    'Tugas portofolio di materi wajib nggak?',
    ['tugas portofolio', 'tugas materi', 'tugas di materi', 'bahan portofolio', 'bahanku', 'tugas wajib'],
    'Nggak wajib, tapi kepakai banget. Isinya tersimpan otomatis dan terkumpul di menu **Bahan portofolio**. Waktu praktik kamu tinggal salin ke Canva, dan template Studio juga terisi dari situ.',
  ],
  [
    'Aku bukan anak desain, tetap perlu portofolio?',
    ['bukan anak desain', 'bukan desainer', 'bukan desain', 'non desain', 'selain desain', 'bidang lain', 'administrasi', 'pemasaran', 'guru'],
    'Tetap berguna, karena semua bidang bisa menunjukkan bukti kerja:\n- **Administrasi**: rekap data, arsip, formulir.\n- **Pemasaran**: kalender konten, hasil kampanye.\n- **Pendidikan**: modul ajar, media belajar.\n- **IT dan data**: dashboard, website, analisis.\nLihat Materi 1.',
  ],
  [
    'Gimana cara ganti bidang contohnya?',
    ['ganti bidang', 'pilih bidang', 'bidang kerja', 'ubah bidang', 'contoh bidang'],
    'Buka **Profil**, lalu klik **Ganti** di bagian bidang. Contoh di materi, aktivitas, dan simulasi langsung menyesuaikan. Progresmu tetap aman.',
  ],
  [
    'Boleh menampilkan dokumen dari tempat magang?',
    ['izin', 'rahasia', 'privasi', 'data pribadi', 'dokumen kantor', 'dokumen magang', 'samarkan', 'nomor ktp'],
    'Boleh kalau sudah dapat izin. Samarkan dulu nama orang, nomor, dan data lain yang rahasia. Nomor KTP dan alamat lengkapmu juga nggak perlu ditampilkan. Lihat Materi 7.',
  ],
  [
    'Gimana cara dapat sertifikat?',
    ['sertifikat', 'certificate', 'piagam'],
    'Sertifikat kebuka kalau nilai post-test-mu minimal 70. Setelah itu buka rapor atau menu, pilih **Sertifikat**, cek namamu, lalu unduh PNG atau simpan PDF.',
  ],
  [
    'Progresku tersimpan di mana?',
    ['progres', 'tersimpan', 'hilang', 'simpan progres', 'data'],
    'Progresmu tersimpan otomatis di browser yang kamu pakai. Jadi pakai browser dan perangkat yang sama ya. Kalau datanya dihapus atau pakai mode penyamaran, progres bisa hilang.',
  ],
  [
    'Apa itu lencana?',
    ['lencana', 'badge', 'penghargaan'],
    'Lencana itu penghargaan kecil yang kamu dapat otomatis sambil belajar, misalnya waktu selesai Materi 1 atau dapat nilai post-test 85 ke atas. Ada 8 lencana. Lihat di pintasan Lencana di Beranda.',
  ],
  [
    'Praktiknya bisa pakai HP?',
    ['pakai hp', 'lewat hp', 'di hp', 'hp bisa', 'aplikasi canva', 'tanpa laptop', 'nggak punya laptop', 'handphone', 'ponsel'],
    'Bisa. Pasang aplikasi Canva, lalu bolak-balik antara course ini dan Canva. Bahannya tinggal kamu salin dari **Bahanku**. Kalau ada laptop, menata halaman lebih enak di layar yang lebar.',
  ],
  [
    'Praktiknya dikerjakan di mana?',
    ['praktik', 'canva langsung', 'mengerjakan', 'simulasi'],
    'Praktiknya langsung di Canva: buka Canva di tab lain, kerjakan 4 langkahnya, lalu centang di course ini. Ada juga mode **Coba simulasi** buat latihan dulu sebelum ke Canva.',
  ],
  [
    'Contoh portofolio jadi ada?',
    ['contoh', 'contoh portofolio', 'referensi', 'inspirasi'],
    'Ada! Buka pintasan **Contoh** di Beranda. Isinya buku 8 halaman portofolio contoh. Klik titik kuningnya buat lihat kenapa bagian itu udah bagus.',
  ],
  [
    'Template Canva yang cocok buatku apa?',
    [
      'cocok buatku',
      'template cocok',
      'template yang cocok',
      'gaya template',
      'minimalis',
      'kreatif',
      'profesional',
      'rekomendasi template',
      'pilih template',
      'desainer',
    ],
    'Coba buka menu, pilih **Gaya template Canva**. Ada tiga gaya: Minimalis, Kreatif, dan Profesional, lengkap sama cocoknya buat bidang apa dan tombol buat cari di Canva.',
  ],
];
const FSTOP = new Set(
  'yang dan di ke dari itu ini apa aja saja gimana bagaimana cara kalau kalo aku saya kamu ya sih dong nih tuh untuk buat dengan atau ada adalah bisa harus perlu sebaiknya mau jadi juga lagi udah sudah biar agar supaya karena kenapa tidak nggak gak ga'.split(
    ' ',
  ),
);
const FSL = {
  udah: 'sudah',
  dah: 'sudah',
  sumpek: 'padat',
  rame: 'padat',
  slide: 'halaman',
  slides: 'halaman',
  lembar: 'halaman',
  diklik: 'dibuka',
  klik: 'buka',
  kebuka: 'dibuka',
  ngeklik: 'buka',
  lulusan: 'lulus',
  tau: 'tahu',
  liat: 'lihat',
  dikit: 'sedikit',
  banget: '',
  bgt: '',
  kok: '',
  sih: '',
  dong: '',
  deh: '',
  nih: '',
  kak: '',
  tuh: 'itu',
  tu: 'itu',
  gabisa: 'tidak bisa',
  gbs: 'tidak bisa',
  gakbisa: 'tidak bisa',
  ga: 'tidak',
  gak: 'tidak',
  nggak: 'tidak',
  ngga: 'tidak',
  enggak: 'tidak',
  g: 'tidak',
  yg: 'yang',
  dgn: 'dengan',
  dg: 'dengan',
  utk: 'untuk',
  tdk: 'tidak',
  bgt: 'banget',
  gmn: 'gimana',
  gimana: 'gimana',
  apaan: 'apa',
  macem: 'macam',
  dapet: 'dapat',
  dpt: 'dapat',
  simpen: 'simpan',
  kesimpen: 'tersimpan',
  dimasukin: 'dimasukkan',
  masukin: 'masukkan',
  bikin: 'buat',
  gw: 'aku',
  gue: 'aku',
  sy: 'saya',
  ak: 'aku',
  pake: 'pakai',
  pakek: 'pakai',
  kyk: 'kayak',
  kek: 'kayak',
  udh: 'sudah',
  blm: 'belum',
  krn: 'karena',
  jg: 'juga',
  aja: 'saja',
  bener: 'benar',
  dipake: 'dipakai',
  ngedit: 'edit',
  diedit: 'edit',
  ngecek: 'cek',
  dicek: 'cek',
  ngirim: 'kirim',
  link: 'tautan',
  file: 'file',
  hp: 'hp',
  foto: 'foto',
  fonts: 'font',
};
const fNorm = (t) =>
  ' ' +
  String(t || '')
    .toLowerCase()
    .replace(/[^a-z0-9:]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((w) => FSL[w] || w)
    .join(' ') +
  ' ';
const fTok = (t) =>
  fNorm(t)
    .trim()
    .split(' ')
    .filter((w) => w && !FSTOP.has(w));
function fStem(w) {
  const b0 = w.replace(/(nya|lah|kah|pun)$/, '');
  const bases = new Set([b0]);
  if (b0.length > 5) {
    bases.add(b0.replace(/kan$/, ''));
    bases.add(b0.replace(/an$/, ''));
    bases.add(b0.replace(/in$/, ''));
  } else if (b0.length > 4) {
    bases.add(b0.replace(/an$/, ''));
    bases.add(b0.replace(/in$/, ''));
  }
  const out = new Set();
  for (const x of bases) {
    const pre = [
      ['meng', ''],
      ['meny', 's'],
      ['mem', 'p'],
      ['mem', ''],
      ['men', 't'],
      ['men', ''],
      ['me', ''],
      ['peng', ''],
      ['peny', 's'],
      ['pem', 'p'],
      ['pem', ''],
      ['pen', 't'],
      ['pen', ''],
      ['per', ''],
      ['pe', ''],
      ['di', ''],
      ['ter', ''],
      ['ber', ''],
      ['ke', ''],
      ['se', ''],
    ];
    out.add(x);
    for (const [p, r] of pre)
      if (x.startsWith(p) && x.length - p.length >= 3) {
        const y = r + x.slice(p.length);
        out.add(y);
        if (y.startsWith('per') && y.length > 6) out.add(y.slice(3));
      }
    if (/^m[aiueo]/.test(x)) out.add('p' + x.slice(1));
    if (/^n[aiueo]/.test(x)) out.add('t' + x.slice(1));
    if (/^ny/.test(x)) out.add('s' + x.slice(2));
    if (/^ng[aiueo]/.test(x)) out.add('k' + x.slice(2));
  }
  return out;
}
const fStems = (t) => {
  const S2 = new Set();
  fTok(t).forEach((w) => {
    if (w == 'portofolio' || w == 'canva') return;
    fStem(w).forEach((v) => v.length >= 3 && S2.add(v));
  });
  return S2;
};
let FIDX = null;
function faqFind(q) {
  if (!FIDX) FIDX = FAQ.map((f) => fStems(f[0] + ' ' + f[1].join(' ')));
  const n = fNorm(q),
    qt = n.trim().split(' '),
    qs = fTok(q)
      .filter((w) => w != 'portofolio' && w != 'canva')
      .map(fStem);
  return FAQ.map((f, i) => {
    let sc = 0;
    f[1].forEach((k) => {
      const kk = fNorm(k),
        multi = kk.trim().includes(' ');
      if (n.includes(kk)) sc += multi ? 4 : 3;
      else if (!multi) {
        const w = kk.trim();
        if (w.length >= 4 && qt.some((t) => t.length > w.length && t.startsWith(w))) sc += 3;
      }
    });
    qs.forEach((set) => {
      for (const v of set) {
        if (FIDX[i].has(v)) {
          sc += 1.5;
          break;
        }
      }
    });
    return { i, sc };
  }).sort((a, b) => b.sc - a.sc);
}
function faqAnswer(q) {
  const r = faqFind(q),
    top = r[0];
  if (!top || top.sc < 3) {
    const sug = r
      .filter((x) => x.sc > 0)
      .slice(0, 3)
      .map((x) => FAQ[x.i][0]);
    const pick = sug.length ? sug : [FAQ[1][0], FAQ[10][0], FAQ[34][0]];
    return {
      t: 'Hmm, aku belum punya jawaban yang pas buat itu. Coba salah satu pertanyaan ini, atau tulis pakai kata kunci yang lebih spesifik (misalnya "jumlah karya" atau "format PDF").',
      sug: pick,
    };
  }
  const rel = r
    .slice(1)
    .filter((x) => x.sc >= 2)
    .slice(0, 2)
    .map((x) => FAQ[x.i][0]);
  return { t: FAQ[top.i][2], sug: rel };
}

/* ================= Navigasi ================= */
var INGO = 0,
  HNAV = 0,
  HPOP = 0;
P.search = '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';
/* tombol kembali di HP / browser: balik ke layar sebelumnya, bukan keluar */
function navPush(r, i) {
  if (HNAV && HNAV.r === r && HNAV.i === i) {
    HNAV = 0;
    return;
  }
  try {
    const st = history.state;
    if (st && st.r === r && st.i === i && !st.sh) return;
    const ns = { r, i };
    if (!st || !st.r || st.sh) history.replaceState(ns, '');
    else history.pushState(ns, '');
  } catch (e) {}
}
{
  const sh0 = sheet;
  sheet = function (k) {
    sh0(k);
    document.documentElement.classList.add('shon');
    setTimeout(() => {
      if (!document.documentElement.classList.contains('shon')) return;
      document.getAnimations().forEach((a) => {
        const el = a.effect && a.effect.target, tm = a.effect && a.effect.getTiming && a.effect.getTiming();
        if (tm && tm.iterations === Infinity && a.playState == 'running' && el && el.closest && el.closest('#view')) {
          a.pause();
          a.__shp = 1;
        }
      });
    }, 60);
    try {
      const st = history.state;
      if (!(st && st.sh)) history.pushState(Object.assign({ r: cur.r, i: cur.i }, st || {}, { sh: 1 }), '');
    } catch (e) {}
  };
}
{
  const cs0 = closeSh;
  closeSh = function (fromPop) {
    const was = document.getElementById('sh').classList.contains('on');
    cs0();
    document.documentElement.classList.remove('shon');
    if (typeof IDLE == 'undefined' || !IDLE)
      document.getAnimations().forEach((a) => {
        if (a.__shp && a.playState == 'paused' && !(REST && a.effect.target.closest('#view'))) a.play();
        a.__shp = 0;
      });
    if (was && fromPop !== true && !INGO) {
      try {
        if (history.state && history.state.sh) {
          HPOP = 1;
          history.back();
        }
      } catch (e) {}
    }
  };
}
addEventListener('popstate', (e) => {
  if (HPOP) {
    HPOP = 0;
    return;
  }
  const st = e.state;
  if (document.getElementById('bkfs')) {
    bkFsClose();
    try {
      history.pushState(
        Object.assign({}, st || {}, { sh: document.getElementById('sh').classList.contains('on') ? 1 : 0 }),
        '',
      );
    } catch (x) {}
    return;
  }
  if (TR) {
    tourEnd();
  }
  if (document.getElementById('sh').classList.contains('on')) {
    closeSh(true);
    if (!st || (st.r === cur.r && st.i === cur.i)) return;
  }
  if (st && st.r && (st.r !== cur.r || st.i !== cur.i)) {
    if (lock(st.r, st.i)) {
      try {
        history.replaceState({ r: cur.r, i: cur.i }, '');
      } catch (x) {}
      return;
    }
    HNAV = { r: st.r, i: st.i };
    go(st.r, st.i, 'b');
  }
});
/* judul kecil di atas bisa diklik */
document.getElementById('crumb').addEventListener('click', () => {
  if (cur.r == 'materi') sheet('mlist');
  else if (/^a\d$/.test(cur.r)) go('akt');
});
/* pencarian di menu */
var MSIDX = null;
function mIdx() {
  const L = [];
  M.forEach((m, i) => {
    L.push({
      t: m.t,
      s: `Materi ${i + 1}`,
      ic: 'book',
      a: `mGoSlide(${i},0)`,
      x: m.t + ' ' + m.s,
      lk: () => lock('materi', i),
    });
    L.push({
      t: KMT[i][0],
      s: `Tugas Materi ${i + 1}`,
      ic: 'lap',
      a: `kmGo(${i})`,
      x: `${KMT[i][0]} tugas portofolio bahan ${KMT[i][1]}`,
      lk: () => lock('materi', i),
    });
    m.p.forEach((p, j) =>
      L.push({
        t: p[0],
        s: `Materi ${i + 1} · ${m.t}`,
        ic: 'doc',
        a: `mGoSlide(${i},${j + 2})`,
        x: p[0] + ' ' + (GL[p[0]] || '') + ' ' + p[1].replace(/<[^>]+>/g, ''),
        lk: () => lock('materi', i),
      }),
    );
  });
  [
    ['Aktivitas', 'akt', 'task', 'latihan kuis'],
    ['Praktik di Canva', 'praktik', 'lap', 'langkah canva template'],
    ['Pre-test', 'pre', 'bulb', 'tes awal soal nilai sebelum belajar'],
    ['Post-test', 'evaluasi', 'flag', 'evaluasi akhir tes soal nilai'],
    ['Refleksi', 'refleksi', 'ref', 'menilai diri'],
    ['Rapor', 'rapor', 'star', 'hasil nilai lencana'],
    ['Peta konsep', 'konsep', 'net', 'rangkuman semua materi'],
  ].forEach((x) =>
    L.push({ t: x[0], s: 'Halaman', ic: x[2], a: `go('${x[1]}')`, x: x[0] + ' ' + x[3], lk: () => lock(x[1]) }),
  );
  [
    ['Tujuan belajar', 'goal', 'target', 'tujuan belajar capaian'],
    ['Cara pakai', 'how', 'map', 'cara pakai panduan alur urutan'],
    ['Bidang yang kamu incar', 'bid', 'target', 'bidang kerja contoh administrasi pemasaran pendidikan desain data'],
    ['Bahan portofoliomu', 'bahan', 'copy', 'bahan tugas profil skill keterangan karya email lamaran nama file salin'],
    ['Contoh portofolio jadi', 'book', 'doc', 'contoh portofolio benar salah'],
    ['Gaya template Canva', 'tpl', 'grid', 'template minimalis kreatif profesional'],
    ['Sertifikat', 'cert', 'award', 'sertifikat unduh'],
    ['Video intro', 'intro', 'play', 'video intro pengenalan'],
    ['Sumber materi', 'src', 'doc', 'sumber rujukan referensi daftar pustaka jurnal artikel video'],
    ['Tentang', 'about', 'target', 'tentang tim kelompok pengembang dosen'],
  ].forEach((x) => L.push({ t: x[0], s: 'Bantuan', ic: x[2], a: `sheet('${x[1]}')`, x: x[0] + ' ' + x[3] }));
  FAQ.forEach((f) =>
    L.push({
      t: f[0],
      s: 'Tanya Kak Folio',
      ic: 'chat',
      a: `mAsk(${JSON.stringify(f[0]).replace(/"/g, '&quot;')})`,
      x: f[0] + ' ' + f[1].join(' '),
    }),
  );
  L.forEach((o) => {
    o.st = fStems(o.x);
    o.n = fNorm(o.t);
  });
  return L;
}
function mSearch(q) {
  const res = document.getElementById('msres'),
    ml = document.getElementById('mlist0');
  if (!res || !ml) return;
  q = q.trim();
  if (!q) {
    res.hidden = true;
    ml.hidden = false;
    return;
  }
  MSIDX = MSIDX || mIdx();
  const qn = fNorm(q),
    qs = fTok(q)
      .filter((w) => w != 'portofolio')
      .map(fStem);
  const qw = fTok(q).filter((w) => w != 'portofolio' && w.length >= 3);
  const sc = MSIDX.map((o) => {
    let v = 0;
    if (o.n.includes(qn.trim())) v += 5;
    qs.forEach((set) => {
      for (const x of set) {
        if (o.st.has(x)) {
          v += 2;
          break;
        }
      }
    });
    if (v) {
      const head = fNorm(o.x).slice(0, o.t.length + 48);
      const all = fNorm(o.x);
      qw.forEach((w) => {
        if (head.includes(' ' + w)) v += 1.5;
        const c = all.split(' ' + w).length - 1;
        if (c > 1) v += Math.min(2, (c - 1) * 0.75);
      });
    }
    return { o, v };
  })
    .filter((x) => x.v >= 2)
    .sort((a, b) => b.v - a.v)
    .slice(0, 8);
  ml.hidden = true;
  res.hidden = false;
  res.innerHTML = sc.length
    ? sc
        .map(({ o }) => {
          const lk = o.lk && o.lk();
          return `<button class="mi ${lk ? 'lk' : ''}" onclick="${o.a}"><span class="ic">${I(lk ? 'lock' : o.ic)}</span><span class="msx"><b>${esc(o.t)}</b><small>${esc(o.s)}${lk ? ' · terkunci' : ''}</small></span></button>`;
        })
        .join('')
    : `<div class="msno">${I('search')}<b>Belum ketemu</b><small>Coba kata lain, atau tanya langsung ke Kak Folio.</small><button class="btn sm" onclick="mAsk(document.getElementById('msq').value)">${I('chat')} Tanya Kak Folio</button></div>`;
}
function mGoSlide(i, k) {
  if (lock('materi', i)) {
    toast(lock('materi', i), 'lock');
    sfx('no');
    return;
  }
  R.sl = R.sl || {};
  R.sl[i] = k;
  closeSh();
  if (cur.r == 'materi' && cur.i == i && document.getElementById('slt')) {
    slShow(k, 1);
    return;
  }
  go('materi', i);
}
function mAsk(q) {
  q = String(q || '').trim();
  if (!q) return;
  sheet('ai');
  setTimeout(() => aiSend(q), 60);
}

/* ---------- Asisten AI ---------- */
function aiKB() {
  return (
    M.map(
      (m, i) =>
        `Materi ${i + 1}: ${m.t}. ${m.s}\n` +
        m.p.map((x) => `- ${x[0]}: ${x[1]}`).join('\n') +
        `\nKesalahan umum: ${m.h.join('; ')}\nTips: ${m.tip}`,
    ).join('\n\n') +
    `\n\nLangkah praktik di Canva:\n` +
    PR.map((x, i) => `${i + 1}. ${x.t}: ${x.l.join(' ')}`).join('\n')
  );
}
const AIR =
  () => `Kamu adalah "Kak Folio", asisten belajar di media pembelajaran interaktif "Portofolio Digital Menggunakan Canva" untuk fresh graduate di Indonesia.
Cara menjawab:
- Bahasa Indonesia santai dan ramah, sapa pengguna dengan "kamu". Jangan kaku seperti robot.
- Singkat dan jelas: maksimal sekitar 120 kata. Boleh pakai poin pendek yang diawali "- ".
- Utamakan isi materi di bawah. Kalau cocok, sebutkan materi yang bisa dibaca ulang dengan format "Materi N".
- Kalau pertanyaan di luar portofolio, Canva, atau melamar kerja, jawab singkat lalu ajak kembali ke topik.
- Jangan mengarang fitur atau menu Canva yang tidak kamu yakini. Bilang terus terang kalau tidak yakin.
- Jangan pakai heading atau tabel.
Pengguna sedang membuka: ${aiWhere()}.${S.name ? ' Nama panggilannya: ' + S.name + '.' : ''}

ISI MATERI:
${aiKB()}`;
function aiWhere() {
  if (cur.r == 'materi') return 'Materi ' + (cur.i + 1) + ' (' + M[cur.i].t + ')';
  const n = {
    home: 'Beranda',
    akt: 'daftar aktivitas',
    praktik: 'praktik di Canva',
    evaluasi: 'post-test',
    refleksi: 'refleksi',
    rapor: 'rapor',
    konsep: 'peta konsep',
    pre: 'pre-test',
  }[cur.r];
  return n || (/^a\d$/.test(cur.r) ? 'Aktivitas ' + cur.r[1] : 'halaman awal');
}
const AIQ = [
  'Bedanya CV sama portofolio apa?',
  'Fresh graduate belum punya karya, terus gimana?',
  'Berapa karya yang ideal?',
  'Cara bikin tautan Canva yang hanya lihat?',
];
function aiMd(t) {
  let h = esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(
      /\bMateri ([1-8])\b/g,
      (m, n) => `<button class="ailk" onclick="go('materi',${n - 1})">Materi ${n}</button>`,
    );
  const L = h.split('\n');
  let out = '',
    ul = false;
  for (const l of L) {
    const m = l.match(/^\s*[-•*]\s+(.*)/);
    if (m) {
      if (!ul) {
        out += '<ul>';
        ul = true;
      }
      out += `<li>${m[1]}</li>`;
    } else {
      if (ul) {
        out += '</ul>';
        ul = false;
      }
      if (l.trim()) out += `<p>${l}</p>`;
    }
  }
  if (ul) out += '</ul>';
  return out;
}
function aiSheet() {
  const T = R.ai || (R.ai = { t: [], busy: 0 });
  setTimeout(aiScroll, 30);
  return `<div class="aiw"><div class="aim" id="aim">${T.t.length ? T.t.map(aiBub).join('') : `<div class="aihi"><span class="aiav">${I('spark')}</span><div><b>Halo${S.name ? ', ' + esc(S.name) : ''}! Aku Kak Folio.</b><p class="small">Tanya apa aja soal portofolio dan Canva.</p><span class="aimode">${I('book')} Jawaban dari materi FolioKit</span></div></div>`}</div>${T.t.length ? '' : `<div class="aiq">${AIQ.map((q) => `<button class="chip" onclick="aiSend(this.textContent)">${q}</button>`).join('')}</div>`}<form class="aif" onsubmit="event.preventDefault();aiSend(this.q.value)"><input name="q" class="inp" maxlength="400" placeholder="Tulis pertanyaanmu..." autocomplete="off" aria-label="Pertanyaan" ${T.busy ? 'disabled' : ''}><button class="btn aibt" type="${T.busy ? 'button' : 'submit'}" onclick="${T.busy ? 'aiStop()' : ''}" aria-label="${T.busy ? 'Berhenti' : 'Kirim'}">${I(T.busy ? 'stop' : 'send')}</button></form><p class="small aint"></p></div>`;
}
function aiBub(m) {
  return m.role == 'user'
    ? `<div class="aiu">${esc(m.content)}</div>`
    : `<div class="aia"><span class="aiav">${I('spark')}</span><div class="aitx">${aiInner(m)}</div></div>`;
}
function aiInner(m) {
  return (
    (m.err
      ? `<p class="aier">${esc(m.content)}</p>`
      : m.content
        ? aiMd(m.content)
        : '<span class="dots3"><i></i><i></i><i></i></span>') +
    (m.note ? `<p class="ainote">${esc(m.note)}</p>` : '') +
    (m.sug && m.sug.length && !R.ai.busy
      ? `<div class="aisug">${m.sug.map((q) => `<button class="chip" onclick="aiSend(this.textContent)">${esc(q)}</button>`).join('')}</div>`
      : '')
  );
}
function aiScroll() {
  const m = document.getElementById('aim');
  if (m) m.scrollTop = m.scrollHeight;
}
var AICTL = null;
async function aiSend(q) {
  q = String(q || '').trim();
  const T = R.ai || (R.ai = { t: [], busy: 0 });
  if (!q || T.busy) return;
  T.t.push({ role: 'user', content: q });
  const ans = { role: 'assistant', content: '' };
  T.t.push(ans);
  T.busy = 1;
  sheet('ai');
  const upd = () => {
    const b = document.querySelectorAll('#aim .aia .aitx');
    const el = b[b.length - 1];
    if (el) el.innerHTML = aiInner(ans);
    aiScroll();
  };
  const local = async (note) => {
    const f = faqAnswer(q);
    ans.err = 0;
    ans.content = '';
    ans.note = note || '';
    ans.sug = f.sug;
    await new Promise((r) => setTimeout(r, 900)); // titik "lagi ngetik" dulu
    const full = f.t;
    if (RM.matches) {
      ans.content = full;
    } else {
      for (let i = 0; i < full.length; i += 3) {
        ans.content = full.slice(0, i);
        upd();
        await new Promise((r) => setTimeout(r, 16));
      }
      ans.content = full;
    }
  };
  // Kak Folio selalu menjawab dari kumpulan tanya jawab bawaan (fitur AI sudah dihapus)
  await local();
  T.busy = 0;
  if (document.getElementById('aim')) sheet('ai');
}
function aiStop() {
  if (AICTL) AICTL.abort();
}

/* ---------- Sertifikat ---------- */
function certSheet() {
  if (!(S.ev.best >= 70))
    return `<div class="aino">${I('award')}<b>Sertifikat belum terbuka</b><p class="small">Sertifikat bisa diambil setelah nilai post-test-mu minimal 70. ${S.ev.best != null ? 'Nilai terbaikmu sekarang ' + S.ev.best + '.' : 'Kamu belum mengerjakan post-test.'}</p>${lock('evaluasi') ? '' : `<button class="btn sm" onclick="go('evaluasi')">${I('flag')} Ke post-test</button>`}</div>`;
  setTimeout(certDraw, 40);
  return `<div class="crt"><div class="crtv"><img id="crti" alt="Pratinjau sertifikat"><span class="crtl" id="crtl"><span class="dots3"><i></i><i></i><i></i></span></span></div><div class="crtf"><label class="small" style="font-weight:600">Nama di sertifikat<input class="inp" id="crtn" style="margin-top:6px" maxlength="40" value="${esc(S.cname || S.name || '')}" placeholder="Tulis nama lengkapmu" oninput="S.cname=this.value;save();clearTimeout(window.crtT);window.crtT=setTimeout(certDraw,300)"></label><p class="small">Nilai post-test: <b>${S.ev.best}</b>${S.pre.sc != null && S.ev.best > S.pre.sc ? ` · naik ${S.ev.best - S.pre.sc} poin dari pre-test` : ''}</p><div class="row"><button class="btn" onclick="loadBtn(this,certSave,'Menyiapkan...')">${I('dl')} Unduh PNG</button><button class="btn g" onclick="certPdf()">${I('doc')} Simpan PDF</button></div><p class="small" id="crth">Nggak keunduh? Tekan lama gambarnya, lalu simpan.</p></div></div>`;
}
function certDraw() {
  const W = 1600,
    H = 1131,
    c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');
  const nm = (S.cname || S.name || 'Peserta').trim() || 'Peserta';
  const go2 = () => {
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#f4f9ff');
    g.addColorStop(1, '#eef2ff');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    const b = x.createLinearGradient(0, 0, W, 0);
    b.addColorStop(0, '#1e4fb0');
    b.addColorStop(0.5, '#3b82f6');
    b.addColorStop(1, '#7c3aed');
    x.fillStyle = b;
    x.fillRect(0, 0, W, 22);
    x.fillRect(0, H - 22, W, 22);
    x.strokeStyle = '#c7d7f5';
    x.lineWidth = 3;
    x.strokeRect(60, 60, W - 120, H - 120);
    x.strokeStyle = '#e0e9fb';
    x.lineWidth = 1.5;
    x.strokeRect(78, 78, W - 156, H - 156);
    x.globalAlpha = 0.08;
    x.fillStyle = '#7c3aed';
    x.beginPath();
    x.arc(W - 140, 190, 240, 0, 7);
    x.fill();
    x.fillStyle = '#3b82f6';
    x.beginPath();
    x.arc(150, H - 150, 260, 0, 7);
    x.fill();
    x.globalAlpha = 1;
    x.textAlign = 'center';
    x.fillStyle = '#7c3aed';
    x.font = '600 26px Poppins, sans-serif';
    x.fillText('SERTIFIKAT PENYELESAIAN', W / 2, 215);
    x.fillStyle = '#123a8f';
    x.font = '700 64px Poppins, sans-serif';
    x.fillText('Portofolio Digital dengan Canva', W / 2, 300);
    x.fillStyle = '#53638a';
    x.font = '400 28px Inter, sans-serif';
    x.fillText('Diberikan kepada', W / 2, 400);
    let fs = 86;
    x.font = `700 ${fs}px Poppins, sans-serif`;
    while (x.measureText(nm).width > W - 360 && fs > 40) {
      fs -= 4;
      x.font = `700 ${fs}px Poppins, sans-serif`;
    }
    const ng = x.createLinearGradient(W / 2 - 400, 0, W / 2 + 400, 0);
    ng.addColorStop(0, '#1e4fb0');
    ng.addColorStop(1, '#7c3aed');
    x.fillStyle = ng;
    x.fillText(nm, W / 2, 510);
    x.strokeStyle = '#fbbf24';
    x.lineWidth = 5;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(W / 2 - 140, 550);
    x.lineTo(W / 2 + 140, 550);
    x.stroke();
    x.fillStyle = '#0f2b66';
    x.font = '400 28px Inter, sans-serif';
    x.fillText('telah menyelesaikan 8 materi, 7 aktivitas, dan praktik membuat portofolio', W / 2, 625);
    x.fillText('di Canva, serta lulus post-test dengan nilai minimal 70.', W / 2, 668);
    const box = (cx, lbl, val) => {
      x.fillStyle = '#fff';
      x.strokeStyle = '#d6e4f7';
      x.lineWidth = 2;
      const w = 262,
        h = 104,
        l = cx - w / 2,
        t = 712;
      x.beginPath();
      x.roundRect ? x.roundRect(l, t, w, h, 18) : x.rect(l, t, w, h);
      x.fill();
      x.stroke();
      x.fillStyle = '#123a8f';
      x.font = '700 40px Poppins, sans-serif';
      x.fillText(val, cx, t + 56);
      x.fillStyle = '#53638a';
      x.font = '500 20px Inter, sans-serif';
      x.fillText(lbl, cx, t + 86);
    };
    const pre = S.pre.sc;
    const items = [['Nilai post-test', String(S.ev.best)]];
    if (pre != null && S.ev.best > pre) items.push(['Kenaikan dari pre-test', '+' + (S.ev.best - pre)]);
    items.push(['Lencana', bdN() + '/' + BD.length]);
    const gap = 290,
      st = W / 2 - (gap * (items.length - 1)) / 2;
    items.forEach((it, k) => box(st + k * gap, it[0], it[1]));
    const dt = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    x.fillStyle = '#53638a';
    x.font = '400 22px Inter, sans-serif';
    x.fillText('Jakarta, ' + dt, W / 2, 878);
    const sig = [[W / 2, 'Arman Fadhilah', 'Ketua Kelompok']];
    sig.forEach(([cx, n, r]) => {
      x.strokeStyle = '#bcd6f6';
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(cx - 150, 945);
      x.lineTo(cx + 150, 945);
      x.stroke();
      x.fillStyle = '#123a8f';
      x.font = '600 24px Poppins, sans-serif';
      x.fillText(n, cx, 978);
      x.fillStyle = '#53638a';
      x.font = '400 18px Inter, sans-serif';
      x.fillText(r, cx, 1005);
    });
    x.fillStyle = '#93a3c3';
    x.font = '400 16px Inter, sans-serif';
    x.fillText(
      'Sertifikat media pembelajaran · Pengembangan Multimedia Pembelajaran · Teknologi Pendidikan A',
      W / 2,
      1036,
    );
    CERT = c;
    const im = document.getElementById('crti'),
      l = document.getElementById('crtl');
    if (im) {
      im.src = c.toDataURL('image/png');
      im.onload = () => {
        if (l) l.remove();
      };
    }
  };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go2, go2);
}
var CERT = null;
/* sertifikat jadi PDF lewat jendela cetak browser (pilih "Simpan sebagai PDF"), satu lembar A4 lanskap */
function certPdf() {
  if (INAPP) return toast('Simpan PDF nggak jalan di browser bawaan aplikasi ini. Buka link FolioKit di Chrome atau Safari, lalu coba lagi.', 'warn');
  if (!CERT) {
    certDraw();
    toast('Sertifikat masih disiapkan, coba lagi sebentar.', 'info');
    return;
  }
  const box = document.createElement('div');
  box.id = 'stprint';
  box.innerHTML = '<img class="crtpdf" alt="Sertifikat" src="' + CERT.toDataURL('image/png') + '">';
  document.body.appendChild(box);
  document.documentElement.classList.add('stprinting');
  const done = () => {
    document.documentElement.classList.remove('stprinting');
    box.remove();
    removeEventListener('afterprint', done);
  };
  addEventListener('afterprint', done);
  const im = box.querySelector('img');
  const run = () =>
    setTimeout(() => {
      window.print();
      setTimeout(done, 1500);
    }, 100);
  im.complete ? run() : (im.onload = run);
}
function certSave() {
  if (!CERT) {
    certDraw();
    toast('Sertifikat masih disiapkan, coba lagi sebentar.', 'info');
    return;
  }
  const fn =
    'Sertifikat Portofolio Digital - ' +
    ((S.cname || S.name || 'Peserta')
      .trim()
      .replace(/[\\/:*?"<>|]/g, '')
      .slice(0, 40) || 'Peserta') +
    '.png';
  CERT.toBlob(async (bl) => {
    if (!bl) {
      toast('Gambarnya belum jadi, coba sekali lagi ya.', 'x');
      return;
    }
    if (DLS) {
      try {
        await DLS.save({ filename: fn, data: bl });
        toast('Sertifikat tersimpan.', 'chk');
      } catch (e) {
        const c = e && e.code;
        if (c == 'declined') toast('Unduhan dibatalkan.', 'info');
        else if (c == 'rate_limited') toast('Tunggu sebentar, lalu coba lagi.', 'info');
        else {
          certFallback(bl, fn);
        }
      }
    } else certFallback(bl, fn);
  }, 'image/png');
}
function certFallback(bl, fn) {
  try {
    const u = URL.createObjectURL(bl),
      a = document.createElement('a');
    a.href = u;
    a.download = fn;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
    const h = document.getElementById('crth');
    if (h)
      h.innerHTML =
        '<b>Kalau unduhan tidak muncul</b>, tekan lama atau klik kanan gambar sertifikatnya, lalu pilih simpan gambar.';
  } catch (e) {
    toast('Browser ini nggak bisa unduh otomatis. Simpan gambarnya manual aja ya.', 'info');
  }
}

/* ---------- Gaya template Canva ---------- */
const TPL = [
  {
    n: 'Minimalis',
    q: 'portfolio minimalist',
    d: 'Bersih, banyak ruang kosong, fokus ke karya.',
    c: 'Desainer grafis, UI/UX, fotografer, atau siapa pun yang mau karyanya paling menonjol.',
    pal: ['#111827', '#F3F4F6', '#2563EB'],
    f: 'Poppins + Inter',
    tip: 'Pakai satu warna aksen aja buat judul dan tombol.',
  },
  {
    n: 'Kreatif',
    q: 'portfolio creative colorful',
    d: 'Warna berani dan bentuk dinamis, tapi tetap rapi.',
    c: 'Bidang kreatif: ilustrator, konten kreator, social media, desain kemasan.',
    pal: ['#7C3AED', '#F59E0B', '#FDF2F8'],
    f: 'Montserrat + Open Sans',
    tip: 'Batasi dua warna utama biar nggak ramai.',
  },
  {
    n: 'Profesional',
    q: 'portfolio professional resume',
    d: 'Formal dan terstruktur, gampang dipindai perekrut.',
    c: 'Administrasi, pendidikan, keuangan, marketing, atau perusahaan yang formal.',
    pal: ['#1E3A8A', '#FFFFFF', '#64748B'],
    f: 'Lato + Lato',
    tip: 'Taruh ringkasan pencapaian dalam angka di halaman profil.',
  },
];
function tplPrev(k) {
  const t = TPL[k],
    [a, b, c] = t.pal;
  if (k == 0)
    return `<div class="tpv" style="background:${b}"><i style="left:8%;top:12%;width:30%;height:8%;background:${a};border-radius:3px"></i><i style="left:8%;top:24%;width:20%;height:4%;background:#cbd5e1;border-radius:2px"></i><i style="left:8%;top:40%;width:26%;height:44%;background:#e5e7eb;border-radius:4px"></i><i style="left:37%;top:40%;width:26%;height:44%;background:#e5e7eb;border-radius:4px"></i><i style="left:66%;top:40%;width:26%;height:44%;background:#e5e7eb;border-radius:4px"></i><i style="left:84%;top:12%;width:8%;height:8%;background:${c};border-radius:50%"></i></div>`;
  if (k == 1)
    return `<div class="tpv" style="background:${c}"><i style="left:-10%;top:-20%;width:55%;height:80%;background:${a};border-radius:50%"></i><i style="right:-8%;bottom:-25%;width:45%;height:70%;background:${b};border-radius:50%;opacity:.9"></i><i style="left:8%;top:18%;width:32%;height:9%;background:#fff;border-radius:4px"></i><i style="left:8%;top:31%;width:22%;height:5%;background:#fde68a;border-radius:3px"></i><i style="left:52%;top:20%;width:38%;height:30%;background:#fff;border-radius:8px;transform:rotate(4deg)"></i><i style="left:46%;top:56%;width:30%;height:28%;background:#fff;border-radius:8px;transform:rotate(-5deg)"></i></div>`;
  return `<div class="tpv" style="background:${b}"><i style="left:0;top:0;width:30%;height:100%;background:${a}"></i><i style="left:7%;top:12%;width:16%;height:22%;background:#93c5fd;border-radius:50%"></i><i style="left:6%;top:42%;width:18%;height:4%;background:#fff;border-radius:2px;opacity:.8"></i><i style="left:6%;top:50%;width:14%;height:3%;background:#fff;border-radius:2px;opacity:.5"></i><i style="left:36%;top:12%;width:40%;height:8%;background:${a};border-radius:3px"></i><i style="left:36%;top:26%;width:56%;height:3%;background:${c};opacity:.5;border-radius:2px"></i><i style="left:36%;top:32%;width:50%;height:3%;background:${c};opacity:.5;border-radius:2px"></i><i style="left:36%;top:44%;width:26%;height:40%;background:#e2e8f0;border-radius:4px"></i><i style="left:65%;top:44%;width:27%;height:40%;background:#e2e8f0;border-radius:4px"></i></div>`;
}
function tplSheet() {
  return `<p class="small" style="margin-bottom:12px">Pilih gaya yang cocok sama posisi yang kamu lamar.</p><div class="tpg">${TPL.map((t, k) => `<div class="tpc" style="--k:${k}">${tplPrev(k)}<div class="tpb"><b class="pp">${t.n}</b><p class="small">${t.d}</p><p class="tpk"><b>Cocok buat:</b> ${t.c}</p><div class="tpp">${t.pal.map((c) => `<span title="${c}" style="background:${c}"></span>`).join('')}<small>${t.f}</small></div><p class="tpk">${I('bulb')} ${t.tip}</p><a class="btn sm" href="https://www.canva.com/templates/?query=${encodeURIComponent(t.q)}" target="_blank" rel="noopener">${I('ext')} Cari gaya ${t.n} di Canva</a></div></div>`).join('')}</div>`;
}

/* ---------- profil ---------- */
function accSheet() {
  const nm = S.name || '';
  return `<div class="accw"><span class="avl" id="accA">${esc((nm || '?')[0].toUpperCase())}</span><div style="flex:1;min-width:0"><b id="accN">${esc(nm || 'Tanpa nama')}</b><span class="small">Progres belajar ${pct()}%</span><span class="accb"><i style="width:${pct()}%"></i></span></div></div>
<div class="accs">${[
    ['Materi', mN() + '/8'],
    ['Aktivitas', aN() + '/7'],
    ['Lencana', bdN() + '/' + BD.length],
    ['Post-test', S.ev.best ?? '-'],
  ]
    .map((x) => `<div><b>${x[1]}</b><small>${x[0]}</small></div>`)
    .join('')}</div>
<form class="accf" onsubmit="event.preventDefault();accSave()"><label class="small" style="font-weight:600" for="accI">Nama panggilan</label><div class="accr"><input class="inp" id="accI" maxlength="24" value="${esc(nm)}" placeholder="Tulis nama panggilanmu" autocomplete="given-name" oninput="accLive(this.value)"><button class="btn" id="accS" type="submit" disabled>${I('chk')} Simpan</button></div><p class="small" id="accH"></p></form>
${bidL()}
<div class="bak"><b>Cadangan progres</b><p class="small">Simpan progresmu ke file, lalu buka di HP atau laptop lain.</p><div class="row"><button class="btn sm g" type="button" onclick="bakSave()">${I('dl')} Simpan cadangan</button><button class="btn sm g" type="button" onclick="document.getElementById('bakF').click()">${I('rst')} Pulihkan</button><input type="file" id="bakF" accept=".json,application/json" hidden onchange="bakLoad(this)"></div><p class="small" id="bakH"></p></div>`;
}
/* ---------- cadangan progres (file .json) ---------- */
function bakSave() {
  // foto Studio ada di IndexedDB perangkat ini, jadi disalin ke dalam file supaya ikut pindah
  const c = JSON.parse(JSON.stringify(S));
  imgRefs((o, f) => (o[f] = cvSrc(o[f])), c);
  const data = JSON.stringify({ app: 'portofolio-canva', v: 1, t: new Date().toISOString(), s: c }, null, 1);
  const bl = new Blob([data], { type: 'application/json' });
  const fn = 'Progres Portofolio Canva - ' + ((S.name || 'saya').replace(/[\\/:*?"<>|]/g, '').slice(0, 30) || 'saya') + '.json';
  const h = document.getElementById('bakH');
  const ok = () => {
    if (h) h.innerHTML = I('chk') + ' Cadangan tersimpan.';
  };
  const fb = () => {
    try {
      const u = URL.createObjectURL(bl),
        a = document.createElement('a');
      a.href = u;
      a.download = fn;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 4000);
      ok();
    } catch (e) {
      toast('Di sini belum bisa unduh langsung.', 'info');
    }
  };
  if (DLS)
    DLS.save({ filename: fn, data: bl }).then(ok, (e) => {
      const c = e && e.code;
      if (c == 'declined') toast('Unduhan dibatalkan.', 'info');
      else if (c == 'rate_limited') toast('Tunggu sebentar, lalu coba lagi.', 'info');
      else fb();
    });
  else fb();
}
function bakLoad(inp) {
  const f = inp.files && inp.files[0];
  inp.value = '';
  if (!f) return;
  const h = document.getElementById('bakH');
  const bad = (m) => {
    if (h) h.innerHTML = I('warn') + ' ' + m;
    sfx('no');
  };
  if (f.size > 3e7) return bad('File terlalu besar, sepertinya bukan file cadangan.');
  f.text().then(
    (txt) => {
      let o;
      try {
        o = JSON.parse(txt);
      } catch (e) {
        return bad('File tidak bisa dibaca. Pilih file cadangan .json dari course ini.');
      }
      if (!o || o.app != 'portofolio-canva' || !o.s || typeof o.s != 'object') return bad('Ini bukan file cadangan dari course ini.');
      const d = def(),
        n = {};
      Object.keys(d).forEach((k) => {
        if (k in o.s && (typeof o.s[k] == typeof d[k] || d[k] === null || o.s[k] === null)) n[k] = o.s[k];
      });
      // isi Studio tidak ada di def(); setelan tampilan dan suara tetap mengikuti perangkat ini
      ['st', 'cv'].forEach((k) => o.s[k] && (n[k] = o.s[k]));
      const keep = { prev: S.prev };
      if (S.set) keep.set = S.set;
      S = Object.assign(def(), n, keep);
      S.rf = Object.assign(def().rf, n.rf || {});
      S.ev = Object.assign(def().ev, n.ev || {});
      S.pre = Object.assign(def().pre, n.pre || {});
      S.tour = n.tour || {};
      stFix();
      // cadangan lama hanya menyimpan rujukan foto; kalau fotonya tidak ada di perangkat ini, bingkainya dikosongkan
      imgRefs((x, k) => typeof x[k] == 'string' && x[k].startsWith('idb:') && !IMGC.has(x[k].slice(4)) && (x[k] = ''));
      if (S.cv) S.cv.up = S.cv.up.filter((u) => u && u.s);
      Object.assign(CV, { sel: null, edit: null, hist: [], fut: [] });
      Object.keys(R).forEach((k) => delete R[k]);
      IMGREADY.then(imgMove);
      save();
      hdr();
      sfx('ok');
      toast('Progres dipulihkan.', 'chk');
      closeSh();
      go('home', 0, 'b');
    },
    () => bad('File tidak bisa dibaca.')
  );
}
function accLive(v) {
  const t = v.trim(),
    a = document.getElementById('accA'),
    n = document.getElementById('accN'),
    b = document.getElementById('accS'),
    h = document.getElementById('accH');
  if (a) a.textContent = (t || '?')[0].toUpperCase();
  if (n) n.textContent = t || 'Tanpa nama';
  if (b) b.disabled = t === (S.name || '');
  if (h) {
    h.className = 'small';
    h.textContent = t === (S.name || '') ? '' : 'Belum disimpan.';
  }
}
function accSave() {
  const i = document.getElementById('accI');
  if (!i) return;
  const t = i.value.trim().slice(0, 24),
    old = S.name || '';
  if (t === old) return;
  if (t.length < 2) {
    toast('Nama minimal 2 huruf, karena dipakai di sertifikat.', 'info');
    sfx('no');
    return;
  }
  S.name = t;
  if (!S.cname || S.cname === old) S.cname = t;
  save();
  hdr();
  sfx('ok');
  const hh = document.querySelector('.hello h2');
  if (hh && cur.r == 'home') {
    hh.removeAttribute('data-type');
    hh.textContent = salam() + (t ? ', ' + t : '') + '.';
  }
  const b = document.getElementById('accS'),
    h = document.getElementById('accH'),
    a = document.getElementById('accA');
  if (b) {
    b.disabled = true;
  }
  if (h) {
    h.className = 'small accok';
    h.innerHTML = I('chk') + ' Nama tersimpan.';
  }
  if (a) {
    a.classList.remove('accp');
    void a.offsetWidth;
    a.classList.add('accp');
  }
  toast(t ? `Oke, sekarang kamu dipanggil ${t}.` : 'Nama dikosongkan.', 'chk');
}

/* ===== cek cepat ===== */
/* ===== tujuan belajar tiap materi ===== */
const TJ = [
  ['Menjelaskan arti portofolio digital dengan kata-katamu sendiri', 'Membedakan CV dan portofolio', 'Mengubah satu klaim di CV jadi bukti yang jelas'],
  ['Menyebutkan lima bagian utama portofolio', 'Menentukan isi yang pas untuk tiap bagian', 'Menjelaskan kenapa bagian karya paling penting'],
  ['Memilih karya memakai tiga saringan', 'Menemukan karya dari tugas kuliah, organisasi, atau proyek latihan', 'Menyesuaikan isi portofolio dengan pekerjaan yang dilamar'],
  ['Mengenali bagian-bagian tampilan Canva', 'Memakai template, teks, elemen, dan unggahan', 'Mengatur desain lewat toolbar'],
  ['Mengatur layout dengan jarak tepi dan ruang kosong', 'Memilih warna yang kontras dan tidak ramai', 'Membatasi jenis huruf dan menjaga konsistensi'],
  ['Menyusun portofolio dari template sampai halaman karya', 'Menulis keterangan karya berisi masalah, peran, dan hasil', 'Mengikuti urutan halaman yang disarankan'],
  ['Memeriksa portofolio dan menjaga data pribadi sebelum dibagikan', 'Memilih format simpan yang tepat', 'Membagikan tautan Canva dengan akses hanya lihat'],
  ['Menilai portofolio sendiri dengan rubrik 1 sampai 4', 'Mengurutkan perbaikan dari yang paling penting', 'Merefleksikan hasil dan meminta masukan'],
];
/* ===== landasan teori tiap materi: [isi, sumber singkat] (daftar lengkap di REFT) ===== */
const LD = [
  [
    ['Portofolio adalah kumpulan karya yang <b>dipilih dengan sengaja</b> untuk menunjukkan usaha, perkembangan, dan pencapaian seseorang. Jadi bukan tumpukan semua file.', 'Paulson, Paulson, & Meyer (1991)'],
    ['Portofolio elektronik memakai teknologi supaya karya dalam berbagai bentuk (gambar, video, tautan) bisa dikumpulkan dan dibagikan dengan mudah.', 'Barrett (2007)'],
    ['Studi pelacakan mata di Amerika Serikat mencatat perekrut rata-rata cuma melihat sebuah CV selama 7,4 detik di tahap awal. Angkanya bisa beda di tempat lain, tapi pesannya jelas: bukti terbaikmu harus cepat ketemu.', 'Ladders (2018)'],
  ],
  [
    ['Orang sering memindai halaman web dengan pola seperti huruf F: baris atas dan sisi kiri paling banyak dilihat. Karena itu nama, posisi, dan judul tiap bagian ditaruh di atas dan kiri.', 'Nielsen (2006)'],
    ['Survei ke 237 perusahaan di Amerika Serikat menunjukkan hampir 90% mencari bukti kemampuan memecahkan masalah dan hampir 80% mencari bukti kerja tim di CV lulusan baru. Bagian skill dan karya adalah tempatmu menunjukkannya.', 'NACE (2024)'],
    ['Tentukan dulu bagian utamanya supaya alur ceritanya jelas, baru pilih tampilannya. Lima bagian di materi ini kami susun mengikuti saran itu.', 'S2 Teknologi Pendidikan Unesa (2025)'],
  ],
  [
    ['Portofolio yang baik punya <b>kriteria pemilihan</b> yang jelas. Tiga saringan di materi ini (relevan, berkualitas, terbukti) adalah kriteria itu.', 'Paulson, Paulson, & Meyer (1991)'],
    ['Ada dua wajah portofolio: tempat kerja yang menyimpan semua karya, dan portofolio presentasi yang berisi karya pilihan untuk pembaca tertentu. Yang dikirim ke perekrut adalah yang kedua.', 'Barrett (2010)'],
    ['Survei ke 204 orang yang merekrut di bidang UX memberi saran yang mirip: tampilkan 3 sampai 5 proyek terbaik yang cocok dengan pekerjaannya, lalu jelaskan masalah, peran, dan hasilnya. Kualitas lebih penting daripada jumlah.', 'Krause (2019)'],
  ],
  [
    ['Pemula pun bisa. Dalam pelatihan di SMA Negeri 1 Gowa, 92,3% dari 26 peserta bisa memahami cara memakai Canva untuk berbagai kebutuhan, termasuk portofolio.', 'Suryani dkk. (2024)'],
    ['Template membuatmu tidak perlu memikirkan susunan dan isi sekaligus. Ini sejalan dengan teori beban kognitif: makin sedikit yang harus dipikirkan bersamaan, makin mudah belajarnya.', 'Sweller (1988)'],
    ['Canva juga sudah dipakai di perkuliahan, misalnya di mata kuliah Pengembangan Portofolio di ITB STIKOM Bali.', 'Setiasih (2025)'],
  ],
  [
    ['Desain yang rapi berdiri di atas empat prinsip: <b>kontras, pengulangan, perataan, dan kedekatan</b>. Layout dan konsistensi di materi ini memakai prinsip tersebut.', 'Williams (2015)'],
    ['Hierarki tulisan bisa dibuat lewat ukuran, ketebalan, warna, dan jarak. Jadi kamu tidak perlu menambah banyak jenis huruf.', 'Lupton (2010)'],
    ['Teks biasa butuh kontras minimal <b>4,5 : 1</b> dengan latarnya, teks besar minimal 3 : 1, supaya tetap terbaca oleh orang yang penglihatannya kurang.', 'W3C, WCAG 2.1 (2018)'],
  ],
  [
    ['Orang lebih mudah paham kalau gambar dan penjelasannya ditaruh berdekatan (prinsip kedekatan ruang). Taruh keterangan tepat di samping atau di bawah karyanya.', 'Mayer (2020)'],
    ['Pola masalah, peran, dan hasil mirip metode STAR (Situation, Task, Action, Result) yang dipakai saat wawancara kerja. Jadi keterangan karyamu sekaligus jadi bahan jawaban wawancara.', 'DDI (t.t.)'],
    ['Mengulang gaya yang sama (prinsip pengulangan) membuat semua halaman terasa satu kesatuan. Makanya rapikan satu halaman dulu, lalu jadikan patokan.', 'Williams (2015)'],
  ],
  [
    ['PDF dibuat supaya tampilan dokumen sama di perangkat apa pun. Itu sebabnya PDF dipilih untuk lamaran lewat email.', 'ISO 32000-1 (2008)'],
    ['Tautan Canva bisa diatur jadi hanya lihat, bisa komentar, atau bisa edit. Untuk perekrut, pakai hanya lihat supaya desainmu tidak bisa diubah orang lain.', 'Pusat Bantuan Canva'],
    ['Data yang bisa mengenali seseorang, termasuk nama dan nomor telepon, dilindungi undang-undang. Makanya samarkan data orang lain sebelum karyamu ditampilkan.', 'UU No. 27 Tahun 2022'],
  ],
  [
    ['Rubrik dengan skala yang jelas membuat penilaian lebih adil dan membantu pemilik karya tahu bagian mana yang perlu diperbaiki.', 'Brookhart (2013)'],
    ['Umpan balik paling berguna menjawab tiga pertanyaan: targetku apa, sejauh mana aku sekarang, dan langkah berikutnya apa.', 'Hattie & Timperley (2007)'],
    ['Refleksi adalah inti portofolio. Dengan merenungkan karyanya, pemilik jadi paham kekuatan dan kekurangannya sendiri.', 'Zubizarreta (2009)'],
  ],
];
/* daftar pustaka landasan teori (APA): [rujukan, tautan kalau ada] */
const REFT = [
  ['Barrett, H. C. (2007). Researching electronic portfolios and learner engagement: The REFLECT initiative. <i>Journal of Adolescent &amp; Adult Literacy, 50</i>(6), 436–449.', 'https://doi.org/10.1598/JAAL.50.6.2'],
  ['Barrett, H. C. (2010). Balancing the two faces of ePortfolios. <i>Educação, Formação &amp; Tecnologias, 3</i>(1), 6–14.'],
  ['Brookhart, S. M. (2013). <i>How to create and use rubrics for formative assessment and grading</i>. ASCD.', 'https://www.ascd.org/books/how-to-create-and-use-rubrics-for-formative-assessment-and-grading'],
  ['Canva. (t.t.). Membagikan desain. Pusat Bantuan Canva.', 'https://www.canva.com/id_id/help/share-via-link-or-email/'],
  ['Development Dimensions International. (t.t.). <i>STAR method</i>.', 'https://www.ddi.com/solutions/behavioral-interviewing/star-method'],
  ['Hake, R. R. (1998). Interactive-engagement versus traditional methods. <i>American Journal of Physics, 66</i>(1), 64–74. (Rumus N-gain di rapor.)', 'https://doi.org/10.1119/1.18809'],
  ['Hattie, J., &amp; Timperley, H. (2007). The power of feedback. <i>Review of Educational Research, 77</i>(1), 81–112.', 'https://doi.org/10.3102/003465430298487'],
  ['International Organization for Standardization. (2008). <i>ISO 32000-1: Document management — Portable document format — Part 1: PDF 1.7</i>.'],
  ['Krause, R. (2019). <i>5 steps to creating a UX-design portfolio</i>. Nielsen Norman Group.', 'https://www.nngroup.com/articles/ux-design-portfolios/'],
  ['Ladders, Inc. (2018). <i>Eye-tracking study</i>.'],
  ['Lupton, E. (2010). <i>Thinking with type</i> (2nd ed.). Princeton Architectural Press.'],
  ['Mayer, R. E. (2020). <i>Multimedia learning</i> (3rd ed.). Cambridge University Press.', 'https://doi.org/10.1017/9781316941355'],
  ['National Association of Colleges and Employers. (2024). <i>What are employers looking for when reviewing college students’ resumes?</i>', 'https://www.naceweb.org/talent-acquisition/candidate-selection/what-are-employers-looking-for-when-reviewing-college-students-resumes'],
  ['Nielsen, J. (2006). <i>F-shaped pattern for reading web content</i>. Nielsen Norman Group.', 'https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/'],
  ['Paulson, F. L., Paulson, P. R., &amp; Meyer, C. A. (1991). What makes a portfolio a portfolio? <i>Educational Leadership, 48</i>(5), 60–63.'],
  ['Richland, L. E., Kornell, N., &amp; Kao, L. S. (2009). The pretesting effect: Do unsuccessful retrieval attempts enhance learning? <i>Journal of Experimental Psychology: Applied, 15</i>(3), 243–257. (Alasan ada pre-test.)', 'https://doi.org/10.1037/a0016496'],
  ['Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. <i>Cognitive Science, 12</i>(2), 257–285.', 'https://doi.org/10.1207/s15516709cog1202_4'],
  ['Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.', 'https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang+nomor+27+tahun+2022'],
  ['W3C. (2018). <i>Web Content Accessibility Guidelines (WCAG) 2.1</i>.', 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum'],
  ['Williams, R. (2015). <i>The non-designer\'s design book</i> (4th ed.). Peachpit Press.'],
  ['Zubizarreta, J. (2009). <i>The learning portfolio: Reflective practice for improving student learning</i> (2nd ed.). Jossey-Bass.'],
];
/* landasan teori tiap materi: kotak isi + sumber */
const ldH = (i) =>
  `<div class="ldl">${LD[i].map((x) => `<div class="s-box t ldi"><p>${x[0]}</p><small>${I('book')} ${x[1]}</small></div>`).join('')}</div><p class="small" style="margin-top:10px">Daftar pustaka lengkapnya ada di menu Sumber materi.</p>`;
const tjH = (i) => `<ul class="sumL tjl">${TJ[i].map((t, k) => `<li style="--k:${k}"><b>${I('target')}</b>${t}</li>`).join('')}</ul>`;
const CQ = [
  [
    'Apa bedanya CV dan portofolio?',
    [
      'CV berisi contoh karya, portofolio berisi daftar riwayat hidup',
      'CV menyebut kemampuan, portofolio menunjukkan buktinya',
      'Keduanya sama, hanya beda nama',
    ],
    1,
  ],
  ['Bagian mana yang paling kuat membuktikan kemampuanmu?', ['Profil diri', 'Proyek atau karya', 'Kontak'], 1],
  [
    'Sinta belum pernah bekerja. Mana yang bisa ia jadikan karya?',
    ['Laporan kegiatan organisasi yang ia susun sendiri', 'Karya temannya, asal izin dulu', 'Belum ada, jadi ia harus menunggu sampai diterima kerja'],
    0,
  ],
  ['Di Canva, karyamu sendiri dimasukkan lewat menu...', ['Elemen', 'Unggahan', 'Teks'], 1],
  ['Berapa jenis huruf maksimal yang disarankan?', ['Dua', 'Empat', 'Bebas, makin banyak makin bagus'], 0],
  [
    'Keterangan karya yang baik berisi...',
    ['Masalah, peran, dan hasil', 'Tanggal, ukuran file, dan nama aplikasinya', 'Judulnya saja, biar ringkas'],
    0,
  ],
  ['Akses tautan Canva yang tepat untuk perekrut adalah...', ['Bisa edit', 'Hanya lihat', 'Bisa komentar'], 1],
  [
    'Saat memperbaiki portofolio, mana yang didahulukan?',
    ['Detail kecil seperti ikon', 'Kesalahan informasi', 'Ganti warna latar'],
    1,
  ],
];
/* ===== evaluasi formatif tiap materi: 3 soal, harus benar semua sebelum materi selesai =====
   soal 1 = CQ[i]. Format [soal, pilihan, kunci, penjelasan]. S.fq[i][j]: 1 = benar di percobaan pertama, 2 = benar setelah mencoba lagi. */
const CQW = [
  'CV menyebut kemampuan, portofolio memperlihatkan bukti karyanya. Keduanya saling melengkapi.',
  'Karya adalah bukti langsung kemampuanmu, makanya bagian ini perlu perhatian paling besar.',
  'Tugas kuliah, organisasi, dan proyek latihan bisa jadi karya, asal peran dan hasilnya jelas.',
  'Karya sendiri masuk lewat menu Unggahan, lalu tinggal diseret ke halaman.',
  'Dua jenis huruf (satu judul, satu isi) bikin halaman rapi. Bedakan lewat ukuran dan ketebalan.',
  'Masalah, peran, dan hasil menjelaskan apa yang kamu kerjakan dan dampaknya.',
  'Hanya lihat menjaga desainmu supaya tidak diubah orang lain.',
  'Informasi yang salah paling merugikan, jadi itu yang dibereskan duluan.',
];
const FQX = [
  [
    ['Menurut Paulson dkk. (1991), karya di portofolio sebaiknya...', ['Dimasukkan semuanya biar kelihatan banyak', 'Dipilih dengan sengaja sesuai tujuan', 'Diurutkan dari yang paling lama'], 1, 'Portofolio adalah kumpulan yang dipilih, bukan gudang semua file.'],
    ['Rani melamar jadi desainer dan cuma menulis "mahir Canva" di CV. Apa yang paling membantu dia?', ['Mengganti tulisannya jadi "sangat mahir Canva dan cepat belajar"', 'Memperbesar huruf di CV', 'Melampirkan portofolio berisi 3 desain dengan keterangan'], 2, 'Perekrut lebih percaya bukti daripada klaim.'],
  ],
  [
    ['Menurut pola baca huruf F (Nielsen, 2006), informasi terpenting sebaiknya ditaruh di...', ['Bagian atas dan kiri', 'Pojok kanan bawah', 'Tengah halaman paling bawah'], 0, 'Baris atas dan sisi kiri paling banyak dilihat saat orang memindai halaman.'],
    ['Berapa skill yang disarankan di bagian Skill?', ['Cukup dua', 'Sebanyak mungkin supaya terlihat serba bisa', '5 sampai 8, dikelompokkan'], 2, 'Terlalu sedikit kurang meyakinkan, terlalu banyak susah dibaca.'],
  ],
  [
    ['Mana yang <b>bukan</b> termasuk tiga saringan karya?', ['Relevan dengan posisi', 'Jumlah like di media sosial', 'Peran dan hasilnya jelas'], 1, 'Saringannya relevan, berkualitas, dan terbukti. Jumlah like tidak menunjukkan kemampuan kerja.'],
    ['Dimas melamar staf administrasi. Karya mana yang paling tepat ia tonjolkan?', ['Laporan kegiatan organisasi yang ia susun rapi', 'Foto liburan ke pantai yang hasilnya paling bagus', 'Sketsa iseng di buku catatan'], 0, 'Laporan yang rapi membuktikan ketelitian dan kemampuan administrasi.'],
  ],
  [
    ['Ukuran desain yang cocok untuk portofolio di Canva adalah...', ['Story Instagram (9:16)', 'Presentasi (16:9)', 'Kartu nama'], 1, 'Presentasi 16:9 lega untuk karya dan enak dibuka di laptop maupun HP.'],
    ['Kamu tidak sengaja menghapus elemen di Canva. Cara tercepat mengembalikannya?', ['Membuat desain baru', 'Menutup Canva lalu membuka lagi', 'Menekan Ctrl+Z'], 2, 'Ctrl+Z (Cmd+Z di Mac) membatalkan langkah terakhir.'],
  ],
  [
    ['Menurut WCAG 2.1, teks biasa sebaiknya punya kontras dengan latarnya minimal...', ['4,5 : 1', '1,5 : 1', 'Bebas, asal warnanya bagus'], 0, 'Kontras 4,5 : 1 membuat teks tetap terbaca, termasuk oleh orang yang penglihatannya kurang.'],
    ['Halaman karyamu penuh teks dan gambar sampai ke tepi. Perbaikan pertama yang paling pas?', ['Mengecilkan semua huruf supaya teks dan gambarnya tetap muat', 'Menambah warna di tiap kotak', 'Memberi jarak tepi dan membuang isi yang tidak penting'], 2, 'Ruang kosong dan jarak tepi bikin karya utamanya langsung kelihatan.'],
  ],
  [
    ['Urutan halaman yang disarankan adalah...', ['Kontak, karya, sampul, skill, pendidikan, profil', 'Karya, kontak, profil, skill, sampul, pendidikan', 'Sampul, profil, pendidikan, skill, karya, kontak'], 2, 'Urutan ini mengenalkan dirimu dulu, lalu membuktikan lewat karya, dan ditutup dengan cara menghubungimu.'],
    ['Menurut prinsip kedekatan ruang (Mayer, 2020), keterangan karya sebaiknya ditaruh...', ['Tepat di dekat karyanya', 'Di halaman terakhir', 'Di file terpisah'], 0, 'Gambar dan penjelasan yang berdekatan lebih cepat dipahami.'],
  ],
  [
    ['Format file yang paling tepat untuk lampiran email lamaran adalah...', ['Screenshot layar', 'PDF', 'Tautan edit Canva'], 1, 'PDF tampil sama di perangkat apa pun.'],
    ['Kamu mau menampilkan daftar hadir peserta seminar yang kamu kelola. Sebaiknya bagaimana?', ['Ditampilkan apa adanya biar kelihatan asli', 'Gambarnya diperbesar supaya datanya terbaca', 'Nama dan nomor telepon pesertanya disamarkan dulu'], 2, 'Nama dan nomor telepon orang lain termasuk data pribadi. Setelah disamarkan, kemampuanmu tetap kelihatan.'],
  ],
  [
    ['Di rubrik 1 sampai 4, target minimal tiap poin adalah...', ['3', '1', 'Harus 4 semua'], 0, 'Nilai 3 berarti sudah baik. Poin di bawah 3 yang diperbaiki duluan.'],
    ['Tiga pertanyaan umpan balik menurut Hattie & Timperley (2007) adalah...', ['Siapa, kapan, di mana', 'Targetku apa, sejauh mana aku sekarang, langkah berikutnya apa', 'Berapa jumlah halamannya, berapa warnanya, dan berapa jenis hurufnya'], 1, 'Tiga pertanyaan ini membantu kamu tahu posisi sekarang dan langkah berikutnya.'],
  ],
];
const fqs = (i) => [[...CQ[i], CQW[i]], ...FQX[i]];
const fqOk = (i) => !!S.md[i] || fqs(i).every((_, j) => S.fq && S.fq[i] && S.fq[i][j]);
const fqSc = (i) => fqs(i).filter((_, j) => S.fq && S.fq[i] && S.fq[i][j] == 1).length;
function fqH(i) {
  const Q = fqs(i),
    d = (S.fq && S.fq[i]) || {},
    ok = fqOk(i);
  return `<div class="fqw" data-i="${i}"><p class="small fqi">Jawab ketiga soal sampai benar. Salah? Baca penjelasannya, lalu coba lagi.</p>${Q.map((q, j) => {
    const done = d[j] || S.md[i];
    return `<div class="cqw" data-j="${j}"><p class="q" style="font-size:15px"><span class="fqn">${j + 1}</span> ${q[0]}</p><div class="opts">${q[1].map((o, k) => `<button class="op ${done && k == q[2] ? 'ok' : ''}" ${done ? 'disabled' : ''} onclick="cq(${i},${j},${k},this)"><span class="l">${'ABC'[k]}</span><span>${o}</span></button>`).join('')}</div><div class="cqf">${done ? `<div class="fb ok">${I('chk')}<span>Benar. ${q[3]}</span></div>` : ''}</div></div>`;
  }).join('')}<div class="fqr" aria-live="polite">${fqR(i)}</div></div>`;
}
function fqR(i) {
  const n = fqs(i).length,
    b = fqs(i).filter((_, j) => S.fq && S.fq[i] && S.fq[i][j]).length;
  if (!fqOk(i)) return `<div class="fb">${I('lock')}<span>${b} dari ${n} soal benar. Materi bisa diselesaikan setelah semua soal benar.</span></div>`;
  if (!S.fq || !S.fq[i]) return `<div class="fb ok">${I('chk')}<span>Evaluasi formatif materi ini sudah tuntas.</span></div>`;
  const sc = fqSc(i);
  return `<div class="fb ok">${I('chk')}<span>Tuntas! Benar di percobaan pertama: ${sc} dari ${n}.${sc < n ? ' Coba baca lagi bagian yang tadi salah biar makin mantap.' : ' Mantap, kamu paham materi ini.'}</span></div>`;
}
function cqH(i) {
  return fqH(i);
}
function cq(i, j, k, b) {
  const q = fqs(i)[j],
    w = b.closest('.cqw'),
    f = w.querySelector('.cqf');
  R.fqa = R.fqa || {};
  const key = i + '_' + j;
  R.fqa[key] = (R.fqa[key] || 0) + 1;
  if (k == q[2]) {
    w.querySelectorAll('.op').forEach((x) => (x.disabled = true));
    b.classList.add('ok');
    S.fq = S.fq || {};
    S.fq[i] = S.fq[i] || {};
    S.fq[i][j] = R.fqa[key] == 1 ? 1 : 2;
    if (fqOk(i)) S.cq[i] = 1;
    save();
    sfx('ok');
    f.innerHTML = `<div class="fb ok">${I('chk')}<span>Benar. ${q[3]}</span></div>`;
  } else {
    b.classList.add('no');
    b.disabled = true;
    sfx('no');
    f.innerHTML = `<div class="fb no">${I('x')}<span>Belum tepat. Baca lagi bagian isi materi atau landasannya, lalu pilih jawaban lain.</span></div>`;
  }
  const r = b.closest('.fqw').querySelector('.fqr');
  if (r) r.innerHTML = fqR(i);
  const n = document.getElementById('sln');
  if (n && fqOk(i)) n.disabled = false;
  if (fqOk(i) && k == q[2]) {
    const nx = [...b.closest('.fqw').querySelectorAll('.cqw')].find((x) => x.querySelector('.op:not([disabled])'));
    if (!nx) toast('Evaluasi formatif tuntas. Materi ini bisa diselesaikan.', 'chk');
  }
}

/* ===== lencana ===== */
const BD = [
  ['mulai', 'Langkah pertama', 'Selesai materi 1', 'flag', () => S.md[0]],
  ['buku', 'Kutu buku', 'Selesai 8 materi', 'book', () => mN() == 8],
  ['teliti', 'Teliti', 'Semua evaluasi formatif benar di percobaan pertama', 'target', () => CQ.every((_, i) => S.fq && S.fq[i] && fqSc(i) == fqs(i).length)],
  ['akt', 'Pemecah soal', 'Selesai 7 aktivitas', 'task', () => aN() == 7],
  ['sim', 'Perancang', 'Simulasi lolos semua cek', 'spark', () => S.simOk],
  ['desainer', 'Desainer', 'Selesai praktik di Canva', 'lap', () => prN() == 4],
  ['juara', 'Juara', 'Nilai post-test 85+', 'star', () => S.ev.best >= 85],
  ['refleksi', 'Kenal diri', 'Mengisi refleksi', 'ref', () => S.rf.done],
];
const bdN = () => BD.filter((b) => S.bd && S.bd[b[0]]).length;
const bdGrid = () =>
  `<div class="bdg2">${BD.map((b) => {
    const on = S.bd && S.bd[b[0]];
    return `<div class="bd ${on ? '' : 'off'}"><span class="md">${I(on ? b[3] : 'lock')}</span><b>${b[1]}</b>${b[2]}</div>`;
  }).join('')}</div>`;
let bdQ = [],
  bdBusy = false;
function badgeChk() {
  if (!S.bd) S.bd = {};
  BD.forEach((b) => {
    if (!S.bd[b[0]] && b[4]()) {
      S.bd[b[0]] = 1;
      bdQ.push(b);
    }
  });
  if (bdQ.length && !bdBusy) bdShow();
}
function bdShow() {
  const b = bdQ.shift();
  if (!b) {
    bdBusy = false;
    return;
  }
  bdBusy = true;
  const el = document.getElementById('bdp');
  el.innerHTML = `<span class="md">${I(b[3])}</span><div><small>Lencana baru</small><b>${b[1]}</b></div>`;
  setTimeout(() => {
    popY();
    el.classList.add('on');
    sfx('up');
  }, 300);
  setTimeout(() => {
    el.classList.remove('on');
    setTimeout(bdShow, 450);
  }, 2900);
}

/* ===== simulasi portofolio ===== */
const SIMC = ['#1e4fb0', '#0f766e', '#7c3aed', '#be123c'],
  simW = () => [...bidD().k.map((x) => [x, 1]), ['Foto liburan', 0]]; // [karya, relevan]
const simD = () => S.sim || (S.sim = { nm: S.name || '', pos: kmTr('pos') || bidD().pos, c: 0, f: 0, l: 0, k: [0, 1] });
function pmSeg() {
  const m = R.pm || 'steps';
  return `<div class="seg2" role="tablist"><button role="tab" aria-selected="${m == 'steps'}" class="${m == 'steps' ? 'on' : ''}" onclick="R.pm='steps';go('praktik',0,'b')">${I('task')} Langkah di Canva</button><button role="tab" aria-selected="${m == 'sim'}" class="${m == 'sim' ? 'on' : ''}" onclick="R.pm='sim';go('praktik',0,'f')">${I('spark')} Coba simulasi</button></div>`;
}
function simH() {
  const d = simD();
  return `${bidL()}<div class="sim"><div class="simc">
<label>Nama<input class="inp" maxlength="28" value="${esc(d.nm)}" oninput="simD().nm=this.value;save();simU()"></label>
<label>Posisi yang dilamar<input class="inp" maxlength="34" value="${esc(d.pos)}" oninput="simD().pos=this.value;save();simU()"></label>
<span class="lb">Warna utama</span><div class="sw">${SIMC.map((c, j) => `<button style="--c:${c}" class="${d.c == j ? 'on' : ''}" aria-label="Warna ${j + 1}" onclick="simD().c=${j};save();only(this,'button');simU()"></button>`).join('')}</div>
<span class="lb">Gaya huruf</span><div class="chips">${['Modern', 'Klasik'].map((x, j) => `<button class="chip ${d.f == j ? 'on' : ''}" onclick="simD().f=${j};save();only(this,'.chip');simU()">${x}</button>`).join('')}</div>
<span class="lb">Tata letak</span><div class="chips">${['Kolom samping', 'Pita atas'].map((x, j) => `<button class="chip ${d.l == j ? 'on' : ''}" onclick="simD().l=${j};save();only(this,'.chip');simU()">${x}</button>`).join('')}</div>
<span class="lb">Karya yang ditampilkan</span><div class="chips">${simW().map((k, j) => `<button class="chip ${d.k.includes(j) ? 'on' : ''}" onclick="simK(${j},this)">${k[0]}</button>`).join('')}</div>
</div><div><div id="simv"></div><ul class="ckl" id="simf"></ul></div></div>`;
}
function simK(j, b) {
  const d = simD(),
    i = d.k.indexOf(j);
  if (i < 0) d.k.push(j);
  else d.k.splice(i, 1);
  d.k.sort();
  b.classList.toggle('on', i < 0);
  save();
  simU();
}
function simU() {
  const v = document.getElementById('simv'),
    f = document.getElementById('simf');
  if (!v) return;
  const d = simD(),
    ff = d.f ? "Georgia,'Times New Roman',serif" : 'Poppins,sans-serif',
    ks = d.k.map((i) => simW()[i]).filter(Boolean);
  v.innerHTML = `<div class="pvw l${d.l}" style="--tc:${SIMC[d.c]};font-family:${ff}"><div class="pvh"><span class="pva">${esc((d.nm || '?').trim()[0] || '?').toUpperCase()}</span><div><b>${esc(d.nm || 'Namamu')}</b><small>${esc(d.pos || 'Posisi yang kamu lamar')}</small></div></div><div class="pvb"><span class="pvt">Karya pilihan</span><div class="pvk">${ks.map((k) => `<div class="${k[1] ? '' : 'bad'}"><i></i><span>${k[0]}</span></div>`).join('') || '<span class="small">Belum ada karya dipilih.</span>'}</div><div class="pvc">email@contoh.com · linkedin.com/in/namamu</div></div></div>`;
  const good = ks.filter((k) => k[1]).length,
    bad = ks.some((k) => !k[1]);
  const C = [
    [!!d.nm.trim(), 'Nama sudah diisi', 'Isi namamu dulu'],
    [!!d.pos.trim(), 'Posisi yang dilamar jelas', 'Tulis posisi yang kamu lamar'],
    [good >= 2, 'Minimal dua karya yang relevan', 'Pilih minimal dua karya yang relevan'],
    [!bad, 'Semua karya nyambung dengan posisi', 'Foto liburan tidak nyambung dengan posisi kerja. Hapus saja.'],
  ];
  f.innerHTML =
    C.map((c) => `<li class="${c[0] ? 'y' : 'n'}"><span>${c[0] ? '✓' : '!'}</span>${c[0] ? c[1] : c[2]}</li>`).join(
      '',
    ) +
    (C.every((c) => c[0])
      ? `<li class="y"><span>★</span><b>Mantap, susunan ini siap kamu buat di Canva.</b></li>`
      : '');
  const ok = C.every((c) => c[0]) ? 1 : 0;
  if (ok && !S.simOk) {
    S.simOk = 1;
    save();
    conf();
  } else if (ok != S.simOk && !ok) {
    S.simOk = S.simOk;
  }
}

/* ===== Efek teks mengetik ===== */
function typeIt(el) {
  const full = el.textContent;
  el.dataset.typed = 1;
  if (RM.matches || !full) return;
  el.setAttribute('aria-label', full);
  el.textContent = '';
  el.classList.add('typing');
  let i = 0;
  const step = () => {
    if (!el.isConnected) return;
    el.textContent = full.slice(0, ++i);
    if (i < full.length) setTimeout(step, 34 + Math.random() * 38);
    else setTimeout(() => el.classList.remove('typing'), 1400);
  };
  setTimeout(step, 250);
}
new MutationObserver(() => document.querySelectorAll('[data-type]:not([data-typed])').forEach(typeIt)).observe(
  document.getElementById('view'),
  { childList: true, subtree: true },
);

/* ===== Efek transisi antarlayar ===== */
const AD = [
  'Pilih satu jawaban yang paling pas soal fungsi portofolio.',
  'Susun lima bagian portofolio dari awal sampai akhir.',
  'Ada lima berkas. Singkirkan dua yang tidak nyambung dengan posisinya.',
  'Bandingkan dua desain, pilih yang lebih enak dibaca.',
  'Pasangkan lima istilah dengan pengertiannya.',
  'Lima pernyataan. Tebak benar atau salah.',
  'Urutkan enam langkah membuat portofolio.',
];
function skyH() {
  const d = new Date(),
    h = d.getHours(),
    t = h < 5 ? 3 : h < 11 ? 0 : h < 15 ? 1 : h < 18 ? 2 : 3,
    L = ['Pagi', 'Siang', 'Sore', 'Malam'][t],
    ic = ['🌤', '☀️', '🌇', '🌙'][t];
  const P = [
    ['#ffd8a8', '#ffe8cc', '#a5d8ff'],
    ['#4dabf7', '#a5d8ff', '#e7f5ff'],
    ['#5f3dc4', '#f783ac', '#ffc078'],
    ['#0b1437', '#1c2a6b', '#3b4f9a'],
  ][t];
  const night = t == 3,
    stars = night
      ? [
          [8, 14],
          [18, 30],
          [30, 10],
          [40, 24],
          [52, 8],
          [60, 34],
          [72, 16],
          [84, 28],
          [92, 8],
          [24, 46],
          [66, 48],
          [46, 42],
        ]
          .map(
            (p, k) =>
              `<circle class="sk-st" cx="${p[0] * 1.6}" cy="${10 + p[1] * 1.3}" r="${k % 3 ? 0.9 : 1.4}" style="animation-delay:${(k * 0.37).toFixed(2)}s"/>`,
          )
          .join('')
      : '';
  const orb = night
    ? `<g class="sk-moon"><circle cx="112" cy="42" r="24" fill="url(#skGlow)"/><mask id="skMk"><rect x="90" y="20" width="44" height="44" fill="#fff"/><circle cx="118" cy="37" r="10" fill="#000"/></mask><circle cx="112" cy="42" r="11" fill="#f8fafc" mask="url(#skMk)"/><circle cx="105" cy="44" r="1.6" fill="#e2e8f0"/><circle cx="107" cy="49" r="1" fill="#e2e8f0"/></g>`
    : `<g class="sk-sun" style="--sy:${t == 2 ? 74 : t == 0 ? 56 : 40}px"><circle cx="112" cy="0" r="30" fill="url(#skGlow)"/><g class="sk-ray">${[...Array(12)].map((_, k) => `<rect x="111" y="-24" width="2" height="7" rx="1" fill="#fff3bf" opacity=".8" transform="rotate(${k * 30} 112 0)"/>`).join('')}</g><circle cx="112" cy="0" r="12" fill="${t == 2 ? '#ff922b' : '#ffd43b'}"/><circle cx="108" cy="-4" r="5" fill="#fff" opacity=".35"/></g>`;
  const cloud = (x, y, sc, o, dl) =>
    `<g class="sk-cl" style="animation-delay:${dl}s;opacity:${o}"><g transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="0" cy="6" rx="16" ry="6" fill="#fff"/><circle cx="-6" cy="2" r="7" fill="#fff"/><circle cx="4" cy="0" r="9" fill="#fff"/></g></g>`;
  const clouds = night
    ? cloud(30, 50, 0.9, 0.12, -8) + cloud(120, 70, 0.7, 0.1, -20)
    : cloud(24, 40, 1, 0.95, -4) + cloud(96, 62, 0.8, 0.8, -16) + cloud(56, 78, 0.6, 0.7, -27);
  const birds =
    t < 2
      ? `<g class="sk-bd"><path class="sk-w" d="M0 0q4-4 8 0q4-4 8 0" fill="none" stroke="#1e3a8a" stroke-width="1.4" stroke-linecap="round"/><path class="sk-w" d="M22 8q3-3 6 0q3-3 6 0" fill="none" stroke="#1e3a8a" stroke-width="1.2" stroke-linecap="round" style="animation-delay:.2s"/></g>`
      : '';
  const shoot = night
    ? `<path class="sk-sh" d="M20 22 l26 10" stroke="url(#skSh)" stroke-width="1.6" stroke-linecap="round"/>`
    : '';
  const bld = [
    [-30, 112, 16],
    [-14, 104, 14],
    [0, 114, 14],
    [13, 100, 11],
    [23, 110, 16],
    [38, 116, 12],
    [49, 102, 14],
    [62, 111, 15],
    [76, 106, 11],
    [86, 115, 15],
    [100, 99, 13],
    [112, 109, 12],
    [123, 104, 15],
    [137, 113, 14],
    [150, 107, 13],
    [162, 115, 16],
    [177, 103, 14],
  ];
  const city = bld
    .map(([x, y, w], k) => {
      let win = '';
      for (let yy = y + 4; yy < 143; yy += 6)
        for (let xx = x + 3; xx < x + w - 3; xx += 5) {
          const r = (xx * 7 + yy * 13 + k) % 5;
          if (night ? r < 2 : r < 1)
            win += `<rect class="${night ? 'sk-wn' : ''}" x="${xx}" y="${yy}" width="2.2" height="3" rx=".5" fill="${night ? '#ffe066' : 'rgba(255,255,255,.55)'}" style="animation-delay:${((xx + yy) % 9) * 0.4}s"/>`;
        }
      return `<rect x="${x}" y="${y}" width="${w - 1}" height="${150 - y}" rx="1.5" fill="${night ? (k % 2 ? '#121a3f' : '#18224d') : t == 2 ? (k % 2 ? '#5b3a8c' : '#6c44a3') : k % 2 ? '#5c7cfa' : '#748ffc'}" opacity="${night ? 1 : 0.92}"/><rect x="${x}" y="${y}" width="${Math.max(2, (w - 1) * 0.32)}" height="${150 - y}" fill="#fff" opacity="${night ? 0.03 : 0.12}"/>${win}`;
    })
    .join('');
  return `<div class="sky t${t}"><svg class="sk" viewBox="0 0 160 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="skBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset=".6" stop-color="${P[1]}"/><stop offset="1" stop-color="${P[2]}"/></linearGradient><radialGradient id="skGlow"><stop offset="0" stop-color="${night ? '#e0e7ff' : '#fff9db'}" stop-opacity=".9"/><stop offset="1" stop-color="${night ? '#e0e7ff' : '#fff9db'}" stop-opacity="0"/></radialGradient><linearGradient id="skSh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
<rect x="-100" y="-100" width="360" height="260" fill="url(#skBg)"/>${stars}${shoot}${orb}${clouds}${birds}
<path d="M-60 122 Q20 104 80 116 T220 110 V150 H-60Z" fill="${night ? '#1e2a5e' : t == 2 ? '#9c36b5' : '#91a7ff'}" opacity=".7"/>${city}<rect x="-60" y="144" width="300" height="6" fill="${night ? '#0b1029' : '#364fc7'}" opacity=".6"/></svg><span class="lbl"><i>${ic}</i>${L}<b class="sk-tm">${String(h).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}</b></span></div>`;
}
function morph(b, cb) {
  if (RM.matches || !b) {
    cb();
    return;
  }
  b.style.width = b.offsetWidth + 'px';
  b.style.height = b.offsetHeight + 'px';
  void b.offsetWidth;
  b.classList.add('mph');
  b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
  const s = Math.max(44, Math.min(52, b.offsetHeight));
  b.style.width = s + 'px';
  b.style.height = s + 'px';
  b.disabled = true;
  sfx('ok');
  setTimeout(cb, 750);
}
/* materi belum boleh diselesaikan sebelum evaluasi formatif tuntas (kecuali Mode pratinjau) */
function fqGate(i) {
  if (S.md[i] || fqOk(i) || (S.prev && ROLE.edit)) return true;
  const left = fqs(i).length - fqs(i).filter((_, j) => S.fq && S.fq[i] && S.fq[i][j]).length;
  toast(`Jawab benar dulu evaluasi formatifnya. Masih ${left} soal lagi.`, 'lock');
  sfx('no');
  return false;
}
function mDone(b, i) {
  if (S.md[i]) return doneM(i);
  if (!fqGate(i)) return;
  morph(b, () => doneM(i));
}
/* cahaya mendekat mengikuti kursor */
let pxF = 0,
  pxE = null,
  pxC = null; // posisi elemen disimpan sebentar supaya tidak diukur ulang tiap frame (ukur setelah tulis gaya = hitung ulang paksa)
let pxGen = 0; // naik setiap ada yang digulir/ukuran layar berubah: posisi tersimpan dianggap basi
const pxDrop = () => ((pxC = null), pxGen++);
addEventListener('scroll', pxDrop, { capture: true, passive: true });
addEventListener('resize', pxDrop, { passive: true });
document.addEventListener(
  'pointermove',
  (e) => {
    if (!HOV.matches || RM.matches || document.documentElement.classList.contains('lite')) return; // perangkat lemah: lewati
    pxE = e;
    if (pxF) return;
    pxF = requestAnimationFrame(() => {
      pxF = 0;
      const ev = pxE;
      // baca semua posisi dulu, baru tulis semua gaya (kalau diselang-seling, browser menghitung ulang tata letak berkali-kali)
      const now = performance.now();
      if (!pxC || now - pxC.t > 400 || !pxC.els.every((el) => el.isConnected)) {
        const els = [...document.querySelectorAll('.at,.stg,.bd,.kc,.op,.flip .ff')];
        pxC = { t: now, els, rs: els.map((el) => el.getBoundingClientRect()) };
      }
      const { els, rs } = pxC;
      els.forEach((el, k) => {
        const r = rs[k];
        if (!r.width) return;
        const dx = Math.max(r.left - ev.clientX, 0, ev.clientX - r.right),
          dy = Math.max(r.top - ev.clientY, 0, ev.clientY - r.bottom),
          po = Math.max(0, 1 - Math.hypot(dx, dy) / 160);
        // elemen yang jauh dari kursor dan memang sudah redup tidak perlu ditulis ulang
        if (po == 0 && el._po === 0) return;
        el._po = po;
        el.classList.add('prox');
        el.style.setProperty('--px', ev.clientX - r.left + 'px');
        el.style.setProperty('--py', ev.clientY - r.top + 'px');
        el.style.setProperty('--po', po.toFixed(2));
      });
    });
  },
  { passive: true },
);
/* judul sinematik */
function cineIt(el) {
  el.dataset.typed = 1;
  const t = el.textContent.trim();
  if (!t) return;
  el.setAttribute('aria-label', t);
  el.classList.add('cine');
  el.innerHTML = t
    .split(/(\s+)/)
    .map((w, k) =>
      /^\s+$/.test(w)
        ? w
        : `<span class="w" aria-hidden="true" style="animation-delay:${0.15 + k * 0.05}s">${esc(w)}</span>`,
    )
    .join('');
}
new MutationObserver(() => document.querySelectorAll('[data-cine]:not([data-typed])').forEach(cineIt)).observe(
  document.getElementById('view'),
  { childList: true, subtree: true },
);
go('welcome', 0, 'f');
fx();
nums();
document.querySelectorAll('[data-cine]:not([data-typed])').forEach(cineIt);
document.querySelectorAll('[data-type]:not([data-typed])').forEach(typeIt);
/* Loading screen pembuka: bar progres mengikuti proses muat yang sebenarnya (font, gambar, halaman siap).
   Kunjungan kedua di sesi yang sama lebih cepat. Paling lama 6 detik, lalu tetap ditutup. */
{
  const sp = document.getElementById('splash');
  let seen = false;
  try {
    seen = sessionStorage.getItem('pdc_intro') == '1';
    sessionStorage.setItem('pdc_intro', '1');
  } catch (e) {}
  let done = false;
  const hide = () => {
    if (done) return;
    done = true;
    sp.classList.add('out');
    setTimeout(() => sp.remove(), 500);
  };
  const lw = sp.querySelector('.lwt');
  if (lw) lw.onclick = hide;
  if (RM.matches) hide();
  else {
    if (seen) sp.classList.add('quick');
    const fill = document.getElementById('ldgf'),
      pct = document.getElementById('ldgp'),
      txt = document.getElementById('ldgt');
    // tugas yang ditunggu: halaman siap (sudah, karena kode ini jalan setelah layar pertama dirender), font, dan semua gambar
    const tugas = [
      Promise.resolve(),
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(),
      document.readyState == 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true })),
    ];
    let selesai = 0;
    tugas.forEach((t) => t.then(() => selesai++, () => selesai++));
    const t0 = performance.now(),
      minDur = seen ? 500 : 1700,
      maxDur = 6000;
    const PESAN = [
      [0, 'Nyiapin materi…'],
      [35, 'Ngerapihin tampilan…'],
      [65, 'Dikit lagi…'],
      [90, 'Hampir kelar…'],
    ];
    let shown = 0;
    const step = (now) => {
      if (done) return;
      // waktu frame bisa sedikit lebih awal dari t0, jadi dijaga tidak negatif
      const el = Math.max(0, now - t0);
      const target = el > maxDur ? 100 : Math.min((selesai / tugas.length) * 100, (el / minDur) * 100);
      if (target > shown) shown = Math.min(target, shown + (target - shown) * 0.18 + 0.4);
      const p = Math.max(0, Math.min(100, Math.round(shown)));
      if (fill) fill.style.width = p + '%';
      if (pct) pct.textContent = p + '%';
      if (txt) txt.textContent = p >= 100 ? 'Udah siap' : (PESAN.filter((m) => p >= m[0]).pop() || PESAN[0])[1];
      if (p >= 100) return setTimeout(hide, seen ? 120 : 320);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(hide, maxDur + 1500);
  }
}

/* ===== Aksesibilitas (keyboard dan pembaca layar) ===== */
// 1) Elemen kecil yang bisa diklik (titik slide, titik halaman buku, daftar penjelasan, judul kecil di header)
//    dibuat bisa dijangkau Tab dan dipencet dengan Enter/Spasi. Slide yang tidak tampil dibuat inert
//    supaya fokus tidak nyasar ke isi yang tersembunyi.
function a11yEnhance(root) {
  root = root || document;
  root.querySelectorAll('#sdots i').forEach((d, k) => {
    d.setAttribute('role', 'button');
    d.tabIndex = 0;
    d.setAttribute('aria-label', 'Slide ' + (k + 1));
    d.setAttribute('aria-current', d.classList.contains('on') ? 'step' : 'false');
  });
  root.querySelectorAll('#bkd i').forEach((d, k) => {
    d.setAttribute('role', 'button');
    d.tabIndex = 0;
    d.setAttribute('aria-label', 'Halaman ' + (k + 1));
    d.setAttribute('aria-current', d.classList.contains('on') ? 'page' : 'false');
  });
  root.querySelectorAll('.bk2n li').forEach((li) => {
    li.setAttribute('role', 'button');
    li.tabIndex = 0;
    li.setAttribute('aria-pressed', li.classList.contains('on') ? 'true' : 'false');
  });
  root.querySelectorAll('.sld').forEach((sd) => {
    sd.inert = !sd.classList.contains('on');
  });
  const cb = document.getElementById('crumb');
  if (cb) {
    const clk = cb.classList.contains('clk');
    if (clk) {
      cb.setAttribute('role', 'button');
      cb.tabIndex = 0;
    } else {
      cb.removeAttribute('role');
      cb.removeAttribute('tabindex');
    }
  }
}
{
  let raf = 0;
  const run = () => {
    raf = 0;
    a11yEnhance();
  };
  new MutationObserver((recs) => {
    if (raf) return;
    // kelas yang berganti di animasi gambaran materi (.vis) tidak mengubah apa pun yang perlu dirapikan aksesibilitasnya
    if (recs.every((m) => m.type == "attributes" && m.target.closest && m.target.closest(".vis"))) return;
    raf = requestAnimationFrame(run);
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  document.getElementById('ov').setAttribute('aria-hidden', 'true');
}
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[role=button]:not(button)')) {
    e.preventDefault();
    e.target.click();
  }
});

// 2) Saat jendela (sheet), tur, atau layar penuh terbuka: bagian di belakangnya dibuat inert,
//    fokus pindah ke dalam jendela, dan kembali ke tombol pemicu setelah ditutup.
let A11Y_OPENER = null;
function a11yLayer() {
  const app = document.getElementById('app'),
    sh = document.getElementById('sh');
  const shOn = sh.classList.contains('on'),
    fs = !!document.getElementById('bkfs'),
    tour = !!TR;
  app.inert = shOn || fs || tour;
  sh.inert = fs || tour;
  const sk = document.querySelector('.skip');
  if (sk) sk.inert = shOn || fs || tour;
}
// fokus Tab berputar di dalam lapisan yang sedang terbuka (jendela, layar penuh, atau tur)
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const layer = document.getElementById('bkfs') || (TR && document.getElementById('tour')) || (document.getElementById('sh').classList.contains('on') && document.getElementById('sh'));
  if (!layer) return;
  const f = [...layer.querySelectorAll('button,a[href],input:not([type=file]),textarea,select,[tabindex="0"]')].filter((x) => !x.disabled && !x.closest('[inert]') && (x.offsetParent || getComputedStyle(x).position === 'fixed'));
  if (!f.length) return;
  const i = f.indexOf(document.activeElement);
  if (e.shiftKey && (i <= 0)) {
    e.preventDefault();
    f[f.length - 1].focus();
  } else if (!e.shiftKey && (i === -1 || i === f.length - 1)) {
    e.preventDefault();
    f[0].focus();
  }
});
{
  const sh1 = sheet;
  sheet = function (k) {
    const sh = document.getElementById('sh');
    if (!sh.classList.contains('on')) A11Y_OPENER = document.activeElement;
    sh1(k);
    a11yLayer();
    setTimeout(() => {
      if (!sh.classList.contains('on') || sh.contains(document.activeElement)) return;
      const f = sh.querySelector('#shb input:not([type=file]),#shb textarea,#shb button,#shb [tabindex="0"]') || sh.querySelector('button');
      if (f) f.focus({ preventScroll: true });
    }, 60);
  };
  const cs1 = closeSh;
  closeSh = function (x) {
    const was = document.getElementById('sh').classList.contains('on');
    cs1(x);
    a11yLayer();
    if (was && A11Y_OPENER && document.contains(A11Y_OPENER) && !INGO) {
      try {
        A11Y_OPENER.focus({ preventScroll: true });
      } catch (e) {}
    }
    if (was) A11Y_OPENER = null;
  };
  const ts1 = tourStart;
  tourStart = function (k, f) {
    ts1(k, f);
    a11yLayer();
    const t = document.querySelector('#tour .tnx');
    if (t) setTimeout(() => t.focus({ preventScroll: true }), 80);
  };
  const te1 = tourEnd;
  tourEnd = function (s) {
    te1(s);
    setTimeout(a11yLayer, 0);
  };
  let fsOpener = null;
  const bf1 = bkFull;
  bkFull = function () {
    fsOpener = document.activeElement;
    bf1();
    const o = document.getElementById('bkfs');
    if (o) {
      o.setAttribute('role', 'dialog');
      o.setAttribute('aria-modal', 'true');
      o.setAttribute('aria-label', 'Contoh portofolio layar penuh');
      const c = o.querySelector('[aria-label="Tutup layar penuh"]');
      if (c) setTimeout(() => c.focus({ preventScroll: true }), 60);
    }
    a11yLayer();
  };
  const bc1 = bkFsClose;
  bkFsClose = function () {
    bc1();
    setTimeout(() => {
      a11yLayer();
      if (fsOpener && document.contains(fsOpener)) fsOpener.focus({ preventScroll: true });
    }, 220);
  };
}

// 3) Pindah layar diumumkan ke pembaca layar, dan fokus keyboard dipindah ke awal konten
//    (hanya saat layar benar-benar berganti, bukan saat layar yang sama diperbarui).
let A11Y_LAST = '';
{
  const live = document.createElement('div');
  live.id = 'srlive';
  live.className = 'sr-only';
  live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);
  const np1 = navPush;
  navPush = function (r, i) {
    np1(r, i);
    const key = r + ':' + i;
    if (key === A11Y_LAST) return;
    const first = !A11Y_LAST;
    A11Y_LAST = key;
    const h = document.querySelector('#view h1,#view h2');
    live.textContent = document.title.split(' · ')[0] + (h ? ': ' + h.textContent : '');
    if (!first && document.activeElement && (document.activeElement === document.body || !document.contains(document.activeElement))) {
      const v = document.getElementById('view');
      v.focus({ preventScroll: true });
    }
  };
}
// tautan "Lewati ke konten" memindahkan fokus tanpa mengubah alamat halaman (supaya tombol kembali tetap normal)
document.querySelector('.skip').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('view').focus();
});


/* ===== Loading antar halaman: kilau skeleton sekilas di kartu layar baru ===== */
/* Konten tetap langsung tampil, efek ini hanya memberi kesan "sedang memuat" tanpa menambah jeda.
   Garis loading di atas layar (#ldb) sudah dihapus atas permintaan pemilik. */
{
  let ldN = 0;
  const ldStart = (r) => {
    if (RM.matches) return;
    // kilau skeleton di kartu layar baru: tunggu sampai layar baru benar-benar terpasang (transisi bisa menunda)
    const id = ++ldN,
      t0 = Date.now();
    const cek = () => {
      if (id != ldN || document.documentElement.classList.contains('lite')) return;
      const s = document.querySelector(`#view .scr[data-r="${r}"]:not(.still)`);
      if (!s) return Date.now() - t0 < 1500 && setTimeout(cek, 50);
      s.classList.add('ldsk');
      setTimeout(() => s.classList.remove('ldsk'), 650);
    };
    cek();
  };
  const go1 = go;
  go = function (r, i = 0, dir) {
    const pindah = cur.r && !(r == cur.r && i == cur.i) && !lock(r, i);
    go1(r, i, dir);
    if (pindah) ldStart(r);
  };
}

/* ===== Ilustrasi 3D halaman awal (Three.js) ===== */
/* Kartu portofolio mini mengambang di pinggir layar, di belakang judul, dan ikut miring mengikuti kursor.
   Three.js dimuat hanya di halaman awal dari vendor/three-folio.min.js (bagian Three.js yang dipakai saja).
   Kalau browser tidak mendukung WebGL, file dibuka langsung (file://), pengguna memilih kurangi animasi,
   atau perangkat lemah (.lite), ilustrasi biasa tetap tampil seperti sebelumnya. */
var W3D = null; // var: dipanggil dari AFT.welcome sebelum baris ini dijalankan
function w3d() {
  const c = document.getElementById('w3d');
  if (!c || W3D || RM.matches || document.documentElement.classList.contains('lite')) return;
  if (!/^https?:$/.test(location.protocol)) return;
  let ok = false;
  try {
    const t = document.createElement('canvas');
    ok = !!(t.getContext('webgl2') || t.getContext('webgl'));
  } catch (e) {}
  if (!ok) return;
  W3D = 'muat';
  // Three.js (±545 KB) dimuat setelah loading screen selesai dan browser sedang santai, supaya pembukaan tetap ringan.
  const muat = () =>
    import('./vendor/three-folio.min.js')
      .then((T) => w3dRun(T, c))
      .catch(() => (W3D = null));
  const tunggu = () => {
    if (!document.contains(c)) return (W3D = null);
    if (document.getElementById('splash')) return setTimeout(tunggu, 200);
    window.requestIdleCallback ? requestIdleCallback(muat, { timeout: 1500 }) : setTimeout(muat, 300);
  };
  tunggu();
}
function w3dRun(T, c) {
  if (!document.contains(c)) return (W3D = null);
  const hp = innerWidth < 761;
  const R = new T.WebGLRenderer({ canvas: c, alpha: true, antialias: true, powerPreference: 'low-power' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  R.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(35, 1, 0.1, 100);
  cam.position.z = 14;
  const grp = new T.Group();
  scene.add(grp);
  const PAL = [
    ['#2d6fd6', '#93c5fd'],
    ['#7c3aed', '#c4b5fd'],
    ['#0891b2', '#a5f3fc'],
    ['#3b82f6', '#dbeafe'],
    ['#1e4fb0', '#bfdbfe'],
    ['#5aa3f0', '#e0e7ff'],
    ['#6d28d9', '#ddd6fe'],
  ];
  const rr = (g, x, y, w, h, r) => {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  };
  // gambar isi kartu: pita judul, foto profil, baris teks, dan tiga karya
  const tex = (k) => {
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 336;
    const g = cv.getContext('2d'),
      [a, b] = PAL[k % PAL.length];
    g.fillStyle = '#ffffff';
    rr(g, 0, 0, 256, 336, 26);
    g.fill();
    const gr = g.createLinearGradient(0, 0, 256, 90);
    gr.addColorStop(0, a);
    gr.addColorStop(1, b);
    g.save();
    rr(g, 0, 0, 256, 336, 26);
    g.clip();
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 92);
    g.restore();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(52, 92, 30, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = b;
    g.beginPath();
    g.arc(52, 92, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#123a8f';
    rr(g, 26, 138, 150, 14, 7);
    g.fill();
    g.fillStyle = '#bcd6f6';
    rr(g, 26, 162, 200, 9, 5);
    g.fill();
    rr(g, 26, 178, 160, 9, 5);
    g.fill();
    for (let j = 0; j < 3; j++) {
      const c2 = PAL[(k + j + 1) % PAL.length];
      const gg = g.createLinearGradient(0, 210, 0, 290);
      gg.addColorStop(0, c2[1]);
      gg.addColorStop(1, c2[0]);
      g.fillStyle = gg;
      rr(g, 26 + j * 70, 206, 62, 84, 12);
      g.fill();
    }
    g.fillStyle = '#e3effd';
    rr(g, 26, 304, 120, 9, 5);
    g.fill();
    const t = new T.CanvasTexture(cv);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  // bentuk kartu bersudut bulat, UV dipetakan ke ukuran kartu
  const W = 2.2,
    H = 2.9,
    sh = new T.Shape(),
    r = 0.22;
  sh.moveTo(-W / 2 + r, -H / 2);
  sh.lineTo(W / 2 - r, -H / 2);
  sh.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + r);
  sh.lineTo(W / 2, H / 2 - r);
  sh.quadraticCurveTo(W / 2, H / 2, W / 2 - r, H / 2);
  sh.lineTo(-W / 2 + r, H / 2);
  sh.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - r);
  sh.lineTo(-W / 2, -H / 2 + r);
  sh.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + r, -H / 2);
  const geo = new T.ShapeGeometry(sh, 6);
  const pos = geo.attributes.position,
    uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + W / 2) / W, (pos.getY(i) + H / 2) / H);
  const shadowMat = new T.MeshBasicMaterial({ color: new T.Color('#1e4fb0'), transparent: true, opacity: 0.1, depthWrite: false });
  // posisi kartu: melingkar di pinggir, menjauhi judul di tengah
  const SPOT = hp
    ? [
        [-1.7, 4.6, -3, 0.5],
        [1.9, 4.2, -5, 0.45],
        [-1.9, -4.5, -4, 0.5],
        [1.7, -4.8, -3, 0.45],
      ]
    : [
        [-7.6, 2.7, -2, 0.82],
        [-8.6, -1.4, -5, 0.7],
        [-7.9, -4.1, -2, 0.55],
        [7.8, 3.0, -3, 0.78],
        [8.8, -0.6, -6, 0.75],
        [8.0, -4.2, -2, 0.55],
        [0.2, 5.2, -9, 0.6],
      ];
  const cards = SPOT.map(([x, y, z, s], k) => {
    const m = new T.Group();
    const face = new T.Mesh(geo, new T.MeshBasicMaterial({ map: tex(k), transparent: true, opacity: hp ? 0.55 : 0.95, side: T.DoubleSide }));
    const shd = new T.Mesh(geo, shadowMat);
    shd.position.set(0.12, -0.16, -0.05);
    m.add(shd, face);
    m.position.set(x, y, z);
    m.scale.setScalar(s);
    m.rotation.set((Math.random() - 0.5) * 0.4, (x > 0 ? -1 : 1) * (0.35 + Math.random() * 0.25), (Math.random() - 0.5) * 0.25);
    m.userData = { x, y, z, ph: Math.random() * Math.PI * 2, sp: 0.5 + Math.random() * 0.5, ry: m.rotation.y, rx: m.rotation.x };
    grp.add(m);
    return m;
  });
  let tx = 0,
    ty = 0;
  const onMove = (e) => {
    tx = e.clientX / innerWidth - 0.5;
    ty = e.clientY / innerHeight - 0.5;
  };
  addEventListener('pointermove', onMove, { passive: true });
  const size = () => {
    const w = c.clientWidth || innerWidth,
      h = c.clientHeight || innerHeight;
    R.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  size();
  addEventListener('resize', size);
  const t0 = performance.now();
  let raf = 0;
  const stop = () => {
    cancelAnimationFrame(raf);
    removeEventListener('pointermove', onMove);
    removeEventListener('resize', size);
    cards.forEach((m) => m.children[1].material.map.dispose() || m.children[1].material.dispose());
    geo.dispose();
    shadowMat.dispose();
    R.dispose();
    W3D = null;
  };
  let lastR = 0,
    tA = 0; // waktu animasi yang benar-benar berjalan (tidak melompat setelah mode hemat)
  const loop = (now) => {
    if (!document.contains(c)) return stop();
    raf = requestAnimationFrame(loop);
    if (document.hidden || document.documentElement.classList.contains('hid')) return;
    if (now - lastR < 30 || (typeof IDLE != 'undefined' && IDLE) || REST) return; // 30 fps sudah mulus; berhenti saat mode hemat
    tA += lastR ? Math.min(now - lastR, 50) : 0;
    lastR = now;
    const t = tA / 1000;
    grp.rotation.y += (tx * 0.22 - grp.rotation.y) * 0.05;
    grp.rotation.x += (ty * 0.14 - grp.rotation.x) * 0.05;
    for (const m of cards) {
      const u = m.userData;
      m.position.y = u.y + Math.sin(t * u.sp + u.ph) * 0.18;
      m.rotation.y = u.ry + Math.sin(t * 0.4 * u.sp + u.ph) * 0.12;
      m.rotation.x = u.rx + Math.cos(t * 0.35 * u.sp + u.ph) * 0.06;
    }
    R.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);
  W3D = 'jalan';
  requestAnimationFrame(() => c.classList.add('on'));
}
/* ===== Mode offline (PWA) ===== */
/* sw.js menyimpan semua file web di browser, jadi setelah sekali dibuka pakai internet,
   web tetap bisa dibuka tanpa jaringan dan bisa di-install seperti aplikasi.
   Hanya dipasang di hosting sendiri (misalnya GitHub Pages), tidak di dalam pratinjau Claude atau saat dibuka langsung dari file. */
if (
  'serviceWorker' in navigator &&
  /^https?:$/.test(location.protocol) &&
  window.top === window &&
  !/claude|anthropic/i.test(location.hostname)
) {
  // Didaftarkan setelah halaman tenang, supaya unduhan file offline (±4 MB) tidak berebut dengan halaman yang sedang dibuka.
  window.addEventListener('load', () => {
    const daftar = () => navigator.serviceWorker.register('sw.js').catch(() => {});
    setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(daftar, { timeout: 4000 }) : daftar()), 3000);
  });
}
// Video YouTube, Canva, dan rujukan luar butuh internet. Saat offline, beri tahu dengan halus.
const NEED_NET = 'Bagian ini butuh internet. Materi lain tetap bisa dibuka.';
document.addEventListener(
  'click',
  (e) => {
    if (navigator.onLine) return;
    const a = e.target.closest && e.target.closest('a[href^="http"], button.vph');
    if (!a) return;
    if (a.tagName === 'A' && new URL(a.href, location.href).origin === location.origin) return;
    e.preventDefault();
    e.stopPropagation();
    toast(NEED_NET, 'info');
  },
  true,
);
window.addEventListener('offline', () => toast('Kamu lagi offline. Materi tetap bisa dibuka.', 'info'));
window.addEventListener('online', () => toast('Internet udah nyambung lagi.', 'chk'));

/* ===== Aktivitas: pengingat materi di bawah soal (mengisi ruang kosong dan bantu yang lupa) ===== */
const AKM = { a1: 0, a2: 1, a3: 2, a4: 4, a5: 3, a6: 0, a7: 5 };
function akHint(r) {
  const pane = document.querySelector('#view .scr[data-r="' + r + '"] .pane');
  if (!pane || pane.querySelector('.ahint')) return;
  const k = AKM[r],
    m = M[k],
    pf = pane.querySelector('.pf');
  const el = document.createElement('div');
  el.className = 'ahint';
  el.innerHTML =
    '<span class="ic">' + I('bulb') + '</span><div><b>Lupa materinya?</b><small>Materi ' + (k + 1) + ', ' + m.t + '. ' + m.s +
    '</small></div><button class="link" onclick="go(\'materi\',' + k + ')">Buka lagi</button>';
  pane.insertBefore(el, pf || null);
}
Object.keys(AKM).forEach((r) => {
  const prev = AFT[r];
  AFT[r] = (i) => {
    if (prev) prev(i);
    akHint(r);
  };
});

/* ===== Studio Portofolio: editor bebas ala Canva, terpisah dari alur belajar ===== */
/* Bisa dibuka kapan saja (tidak dikunci, tidak masuk progres). Halaman A4 lanskap 1123x794 satuan kanvas.
   Data di S.cv = { tp: gaya template, cur: halaman aktif, up: [gambar unggahan {s,w,h}], pg: [{ bg, el: [elemen] }] }.
   Elemen: { id, t: 'tx' | 'sh' | 'img' | 'ln', x, y, w, h, r (putar), o (transparansi), lk (kunci), ... }
     tx : tx (isi), fs, ff (indeks CVF), fw (tebal), it (miring), al (rata), c (warna), lh, ls (jarak huruf), up (kapital), ph (teks contoh)
     sh : sh (bentuk), fill, bd (warna garis tepi), bw (tebal garis tepi), rad
     img: src, fit ('cover' | 'contain'), rad
     ln : c, bw
   Kelas di dalam halaman diawali "cvp" supaya tema gelap tidak mengubahnya (hasil cetak tetap sama).
   Data Studio lama (S.st) dipakai untuk mengisi template pertama kali. Simpan PDF lewat jendela cetak browser. */
const CVW = 1123,
  CVH = 794;
const CVF = [
  ['Poppins', 'Poppins, sans-serif'],
  ['Inter', 'Inter, sans-serif'],
  ['Serif', "Georgia, 'Times New Roman', serif"],
  ['Mono', "'Courier New', monospace"],
  ['Tulisan tangan', "'Segoe Script', 'Bradley Hand', 'Brush Script MT', cursive"],
];
const CVCOL = ['#0f172a', '#334155', '#64748b', '#ffffff', '#1e4fb0', '#2d6fd6', '#0ea5e9', '#0f766e', '#16a34a', '#f59e0b', '#ea580c', '#be123c', '#db2777', '#7c3aed', '#dbeafe', '#fef3c7', '#fce7f3', '#dcfce7', '#ede9fe', '#f1f5f9'];
const CVBG = [
  '#ffffff', '#f8fafc', '#f1f5f9', '#eff6ff', '#fefce8', '#fdf2f8', '#f0fdf4', '#f5f3ff', '#0f172a', '#0f2b66', '#1e4fb0', '#7c3aed',
  'linear-gradient(135deg,#eff6ff,#ede9fe)', 'linear-gradient(135deg,#fdf2f8,#fef3c7)', 'linear-gradient(135deg,#ecfeff,#f0fdf4)', 'linear-gradient(160deg,#1e4fb0,#7c3aed)',
  'linear-gradient(160deg,#0f172a,#1e3a8a)', 'linear-gradient(135deg,#fde68a,#f472b6)',
];
// bentuk: clip-path untuk bentuk selain kotak dan lingkaran
const CVSH = {
  rect: ['Kotak', ''],
  round: ['Kotak bulat', ''],
  ell: ['Lingkaran', ''],
  tri: ['Segitiga', 'polygon(50% 0,100% 100%,0 100%)'],
  star: ['Bintang', 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)'],
  hex: ['Segi enam', 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)'],
  arrow: ['Panah', 'polygon(0 30%,62% 30%,62% 8%,100% 50%,62% 92%,62% 70%,0 70%)'],
  blob: ['Daun', ''],
};
// gaya template: warna dan huruf
const CVTP = [
  { n: 'Minimalis', d: 'Bersih dan lega', bg: '#ffffff', ink: '#0f172a', mute: '#475569', ac: '#2d6fd6', ac2: '#dbeafe', fh: 0, fb: 1 },
  { n: 'Kreatif', d: 'Warna berani, bentuk dinamis', bg: 'linear-gradient(135deg,#f5f3ff,#fdf2f8)', ink: '#1e1b4b', mute: '#4c1d95', ac: '#7c3aed', ac2: '#f59e0b', fh: 0, fb: 1 },
  { n: 'Profesional', d: 'Formal dan rapi', bg: '#ffffff', ink: '#0f2b66', mute: '#475569', ac: '#0f2b66', ac2: '#e2e8f0', fh: 2, fb: 1 },
];
const CVPG = [
  ['sampul', 'Sampul'],
  ['tentang', 'Tentang aku'],
  ['karya', 'Karya'],
  ['kontak', 'Kontak'],
  ['kosong', 'Kosong'],
];
const CVTAB = [
  ['tpl', 'Template', 'grid'],
  ['el', 'Elemen', 'spark'],
  ['tx', 'Teks', 'doc'],
  ['up', 'Unggah', 'upl'],
  ['bg', 'Latar', 'pal'],
  ['ly', 'Lapisan', 'lines'],
  ['ck', 'Cek', 'chk'],
];
// status editor yang tidak perlu disimpan
const CV = { sel: null, edit: null, z: 0, tab: 'tpl', pan: null, hist: [], fut: [], clip: null, bt: 0, btT: 0, drag: null, ro: null };
let cvN = 0;
const cvId = () => 'e' + Date.now().toString(36) + (cvN++).toString(36);
const cvClone = (o) => JSON.parse(JSON.stringify(o));
/* ---------- data awal dari Studio lama ---------- */
function cvData() {
  const d = S.st || {};
  const k = d.kontak || {};
  const li = (a) => (a || []).filter((x) => x && x.t && x.t.trim());
  // yang masih kosong di Studio diisi dari tugas materi (S.km)
  const sk = (d.skill || []).filter((x) => x && String(x).trim()),
    ky = (d.karya || []).filter((x) => x && (x.t || x.p || x.img)),
    kk = [0, 1, 2]
      .map(kmK)
      .filter((o) => o.t.trim())
      .map((o) => ({ t: o.t.trim(), p: [o.p, o.h].map((x) => x.trim()).filter(Boolean).map((x) => kmDot(up1(x))).join(' ') }));
  return {
    nm: (d.nm || kmNl() || '').trim(),
    pos: (d.pos || kmTr('pos') || '').trim(),
    bio: (d.bio || kmBio() || '').trim(),
    foto: d.foto || '',
    edu: li(d.edu),
    exp: li(d.exp),
    skill: (sk.length ? sk : kmSk()).slice(0, 8),
    karya: (ky.length ? ky : kk).slice(0, 6),
    kontak: [['Email', k.em], ['WhatsApp', k.hp], ['LinkedIn', k.li], ['Web', k.web]].filter((r) => r[1] && r[1].trim()),
  };
}
// pembuat elemen
const cvT = (x, y, w, tx, fs, o = {}) => Object.assign({ id: cvId(), t: 'tx', x, y, w, h: Math.round(fs * 1.3), r: 0, o: 1, tx, fs, ff: 1, fw: 400, it: 0, al: 'left', c: '#0f172a', lh: 1.3, ls: 0, up: 0 }, o);
const cvS = (x, y, w, h, fill, o = {}) => Object.assign({ id: cvId(), t: 'sh', x, y, w, h, r: 0, o: 1, sh: 'rect', fill, bd: '#0f172a', bw: 0, rad: 0 }, o);
const cvI = (x, y, w, h, src, o = {}) => Object.assign({ id: cvId(), t: 'img', x, y, w, h, r: 0, o: 1, src: src || '', fit: 'cover', rad: 0 }, o);
const cvL = (x, y, w, c, bw = 4) => ({ id: cvId(), t: 'ln', x, y, w, h: bw, r: 0, o: 1, c, bw });
// perkiraan tinggi teks sebelum digambar (dipakai untuk menyusun template)
function cvEst(e) {
  const cw = e.fs * (e.fw >= 600 ? 0.63 : 0.54) * (e.up ? 1.2 : 1) + (e.ls || 0);
  let n = 0;
  String(e.tx)
    .split('\n')
    .forEach((l) => {
      let ln = 1,
        cur = 0;
      l.split(' ').forEach((w) => {
        const ww = (w.length + 1) * cw;
        if (cur > 0 && cur + ww > e.w + cw) {
          ln++;
          cur = ww;
        } else cur += ww;
      });
      n += ln;
    });
  return Math.ceil(n * e.fs * e.lh);
}
// satu halaman jadi dari template
function cvMake(key, tp) {
  const T = CVTP[tp],
    D = cvData(),
    H = { ff: T.fh, fw: 700, c: T.ink, lh: 1.15 },
    B = { ff: T.fb, c: T.mute, lh: 1.5 };
  const ph = (v, alt) => (v ? {} : { ph: 1 });
  const nm = D.nm || 'Nama Kamu',
    pos = D.pos || 'Posisi yang kamu lamar',
    bio = D.bio || 'Tulis satu atau dua kalimat tentang dirimu: apa yang kamu suka kerjakan dan hasil apa yang bisa kamu bawa.';
  const el = [];
  let bg = T.bg;
  const lab = (x, t, c = T.ac) => cvT(x, 0, 420, t, 18, { ff: T.fb, fw: 600, c, ls: 4, up: 1 });
  const label = (x, y, t, c) => {
    const e = lab(x, t, c);
    e.y = y;
    el.push(e);
  };
  // susun dari atas ke bawah (tinggi teks diperkirakan dari panjang tulisannya), lalu taruh di tengah garis cy
  const stack = (items, cy) => {
    const hs = items.map(([e]) => (e.t == 'tx' ? cvEst(e) : e.h)),
      tot = items.reduce((t, it, j) => t + hs[j] + (j < items.length - 1 ? it[1] : 0), 0);
    let y = cy - tot / 2;
    items.forEach(([e, g], j) => {
      e.y = Math.round(y);
      if (e.t == 'tx') e.h = hs[j];
      y += hs[j] + g;
      el.push(e);
    });
  };
  if (key == 'sampul') {
    if (tp == 0) {
      el.push(cvS(0, 0, 20, CVH, T.ac));
      el.push(cvS(700, 232, 330, 330, T.ac2, { sh: 'ell' }));
      el.push(cvI(720, 252, 290, 290, D.foto, { rad: 999 }));
      stack(
        [
          [lab(110, 'Portofolio'), 14],
          [cvT(110, 0, 540, nm, 64, Object.assign({}, H, ph(D.nm))), 18],
          [cvT(110, 0, 540, pos, 28, Object.assign({ ff: T.fb, fw: 600, c: T.ac }, ph(D.pos))), 24],
          [cvL(110, 0, 90, T.ac, 6), 24],
          [cvT(110, 0, 520, bio, 21, Object.assign({}, B, ph(D.bio))), 0],
        ],
        CVH / 2,
      );
    } else if (tp == 1) {
      el.push(cvS(690, -150, 560, 560, T.ac, { sh: 'ell', o: 0.95 }));
      el.push(cvS(-90, 560, 300, 300, T.ac2, { sh: 'ell', o: 0.9 }));
      el.push(cvS(612, 560, 90, 90, '#f472b6', { sh: 'star', r: 12 }));
      el.push(cvI(730, 190, 300, 400, D.foto, { rad: 40, r: 4 }));
      const pw = Math.round(Math.min(520, Math.max(220, pos.length * 12.5 + 64))),
        pill = cvS(90, 0, pw, 54, T.ink, { sh: 'round', rad: 999 });
      stack(
        [
          [lab(90, 'Portofolio kreatif'), 14],
          [cvT(90, 0, 590, nm, 76, Object.assign({}, H, ph(D.nm))), 26],
          [pill, 30],
          [cvT(90, 0, 520, bio, 21, Object.assign({}, B, ph(D.bio))), 0],
        ],
        CVH / 2,
      );
      el.push(cvT(90, pill.y + 13, pw, pos, 22, Object.assign({ ff: T.fb, fw: 600, c: '#ffffff', al: 'center', lh: 1.25 }, ph(D.pos))));
    } else {
      el.push(cvS(0, 0, 400, CVH, T.ac));
      stack(
        [
          [cvI(90, 0, 220, 220, D.foto, { rad: 999 }), 36],
          [cvT(50, 0, 300, nm, 38, Object.assign({}, H, { c: '#ffffff', al: 'center' }, ph(D.nm))), 20],
          [cvL(160, 0, 80, '#93c5fd', 4), 20],
          [cvT(50, 0, 300, pos, 20, Object.assign({ ff: T.fb, c: '#cbd5e1', al: 'center' }, ph(D.pos))), 0],
        ],
        CVH / 2,
      );
      stack(
        [
          [lab(480, 'Portofolio', '#64748b'), 14],
          [cvT(480, 0, 560, 'Karya dan pengalaman ' + (D.nm ? D.nm.split(' ')[0] : 'saya'), 46, Object.assign({}, H)), 28],
          [cvT(480, 0, 540, bio, 21, Object.assign({}, B, ph(D.bio))), 0],
        ],
        CVH / 2,
      );
    }
  }
  if (key == 'tentang') {
    const lst = (a, emp) => (a.length ? a.map((x) => [x.t, [x.s, x.y].filter((v) => v && v.trim()).join(' · ')].filter(Boolean).join('\n')).join('\n\n') : emp);
    const edu = lst(D.edu, 'Nama kampus\nJurusan · tahun lulus'),
      exp = lst(D.exp, 'Peran atau kegiatan\nTempat · tahun');
    const sk = D.skill.length ? D.skill : ['Canva', 'Layout', 'Tipografi', 'Komunikasi'];
    const x0 = tp == 2 ? 120 : 90;
    if (tp == 2) el.push(cvS(0, 0, 40, CVH, T.ac));
    if (tp == 1) el.push(cvS(930, -170, 330, 330, T.ac2, { sh: 'ell', o: 0.85 }));
    label(x0, 70, 'Tentang aku');
    el.push(cvT(x0, 104, 940, 'Pendidikan, pengalaman, dan skill', 42, H));
    el.push(cvS(x0, 200, 440, 330, tp == 1 ? '#ffffff' : '#f8fafc', { sh: 'round', rad: 22, o: tp == 1 ? 0.85 : 1 }));
    el.push(cvT(x0 + 30, 226, 380, 'Pendidikan', 24, Object.assign({}, H, { c: T.ac })));
    el.push(cvT(x0 + 30, 270, 380, edu, 18, Object.assign({}, B, { c: T.ink }, ph(D.edu.length))));
    el.push(cvS(x0 + 470, 200, 440, 330, tp == 1 ? '#ffffff' : '#f8fafc', { sh: 'round', rad: 22, o: tp == 1 ? 0.85 : 1 }));
    el.push(cvT(x0 + 500, 226, 380, 'Pengalaman', 24, Object.assign({}, H, { c: T.ac })));
    el.push(cvT(x0 + 500, 270, 380, exp, 18, Object.assign({}, B, { c: T.ink }, ph(D.exp.length))));
    el.push(cvT(x0, 570, 300, 'Skill', 24, Object.assign({}, H, { c: T.ac })));
    let sx = x0,
      sy = 620;
    sk.forEach((s) => {
      const w = Math.round(s.length * 10.5 + 48);
      if (sx + w > CVW - 80) {
        sx = x0;
        sy += 62;
      }
      el.push(cvS(sx, sy, w, 46, T.ac2, { sh: 'round', rad: 999 }));
      el.push(cvT(sx, sy + 11, w, s, 18, Object.assign({ ff: T.fb, fw: 600, c: tp == 1 ? '#1e1b4b' : T.ac, al: 'center' }, ph(D.skill.length))));
      sx += w + 14;
    });
  }
  if (key == 'karya') {
    const K = D.karya.length ? D.karya : [{}, {}, {}];
    const n = K.length,
      cols = n <= 3 ? n : 3,
      rows = Math.ceil(n / cols),
      gx = 30,
      top = 200,
      bw = Math.floor((CVW - 180 - gx * (cols - 1)) / cols),
      bh = rows == 1 ? 330 : 190;
    label(90, 70, 'Karya pilihan');
    el.push(cvT(90, 104, 940, 'Hasil kerja terbaikku', 42, H));
    if (tp == 1) el.push(cvS(950, 40, 110, 110, T.ac2, { sh: 'star', r: -10 }));
    K.forEach((k, j) => {
      const x = 90 + (j % cols) * (bw + gx),
        y = top + Math.floor(j / cols) * (bh + 100);
      el.push(cvI(x, y, bw, bh, k.img || '', { rad: tp == 2 ? 6 : 18 }));
      const tt = cvT(x, y + bh + 14, bw, k.t || 'Judul karya', 20, Object.assign({}, H, { lh: 1.25 }, ph(k.t)));
      el.push(tt);
      // judul yang jadi dua baris mendorong keterangannya ke bawah
      el.push(cvT(x, y + bh + 19 + Math.max(25, cvEst(tt)), bw, k.p || 'Peranmu dan hasilnya', 16, Object.assign({}, B, ph(k.p))));
    });
  }
  if (key == 'kontak') {
    if (tp == 0) {
      bg = T.ac;
      label(110, 200, 'Mari terhubung', '#bfdbfe');
      el.push(cvT(110, 240, 800, 'Terima kasih', 84, Object.assign({}, H, { c: '#ffffff' })));
    } else if (tp == 1) {
      el.push(cvS(-160, -160, 520, 520, T.ac, { sh: 'ell' }));
      el.push(cvS(880, 520, 340, 340, T.ac2, { sh: 'ell' }));
      label(420, 200, 'Mari terhubung', T.ac);
      el.push(cvT(420, 240, 640, 'Terima kasih!', 84, H));
    } else {
      el.push(cvS(0, 0, CVW, 260, T.ac));
      label(110, 110, 'Mari terhubung', '#93c5fd');
      el.push(cvT(110, 146, 800, 'Terima kasih', 64, Object.assign({}, H, { c: '#ffffff' })));
    }
    const x0 = tp == 1 ? 420 : 110,
      y0 = tp == 2 ? 330 : 380,
      lc = tp == 0 ? '#bfdbfe' : '#64748b',
      vc = tp == 0 ? '#ffffff' : T.ink;
    const rows = D.kontak.length ? D.kontak : [['Email', 'namakamu@email.com'], ['WhatsApp', '08xx xxxx xxxx'], ['LinkedIn', 'linkedin.com/in/namakamu']];
    rows.forEach((r, j) => {
      el.push(cvT(x0, y0 + j * 80, 200, r[0], 16, { ff: T.fb, fw: 600, c: lc, ls: 2, up: 1 }));
      el.push(cvT(x0, y0 + j * 80 + 24, 600, r[1], 26, Object.assign({ ff: T.fb, fw: 500, c: vc }, ph(D.kontak.length))));
    });
  }
  return { bg, el };
}
/* ---------- foto Studio di IndexedDB ----------
   localStorage cuma ~5 MB dan dipakai bersama progres belajar; foto disimpan terpisah di IndexedDB (jauh lebih besar)
   dan di S cukup ditulis rujukannya "idb:<kunci>". Kalau IndexedDB tidak tersedia (mode privat tertentu), foto tetap
   disimpan langsung di S seperti sebelumnya. IMGC: salinan di memori supaya tampilan tetap bisa dibuat langsung. */
const IMGC = new Map();
let IMGDB = null;
const cvSrc = (s) => (typeof s == 'string' && s.startsWith('idb:') ? IMGC.get(s.slice(4)) || '' : s || '');
const idbReq = (r) => new Promise((ok, no) => ((r.onsuccess = () => ok(r.result)), (r.onerror = () => no(r.error))));
const idbSt = (m) => IMGDB.transaction('i', m).objectStore('i');
function imgPut(url) {
  if (!IMGDB || !/^data:image\//.test(url)) return Promise.resolve(url);
  const k = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  IMGC.set(k, url);
  return idbReq(idbSt('readwrite').put(url, k)).then(
    () => 'idb:' + k,
    () => (IMGC.delete(k), url),
  );
}
// semua tempat foto di data Studio (baru dan lama)
function imgRefs(fn, s = S) {
  const d = s.cv;
  if (d) {
    (d.up || []).forEach((u) => u && fn(u, 's'));
    (d.pg || []).forEach((p) => (p.el || []).forEach((e) => e && e.t == 'img' && fn(e, 'src')));
  }
  if (s.st) {
    if (s.st.foto) fn(s.st, 'foto');
    (s.st.karya || []).forEach((k) => k && k.img && fn(k, 'img'));
  }
}
// pindahkan foto yang masih tersimpan langsung (data:) ke IndexedDB; yang sama cukup disimpan sekali
async function imgMove() {
  if (!IMGDB) return 0;
  const todo = [];
  imgRefs((o, f) => /^data:image\//.test(o[f]) && todo.push([o, f]));
  if (!todo.length) return 0;
  const same = new Map();
  for (const [o, f] of todo) {
    if (!same.has(o[f])) same.set(o[f], await imgPut(o[f]));
    o[f] = same.get(o[f]);
  }
  save();
  return todo.length;
}
const IMGREADY = (async () => {
  try {
    if (!window.indexedDB) return;
    const r = indexedDB.open('pdc_img', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('i');
    IMGDB = await Promise.race([idbReq(r), new Promise((_, no) => setTimeout(() => no('lama'), 4000))]);
    const st = idbSt('readonly'),
      [ks, vs] = await Promise.all([idbReq(st.getAllKeys()), idbReq(st.getAll())]);
    ks.forEach((k, j) => IMGC.set(k, vs[j]));
    // buang foto yang tidak dipakai lagi (setelah foto lama dipindahkan)
    await imgMove();
    const used = new Set();
    imgRefs((o, f) => typeof o[f] == 'string' && o[f].startsWith('idb:') && used.add(o[f].slice(4)));
    const st2 = idbSt('readwrite');
    ks.forEach((k) => !used.has(k) && (st2.delete(k), IMGC.delete(k)));
  } catch (e) {
    IMGDB = null;
  }
})();
const cvTplPages = (tp) => ['sampul', 'tentang', 'karya', 'kontak'].map((k) => cvMake(k, tp));
const cvD = () => {
  if (!S.cv || !S.cv.pg || !S.cv.pg.length) {
    S.cv = { tp: 0, cur: 0, up: [], pg: cvTplPages(0) };
    const f = S.st && S.st.foto;
    if (f) S.cv.up.push({ s: f, w: 1, h: 1 });
    (S.st && S.st.karya ? S.st.karya : []).forEach((k) => k.img && S.cv.up.push({ s: k.img, w: 4, h: 3 }));
  }
  const d = S.cv;
  if (d.cur >= d.pg.length) d.cur = 0;
  return d;
};
const cvPage = () => cvD().pg[cvD().cur];
const cvGet = (id) => (id ? cvPage().el.find((e) => e.id == id) : null);
/* ---------- gambar halaman ---------- */
function cvElH(e) {
  const op = e.o == null ? 1 : e.o;
  let st = `left:${e.x}px;top:${e.y}px;width:${e.w}px;${e.t == 'tx' ? '' : `height:${e.h}px;`}${e.r ? `transform:rotate(${e.r}deg);` : ''}${op < 1 ? `opacity:${op};` : ''}`;
  if (e.t == 'tx') {
    st += `font-family:${CVF[e.ff] ? CVF[e.ff][1] : CVF[1][1]};font-size:${e.fs}px;font-weight:${e.fw};${e.it ? 'font-style:italic;' : ''}text-align:${e.al};color:${e.c};line-height:${e.lh};${e.ls ? `letter-spacing:${e.ls}px;` : ''}${e.up ? 'text-transform:uppercase;' : ''}`;
    return `<div class="cvpe cvptx${e.ph ? ' cvpph' : ''}" data-id="${e.id}" style="${st}">${esc(e.tx)}</div>`;
  }
  if (e.t == 'sh') {
    const cp = CVSH[e.sh] ? CVSH[e.sh][1] : '';
    const rad = e.sh == 'ell' ? '50%' : e.sh == 'round' ? Math.min(e.rad || 24, Math.min(e.w, e.h) / 2) + 'px' : e.sh == 'blob' ? '50% 0 50% 0' : cp ? '0' : (e.rad || 0) + 'px';
    st += `background:${e.fill};border-radius:${rad};${cp ? `clip-path:${cp};` : ''}${e.bw && !cp ? `border:${e.bw}px solid ${e.bd};` : ''}`;
    return `<div class="cvpe cvpsh" data-id="${e.id}" style="${st}"></div>`;
  }
  if (e.t == 'img') {
    st += `border-radius:${Math.min(e.rad || 0, Math.min(e.w, e.h) / 2)}px;`;
    return `<div class="cvpe cvpim${e.src ? '' : ' cvpnone'}" data-id="${e.id}" style="${st}">${e.src ? `<i style="background-image:url('${cvSrc(e.src)}');background-size:${e.fit || 'cover'}"></i>` : `<i></i><b>${I('upl')}<span>Taruh fotomu</span></b>`}</div>`;
  }
  if (e.t == 'ln') {
    st += `height:${e.bw}px;background:${e.c};border-radius:${e.bw}px;`;
    return `<div class="cvpe cvpln" data-id="${e.id}" style="${st}"></div>`;
  }
  return '';
}
const cvPgH = (p, cls = '') => `<div class="cvpg ${cls}" style="background:${p.bg}">${p.el.filter((e) => !e.hid).map(cvElH).join('')}</div>`;
/* ---------- riwayat (urungkan / ulangi) ---------- */
function cvSnap() {
  const d = cvD();
  return JSON.stringify({ pg: d.pg, cur: d.cur });
}
function cvPush() {
  CV.hist.push(cvSnap());
  if (CV.hist.length > 60) CV.hist.shift();
  CV.fut = [];
}
function cvUndo(back = true) {
  const from = back ? CV.hist : CV.fut,
    to = back ? CV.fut : CV.hist;
  if (!from.length) return toast(back ? 'Belum ada yang bisa diurungkan.' : 'Belum ada yang bisa diulangi.', 'info');
  to.push(cvSnap());
  const o = JSON.parse(from.pop()),
    d = cvD();
  d.pg = o.pg;
  d.cur = Math.min(o.cur, d.pg.length - 1);
  CV.edit = null;
  if (!cvGet(CV.sel)) CV.sel = null;
  cvSave();
  cvAll();
}
// perubahan beruntun (geser slider, ketik angka) jadi satu langkah urungkan
function cvBurst() {
  if (!CV.bt) {
    cvPush();
    CV.bt = 1;
  }
  clearTimeout(CV.btT);
  CV.btT = setTimeout(() => {
    CV.bt = 0;
    cvSave();
    cvThumbs();
  }, 700);
}
let cvSvT = 0;
function cvSave() {
  clearTimeout(cvSvT);
  cvSvT = setTimeout(save, 250);
}
/* ---------- tampilan editor ---------- */
SCR.studio = () => {
  const d = cvD();
  if (!CV.tab) CV.tab = 'tpl';
  if (CV.pan == null) CV.pan = matchMedia('(min-width: 900px)').matches ? 1 : 0; // HP: panel tertutup dulu supaya halaman kelihatan
  return `<div class="ced${CV.pan ? ' pan' : ''}" id="ced"><nav class="cedrail" role="tablist" aria-label="Panel Studio">${CVTAB.map((t) => `<button role="tab" data-t="${t[0]}" aria-selected="${CV.tab == t[0]}" class="${CV.tab == t[0] ? 'on' : ''}" onclick="cvTab('${t[0]}')">${I(t[2])}<span>${t[1]}</span></button>`).join('')}</nav>
<aside class="cedpan" id="cedpan" aria-label="Isi panel"><div class="cedph"><b id="cedpt"></b><button class="ib cedpx" onclick="cvTab('')" aria-label="Tutup panel">${I('x')}</button></div><div class="cedpb scroll" id="cedpb"></div></aside>
<section class="cedmain"><div class="cedtb" id="cedtb" role="toolbar" aria-label="Alat"></div>
<div class="cedws" id="cedws"><div class="cedsz" id="cedsz"><div class="cedst" id="cedst"></div></div></div>
<div class="cedft"><div class="cedpgs" id="cedpgs" aria-label="Halaman"></div><div class="cedzm"><button class="ib" onclick="cvZoom(-1)" aria-label="Perkecil">−</button><button class="cedzl" id="cedzl" onclick="cvZoom(0)" aria-label="Pas layar"></button><button class="ib" onclick="cvZoom(1)" aria-label="Perbesar">+</button></div><button class="btn sm cedpdf" onclick="cvPrint()">${I('doc')}<span>Simpan PDF</span></button></div></section></div>`;
};
AFT.studio = () => {
  cvD();
  // foto dari IndexedDB belum termuat (baru buka halaman) atau masih ada foto lama: gambar ulang setelah siap
  IMGREADY.then(imgMove).then((n) => {
    if (cur.r == 'studio' && (n || [...document.querySelectorAll('#ced .cvpim i,#ced .cedup button')].some((x) => !/url\(.+\)/.test(x.style.backgroundImage)))) {
      cvAll();
      if (CV.tab == 'up') cvPan();
    }
  });
  CV.edit = null;
  if (CV.sel && !cvGet(CV.sel)) CV.sel = null;
  cvAll();
  const ws = document.getElementById('cedws');
  if (CV.ro) CV.ro.disconnect();
  if (window.ResizeObserver) {
    CV.ro = new ResizeObserver(() => !CV.z && cvFit());
    CV.ro.observe(ws);
  }
  ws.addEventListener('wheel', cvWheel, { passive: false });
  cvPinch(ws);
  const st = document.getElementById('cedst');
  st.addEventListener('pointerdown', cvDown);
  st.addEventListener('dblclick', cvDbl);
  ws.addEventListener('pointerdown', (e) => {
    if (e.target == ws || e.target.id == 'cedsz') cvSel(null);
  });
};
function cvAll() {
  if (!document.getElementById('ced')) return;
  cvStage();
  cvTb();
  cvPan();
  cvThumbs();
}
function cvStage() {
  const st = document.getElementById('cedst');
  if (!st) return;
  st.innerHTML = cvPgH(cvPage()) + '<div class="cedov" id="cedov"></div>';
  cvMeasure();
  cvFit();
  cvOv();
}
// tinggi teks mengikuti isinya
function cvMeasure() {
  document.querySelectorAll('#cedst .cvptx').forEach((n) => {
    const e = cvGet(n.dataset.id);
    if (e) e.h = Math.max(10, Math.round(n.offsetHeight));
  });
}
function cvFit() {
  const ws = document.getElementById('cedws'),
    st = document.getElementById('cedst'),
    sz = document.getElementById('cedsz');
  if (!ws || !st) return;
  let z = CV.z;
  if (!z) z = Math.max(0.12, Math.min((ws.clientWidth - 28) / CVW, (ws.clientHeight - 28) / CVH));
  CV.zz = z;
  st.style.transform = `scale(${z})`;
  st.style.setProperty('--iz', 1 / z);
  sz.style.width = CVW * z + 'px';
  sz.style.height = CVH * z + 'px';
  const zl = document.getElementById('cedzl');
  if (zl) zl.textContent = Math.round(z * 100) + '%';
}
function cvZoom(k) {
  if (!k) CV.z = 0;
  else CV.z = Math.max(0.15, Math.min(3, Math.round(((CV.zz || 0.5) * (k > 0 ? 1.2 : 1 / 1.2)) * 100) / 100));
  cvFit();
}
// cubit dua jari di ruang kerja (HP/tablet): perbesar/perkecil halaman, titik di antara jari tetap di tempatnya
function cvPinch(ws) {
  let P = null;
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  ws.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length != 2) return;
      const D = CV.drag;
      if (D) {
        // jari kedua turun saat menggeser elemen: batalkan geserannya, lanjut cubit
        const el = cvGet(D.id);
        if (el && D.o) Object.assign(el, D.o);
        D.moved = 0;
        cvUp();
        cvStage();
      }
      const r = ws.getBoundingClientRect(),
        t = e.touches;
      P = { d: dist(t), z: CV.zz || 1, cx: (t[0].clientX + t[1].clientX) / 2 - r.left, cy: (t[0].clientY + t[1].clientY) / 2 - r.top, sl: ws.scrollLeft, st: ws.scrollTop };
      // elemen yang disentuh bisa digambar ulang saat dipilih; gerakan jari tetap dikirim ke elemen lamanya
      // (yang sudah lepas dari halaman), jadi dengarkan juga di situ
      P.tg = [...new Set([...t].map((x) => x.target))].filter((x) => x && x != ws);
      P.tg.forEach((x) => x.addEventListener('touchmove', mv, { passive: false }));
    },
    { passive: true },
  );
  const mv = (e) => {
      if (!P || e.touches.length != 2 || e.__pz) return;
      e.__pz = 1;
      e.preventDefault();
      const z = Math.max(0.15, Math.min(3, P.z * (dist(e.touches) / P.d)));
      CV.z = Math.round(z * 1000) / 1000;
      cvFit();
      const k = CV.zz / P.z;
      ws.scrollLeft = (P.sl + P.cx) * k - P.cx;
      ws.scrollTop = (P.st + P.cy) * k - P.cy;
    };
  ws.addEventListener('touchmove', mv, { passive: false });
  const end = (e) => {
    if (P && e.touches.length < 2) {
      (P.tg || []).forEach((x) => x.removeEventListener('touchmove', mv));
      P = null;
    }
  };
  ws.addEventListener('touchend', end, { passive: true });
  ws.addEventListener('touchcancel', end, { passive: true });
  // Safari iPhone: jangan ikut memperbesar seluruh halaman
  ws.addEventListener('gesturestart', (e) => e.preventDefault());
}
function cvWheel(e) {
  if (!e.ctrlKey && !e.metaKey) return;
  e.preventDefault();
  cvZoom(e.deltaY < 0 ? 1 : -1);
}
// kotak pilihan dengan pegangan ubah ukuran dan putar
function cvOv() {
  const ov = document.getElementById('cedov');
  if (!ov) return;
  const e = cvGet(CV.sel);
  if (!e) {
    ov.innerHTML = '';
    return;
  }
  // pegangan sudut ditaruh terakhir supaya di atas pegangan samping (penting untuk teks satu baris yang pendek)
  const hs = e.lk ? [] : e.t == 'ln' ? ['w', 'e'] : e.t == 'tx' ? ['w', 'e', 'nw', 'ne', 'sw', 'se'] : ['n', 'e', 's', 'w', 'nw', 'ne', 'se', 'sw'];
  ov.innerHTML = `<div class="cedsel${e.lk ? ' lk' : ''}${CV.edit ? ' ed' : ''}" style="left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;transform:rotate(${e.r || 0}deg)">${hs.map((h) => `<i class="cedh ${h}" data-h="${h}"></i>`).join('')}${e.lk ? `<span class="cedlk">${I('lock')}</span>` : `<i class="cedrot" data-h="rot" title="Putar"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg></i>`}</div><div id="cedgd"></div>`;
}
function cvSel(id, keepTab) {
  if (CV.edit && CV.edit != id) cvEditEnd();
  CV.sel = id;
  cvOv();
  cvTb();
  if (CV.tab == 'ly') cvPan();
}
/* ---------- geser, ubah ukuran, putar ---------- */
function cvDown(ev) {
  if (ev.button > 0) return;
  if (CV.drag && CV.drag.pid != ev.pointerId) return; // jari kedua: dipakai untuk cubit, bukan geser elemen lain
  const h = ev.target.closest('[data-h]'),
    n = ev.target.closest('.cvpe');
  let e;
  if (h) e = cvGet(CV.sel);
  else if (n) {
    e = cvGet(n.dataset.id);
    if (CV.edit == n.dataset.id) return; // sedang mengetik: biarkan kursor teks bekerja
    if (e && CV.sel != e.id) cvSel(e.id);
  } else {
    cvSel(null);
    return;
  }
  if (!e || e.lk) return;
  ev.preventDefault();
  const z = CV.zz || 1,
    others = cvPage().el.filter((o) => o !== e && !o.hid),
    xs = [0, CVW / 2, CVW],
    ys = [0, CVH / 2, CVH];
  others.forEach((o) => {
    xs.push(o.x, o.x + o.w / 2, o.x + o.w);
    ys.push(o.y, o.y + o.h / 2, o.y + o.h);
  });
  CV.drag = { m: h ? h.dataset.h : 'move', id: e.id, sx: ev.clientX, sy: ev.clientY, o: cvClone(e), z, xs, ys, snap: cvSnap(), moved: 0, pid: ev.pointerId };
  const st = document.getElementById('cedst');
  try {
    st.setPointerCapture(ev.pointerId);
  } catch (x) {}
  st.addEventListener('pointermove', cvMove);
  st.addEventListener('pointerup', cvUp);
  st.addEventListener('pointercancel', cvUp);
}
function cvMove(ev) {
  const D = CV.drag;
  if (!D) return;
  const e = cvGet(D.id);
  if (!e) return;
  const dx = (ev.clientX - D.sx) / D.z,
    dy = (ev.clientY - D.sy) / D.z;
  if (!D.moved && Math.abs(dx) + Math.abs(dy) < 3 / D.z) return;
  D.moved = 1;
  const o = D.o,
    th = 7 / D.z,
    gd = [];
  if (D.m == 'move') {
    let nx = o.x + dx,
      ny = o.y + dy;
    if (!ev.altKey) {
      const sn = (p, w, cs) => {
        let best = th,
          adj = 0,
          g = null;
        [0, 0.5, 1].forEach((f) =>
          cs.forEach((c) => {
            const dd = Math.abs(c - (p + w * f));
            if (dd < best) {
              best = dd;
              adj = c - (p + w * f);
              g = c;
            }
          }),
        );
        return [adj, g];
      };
      const [ax, gx] = sn(nx, o.w, D.xs),
        [ay, gy] = sn(ny, o.h, D.ys);
      nx += ax;
      ny += ay;
      if (gx != null) gd.push(['v', gx]);
      if (gy != null) gd.push(['h', gy]);
    }
    e.x = Math.round(nx);
    e.y = Math.round(ny);
  } else if (D.m == 'rot') {
    const st = document.getElementById('cedst').getBoundingClientRect(),
      cx = st.left + (o.x + o.w / 2) * D.z,
      cy = st.top + (o.y + o.h / 2) * D.z;
    let a = (Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180) / Math.PI + 90;
    a = ((a % 360) + 360) % 360;
    if (ev.shiftKey) a = Math.round(a / 15) * 15;
    else
      for (const s of [0, 45, 90, 135, 180, 225, 270, 315, 360])
        if (Math.abs(a - s) < 4) {
          a = s;
          break;
        }
    e.r = Math.round(a % 360);
  } else {
    // ubah ukuran di arah elemen (ikut sudut putarnya), sisi seberang tetap di tempat
    const hx = D.m.includes('e') ? 1 : D.m.includes('w') ? -1 : 0,
      hy = D.m.includes('s') ? 1 : D.m.includes('n') ? -1 : 0,
      rad = ((o.r || 0) * Math.PI) / 180,
      cs = Math.cos(rad),
      sn = Math.sin(rad),
      lx = dx * cs + dy * sn,
      ly = -dx * sn + dy * cs;
    let nw = Math.max(12, o.w + hx * lx),
      nh = Math.max(e.t == 'ln' ? o.h : 12, o.h + hy * ly);
    const corner = hx && hy,
      keep = corner && (e.t == 'img' || e.t == 'tx' || ev.shiftKey);
    if (keep) {
      const k = Math.max(nw / o.w, nh / o.h);
      nw = Math.max(12, o.w * k);
      nh = Math.max(12, o.h * k);
    }
    if (e.t == 'tx' && corner) e.fs = Math.max(6, Math.round(o.fs * (nw / o.w) * 10) / 10);
    if (e.t == 'tx' || e.t == 'ln') nh = o.h * (e.t == 'tx' && corner ? nw / o.w : 1);
    const ddx = (hx * (nw - o.w)) / 2,
      ddy = (hy * (nh - o.h)) / 2,
      ccx = o.x + o.w / 2 + ddx * cs - ddy * sn,
      ccy = o.y + o.h / 2 + ddx * sn + ddy * cs;
    e.w = Math.round(nw);
    e.h = Math.round(nh);
    e.x = Math.round(ccx - nw / 2);
    e.y = Math.round(ccy - nh / 2);
  }
  // gambar ulang elemen ini saja selama ditarik
  const n = document.querySelector(`#cedst .cvpe[data-id="${e.id}"]`);
  if (n) {
    const t = document.createElement('div');
    t.innerHTML = cvElH(e);
    n.replaceWith(t.firstChild);
    if (e.t == 'tx') {
      const m = document.querySelector(`#cedst .cvpe[data-id="${e.id}"]`);
      if (m) e.h = m.offsetHeight;
    }
  }
  cvOv();
  const g = document.getElementById('cedgd');
  if (g) g.innerHTML = gd.map((x) => `<i class="cedgl ${x[0]}" style="${x[0] == 'v' ? 'left' : 'top'}:${x[1]}px"></i>`).join('');
  cvTbInfo();
}
function cvUp() {
  const D = CV.drag;
  CV.drag = null;
  const st = document.getElementById('cedst');
  if (st) {
    st.removeEventListener('pointermove', cvMove);
    st.removeEventListener('pointerup', cvUp);
    st.removeEventListener('pointercancel', cvUp);
  }
  const g = document.getElementById('cedgd');
  if (g) g.innerHTML = '';
  if (D && D.moved) {
    CV.hist.push(D.snap);
    if (CV.hist.length > 60) CV.hist.shift();
    CV.fut = [];
    cvSave();
    cvThumbs();
    cvTb();
  }
}
/* ---------- mengetik langsung di halaman ---------- */
function cvDbl(ev) {
  const n = ev.target.closest('.cvpe');
  if (!n) return;
  const e = cvGet(n.dataset.id);
  if (!e || e.lk) return;
  if (e.t == 'tx') cvEdit(e.id);
  if (e.t == 'img') cvPickImg();
}
function cvEdit(id) {
  const e = cvGet(id || CV.sel);
  if (!e || e.t != 'tx' || e.lk) return;
  CV.sel = e.id;
  CV.edit = e.id;
  const n = document.querySelector(`#cedst .cvpe[data-id="${e.id}"]`);
  if (!n) return;
  CV.editSnap = cvSnap();
  n.contentEditable = 'true';
  n.spellcheck = false;
  n.classList.add('cvped');
  n.focus();
  const r = document.createRange();
  r.selectNodeContents(n);
  const s = getSelection();
  s.removeAllRanges();
  s.addRange(r);
  n.oninput = () => {
    e.h = n.offsetHeight;
    cvOv();
  };
  n.onblur = () => setTimeout(() => CV.edit == e.id && cvEditEnd(), 0);
  n.onkeydown = (k) => {
    if (k.key == 'Escape') {
      k.preventDefault();
      k.stopPropagation();
      cvEditEnd();
    }
  };
  n.onpaste = (p) => {
    p.preventDefault();
    const t = (p.clipboardData || window.clipboardData).getData('text');
    document.execCommand('insertText', false, t);
  };
  cvOv();
  cvTb();
}
function cvEditEnd() {
  const id = CV.edit;
  CV.edit = null;
  const e = cvGet(id),
    n = document.querySelector(`#cedst .cvpe[data-id="${id}"]`);
  if (e && n) {
    const t = n.innerText.replace(/\n$/, '');
    if (t != e.tx) {
      CV.hist.push(CV.editSnap);
      CV.fut = [];
      e.tx = t;
      delete e.ph;
      cvSave();
    }
  }
  cvStage();
  cvTb();
  cvThumbs();
}
/* ---------- ubah properti elemen terpilih ---------- */
function cvSet(k, v) {
  const e = cvGet(CV.sel);
  if (!e) return;
  cvBurst();
  if (['fs', 'bw', 'rad', 'o', 'x', 'y', 'w', 'h', 'r', 'lh', 'ls'].includes(k)) v = +v;
  if (k == 'fs') v = Math.max(6, Math.min(400, v || 6));
  if (k == 'o') v = Math.max(0.05, Math.min(1, v / 100));
  e[k] = v;
  if (e.t == 'ln' && k == 'bw') e.h = v;
  const n = document.querySelector(`#cedst .cvpe[data-id="${e.id}"]`);
  if (n) {
    const t = document.createElement('div');
    t.innerHTML = cvElH(e);
    if (CV.edit == e.id) n.setAttribute('style', t.firstChild.getAttribute('style'));
    else n.replaceWith(t.firstChild);
  }
  cvMeasure();
  cvOv();
}
function cvTog(k, a, b) {
  const e = cvGet(CV.sel);
  if (!e) return;
  cvSet(k, e[k] == a ? b : a);
  cvTb();
}
function cvAlign() {
  const e = cvGet(CV.sel);
  if (!e) return;
  cvSet('al', { left: 'center', center: 'right', right: 'left' }[e.al] || 'left');
  cvTb();
}
// rapikan posisi elemen di halaman
function cvPos(k) {
  const e = cvGet(CV.sel);
  if (!e || e.lk) return;
  cvPush();
  if (k == 'l') e.x = 0;
  if (k == 'c') e.x = Math.round((CVW - e.w) / 2);
  if (k == 'r') e.x = CVW - e.w;
  if (k == 't') e.y = 0;
  if (k == 'm') e.y = Math.round((CVH - e.h) / 2);
  if (k == 'b') e.y = CVH - e.h;
  cvCommit();
}
function cvCommit() {
  cvSave();
  cvStage();
  cvTb();
  cvThumbs();
  if (CV.tab == 'ly' || CV.tab == 'ck') cvPan();
}
function cvLayer(k) {
  const p = cvPage(),
    i = p.el.findIndex((e) => e.id == CV.sel);
  if (i < 0) return;
  const j = k == 'top' ? p.el.length - 1 : k == 'bot' ? 0 : i + k;
  if (j < 0 || j >= p.el.length || j == i) return;
  cvPush();
  const [e] = p.el.splice(i, 1);
  p.el.splice(j, 0, e);
  cvCommit();
}
function cvDup() {
  const e = cvGet(CV.sel);
  if (!e) return;
  cvPush();
  const c = Object.assign(cvClone(e), { id: cvId(), x: e.x + 24, y: e.y + 24, lk: 0 });
  const p = cvPage();
  p.el.splice(p.el.indexOf(e) + 1, 0, c);
  CV.sel = c.id;
  cvCommit();
}
function cvDel() {
  const p = cvPage(),
    i = p.el.findIndex((e) => e.id == CV.sel);
  if (i < 0) return;
  if (p.el[i].lk) return toast('Elemen ini dikunci. Buka kuncinya dulu.', 'lock');
  cvPush();
  p.el.splice(i, 1);
  CV.sel = null;
  CV.edit = null;
  cvCommit();
}
function cvLock() {
  const e = cvGet(CV.sel);
  if (!e) return;
  cvPush();
  e.lk = e.lk ? 0 : 1;
  cvCommit();
}
/* ---------- tambah elemen ---------- */
function cvAdd(e, keepPos) {
  const p = cvPage();
  cvPush();
  if (!keepPos) {
    e.x = Math.round((CVW - e.w) / 2);
    e.y = Math.round((CVH - e.h) / 2);
    // jangan menumpuk persis di tempat yang sama
    while (p.el.some((o) => o.x == e.x && o.y == e.y)) {
      e.x += 20;
      e.y += 20;
    }
  }
  p.el.push(e);
  CV.sel = e.id;
  cvCommit();
  if (!matchMedia('(min-width: 900px)').matches) cvTab('');
}
function cvAddSh(k) {
  const sq = ['ell', 'star', 'hex', 'tri'].includes(k);
  cvAdd(cvS(0, 0, sq ? 220 : 280, sq ? 220 : k == 'arrow' ? 140 : 180, CVTP[cvD().tp].ac, { sh: k, rad: k == 'round' ? 28 : 0 }));
}
function cvAddTx(k) {
  const T = CVTP[cvD().tp];
  if (k == 'h') cvAdd(cvT(0, 0, 640, 'Tambahkan judul', 56, { ff: T.fh, fw: 700, c: T.ink, lh: 1.15 }));
  if (k == 's') cvAdd(cvT(0, 0, 560, 'Tambahkan subjudul', 30, { ff: T.fb, fw: 600, c: T.ac }));
  if (k == 'b') cvAdd(cvT(0, 0, 480, 'Tulis isi di sini. Klik dua kali untuk mengubah teks.', 20, { ff: T.fb, c: T.mute, lh: 1.5 }));
  if (k == 'l') cvAdd(cvT(0, 0, 420, '• Poin pertama\n• Poin kedua\n• Poin ketiga', 20, { ff: T.fb, c: T.ink, lh: 1.6 }));
  if (k == 'q') cvAdd(cvT(0, 0, 560, '“Kalimat andalan yang menggambarkan dirimu.”', 30, { ff: 2, it: 1, c: T.ink, al: 'center', lh: 1.35 }));
  if (k == 'k') cvAdd(cvT(0, 0, 360, 'Label kecil', 16, { ff: T.fb, fw: 600, c: T.ac, ls: 4, up: 1 }));
}
/* ---------- gambar ---------- */
// dikecilkan dulu (maks 720px) supaya penyimpanan browser tidak penuh; PNG kecil tetap PNG supaya latar transparan logo tidak hilang
function cvImgFile(f, cb) {
  if (!f || !/^image\//.test(f.type)) return toast('Pilih file gambar ya (JPG atau PNG).');
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const m = 720,
        sc = Math.min(1, m / Math.max(im.width, im.height)),
        c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(im.width * sc));
      c.height = Math.max(1, Math.round(im.height * sc));
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      let url = c.toDataURL('image/jpeg', 0.8);
      if (/png|gif|webp/.test(f.type)) {
        const png = c.toDataURL('image/png');
        if (png.length < 260000) url = png;
      }
      imgPut(url).then((s) => cb({ s, w: c.width, h: c.height }));
    };
    im.onerror = () => toast('Gambarnya nggak bisa dibuka. Coba file lain.');
    im.src = r.result;
  };
  r.readAsDataURL(f);
}
function cvUpload(inp) {
  const fs = [...(inp.files || [])].slice(0, 6);
  inp.value = '';
  if (!fs.length) return;
  const d = cvD();
  let left = fs.length;
  fs.forEach((f) =>
    cvImgFile(f, (u) => {
      d.up.unshift(u);
      if (d.up.length > 12) d.up.length = 12;
      if (--left == 0) {
        cvSave();
        // satu gambar dan sedang memilih bingkai foto: langsung isi bingkainya
        const e = cvGet(CV.sel);
        if (fs.length == 1 && e && e.t == 'img') cvUseImg(0);
        else {
          CV.tab = 'up';
          cvPan();
          toast(fs.length > 1 ? fs.length + ' gambar siap dipakai. Klik untuk menaruhnya.' : 'Gambar siap. Klik untuk menaruhnya di halaman.', 'chk');
        }
      }
    }),
  );
}
function cvPickImg() {
  const i = document.createElement('input');
  i.type = 'file';
  i.accept = 'image/*';
  i.onchange = () => cvUpload(i);
  i.click();
}
// klik gambar unggahan: isi bingkai terpilih, atau taruh sebagai gambar baru
function cvUseImg(j) {
  const u = cvD().up[j];
  if (!u) return;
  const e = cvGet(CV.sel);
  if (e && e.t == 'img' && !e.lk) {
    cvPush();
    e.src = u.s;
    cvCommit();
    return;
  }
  const w = u.w >= u.h ? 360 : Math.round((360 * u.w) / u.h),
    h = Math.round((w * u.h) / u.w);
  cvAdd(cvI(0, 0, w, h, u.s, { rad: 0 }));
}
function cvUpDel(j) {
  const d = cvD();
  d.up.splice(j, 1);
  cvSave();
  cvPan();
}
/* ---------- halaman ---------- */
function cvGoPg(i) {
  const d = cvD();
  if (CV.edit) cvEditEnd();
  d.cur = Math.max(0, Math.min(d.pg.length - 1, i));
  CV.sel = null;
  cvSave();
  cvStage();
  cvTb();
  cvThumbs();
  if (CV.tab == 'ly' || CV.tab == 'bg') cvPan();
}
function cvPgAdd(key) {
  const d = cvD();
  if (d.pg.length >= 12) return toast('Maksimal 12 halaman. Portofolio yang ringkas lebih enak dibaca.', 'info');
  cvPush();
  const p = key && key != 'kosong' ? cvMake(key, d.tp) : { bg: CVTP[d.tp].bg, el: [] };
  d.pg.splice(d.cur + 1, 0, p);
  d.cur++;
  CV.sel = null;
  cvCommit();
  setTimeout(() => {
    const b = document.querySelector('#cedpgs .cedth.on');
    if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, 50);
}
function cvPgDup() {
  const d = cvD();
  if (d.pg.length >= 12) return toast('Maksimal 12 halaman.', 'info');
  cvPush();
  const p = cvClone(cvPage());
  p.el.forEach((e) => (e.id = cvId()));
  d.pg.splice(d.cur + 1, 0, p);
  d.cur++;
  CV.sel = null;
  cvCommit();
}
function cvPgDel() {
  const d = cvD();
  if (d.pg.length <= 1) return toast('Minimal ada satu halaman.', 'info');
  cvPush();
  d.pg.splice(d.cur, 1);
  d.cur = Math.min(d.cur, d.pg.length - 1);
  CV.sel = null;
  cvCommit();
  toast('Halaman dihapus. Tekan Urungkan kalau berubah pikiran.', 'info');
}
function cvPgMove(k) {
  const d = cvD(),
    j = d.cur + k;
  if (j < 0 || j >= d.pg.length) return;
  cvPush();
  const [p] = d.pg.splice(d.cur, 1);
  d.pg.splice(j, 0, p);
  d.cur = j;
  cvCommit();
}
function cvBg(v, all) {
  const d = cvD();
  cvBurst();
  if (all) d.pg.forEach((p) => (p.bg = v));
  else cvPage().bg = v;
  const pg = document.querySelector('#cedst .cvpg');
  if (pg) pg.style.background = v;
  if (all) toast('Latar dipakai di semua halaman.', 'chk');
  cvPan();
}
function cvTpl(j) {
  const d = cvD();
  cvPush();
  d.tp = j;
  d.pg = cvTplPages(j);
  d.cur = 0;
  CV.sel = null;
  cvCommit();
  toast('Template ' + CVTP[j].n + ' dipakai. Tekan Urungkan kalau berubah pikiran.', 'chk');
}
function cvThumbs() {
  const b = document.getElementById('cedpgs');
  if (!b) return;
  const d = cvD();
  b.innerHTML =
    d.pg.map((p, i) => `<button class="cedth${i == d.cur ? ' on' : ''}" onclick="cvGoPg(${i})" aria-label="Halaman ${i + 1}"${i == d.cur ? ' aria-current="true"' : ''}><span class="cedthi">${cvPgH(p)}</span><small>${i + 1}</small></button>`).join('') +
    `<button class="cedadd" onclick="cvPgAdd('kosong')" aria-label="Tambah halaman kosong">+</button>`;
}
/* ---------- bilah alat (berubah sesuai yang dipilih) ---------- */
const cvCol = (k, v, lab) =>
  `<label class="cedcol" title="${lab}" style="--c:${v}"><input type="color" value="${/^#[0-9a-f]{6}$/i.test(v) ? v : '#2d6fd6'}" oninput="cvSet('${k}',this.value);this.parentNode.style.setProperty('--c',this.value)" aria-label="${lab}"></label>`;
function cvTb() {
  const b = document.getElementById('cedtb');
  if (!b) return;
  const e = cvGet(CV.sel),
    d = cvD(),
    sep = '<i class="cedsep"></i>';
  const hist = `<button class="ib" onclick="cvUndo()" aria-label="Urungkan (Ctrl+Z)" title="Urungkan (Ctrl+Z)" ${CV.hist.length ? '' : 'disabled'}><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button><button class="ib" onclick="cvUndo(false)" aria-label="Ulangi (Ctrl+Y)" title="Ulangi (Ctrl+Y)" ${CV.fut.length ? '' : 'disabled'}><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/></svg></button>`;
  let mid = '';
  if (!e) {
    mid = `<span class="cedinfo">Halaman ${d.cur + 1} dari ${d.pg.length}</span>${sep}<button class="btn g sm" onclick="cvTab('bg')">${I('pal')}<span>Latar</span></button><button class="ib" onclick="cvPgMove(-1)" aria-label="Geser halaman ke kiri" title="Geser halaman ke kiri" ${d.cur ? '' : 'disabled'}>${I('bk')}</button><button class="ib" onclick="cvPgMove(1)" aria-label="Geser halaman ke kanan" title="Geser halaman ke kanan" ${d.cur < d.pg.length - 1 ? '' : 'disabled'}>${I('arr')}</button><button class="ib" onclick="cvPgDup()" aria-label="Duplikat halaman" title="Duplikat halaman">${I('copy')}</button><button class="ib" onclick="cvPgDel()" aria-label="Hapus halaman" title="Hapus halaman" ${d.pg.length > 1 ? '' : 'disabled'}>${I('x')}</button>`;
  } else {
    if (e.t == 'tx')
      mid = `<select class="cedff" onchange="cvSet('ff',+this.value);cvTb()" aria-label="Jenis huruf">${CVF.map((f, j) => `<option value="${j}" ${e.ff == j ? 'selected' : ''}>${f[0]}</option>`).join('')}</select><span class="cedfs"><button onclick="cvSet('fs',${Math.round(e.fs) - 2});cvTb()" aria-label="Perkecil huruf">−</button><input type="number" min="6" max="400" value="${Math.round(e.fs)}" onchange="cvSet('fs',this.value)" aria-label="Ukuran huruf"><button onclick="cvSet('fs',${Math.round(e.fs) + 2});cvTb()" aria-label="Perbesar huruf">+</button></span>${cvCol('c', e.c, 'Warna teks')}<button class="ib tg${e.fw >= 600 ? ' on' : ''}" onclick="cvTog('fw',700,400)" aria-label="Tebal" aria-pressed="${e.fw >= 600}" title="Tebal (Ctrl+B)"><b>B</b></button><button class="ib tg${e.it ? ' on' : ''}" onclick="cvTog('it',1,0)" aria-label="Miring" aria-pressed="${!!e.it}" title="Miring (Ctrl+I)"><i style="font-family:Georgia,serif">I</i></button><button class="ib" onclick="cvAlign()" aria-label="Rata teks: ${e.al}" title="Rata teks"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${e.al == 'center' ? 'M4 6h16M7 12h10M5 18h14' : e.al == 'right' ? 'M4 6h16M10 12h10M6 18h14' : 'M4 6h16M4 12h10M4 18h14'}"/></svg></button><button class="ib" onclick="cvEdit()" aria-label="Edit teks (Enter)" title="Edit teks (Enter)"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg></button>`;
    if (e.t == 'sh')
      mid = `${cvCol('fill', e.fill, 'Warna isi')}${CVSH[e.sh] && !CVSH[e.sh][1] ? `<label class="cedrng" title="Garis tepi">Tepi<input type="range" min="0" max="20" value="${e.bw || 0}" oninput="cvSet('bw',this.value)" aria-label="Tebal garis tepi"></label>${cvCol('bd', e.bd || '#0f172a', 'Warna garis tepi')}` : ''}${e.sh == 'rect' || e.sh == 'round' ? `<label class="cedrng" title="Sudut membulat">Sudut<input type="range" min="0" max="200" value="${e.rad || 0}" oninput="cvSet('rad',this.value)" aria-label="Sudut membulat"></label>` : ''}<select class="cedff" onchange="cvSet('sh',this.value);cvTb()" aria-label="Bentuk">${Object.keys(CVSH).map((k) => `<option value="${k}" ${e.sh == k ? 'selected' : ''}>${CVSH[k][0]}</option>`).join('')}</select>`;
    if (e.t == 'img')
      mid = `<button class="btn g sm" onclick="cvPickImg()">${I('upl')}<span>${e.src ? 'Ganti foto' : 'Pilih foto'}</span></button>${e.src ? `<button class="btn g sm" onclick="cvTog('fit','contain','cover')">${e.fit == 'contain' ? 'Isi penuh' : 'Tampil utuh'}</button>` : ''}<label class="cedrng" title="Sudut membulat">Sudut<input type="range" min="0" max="400" value="${e.rad || 0}" oninput="cvSet('rad',this.value)" aria-label="Sudut membulat"></label>`;
    if (e.t == 'ln') mid = `${cvCol('c', e.c, 'Warna garis')}<label class="cedrng" title="Tebal garis">Tebal<input type="range" min="1" max="40" value="${e.bw}" oninput="cvSet('bw',this.value)" aria-label="Tebal garis"></label>`;
    mid += `${sep}${e.lk ? `<button class="ib tg on" onclick="cvLock()" aria-label="Buka kunci" aria-pressed="true" title="Buka kunci">${I('lock')}</button>` : ''}<button class="ib" onclick="cvDup()" aria-label="Duplikat (Ctrl+D)" title="Duplikat (Ctrl+D)">${I('copy')}</button><button class="ib cedrm" onclick="cvDel()" aria-label="Hapus (Delete)" title="Hapus (Delete)"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button><button class="ib" onclick="cvMenu(this)" aria-label="Lainnya: transparansi, kunci, lapisan, posisi" aria-haspopup="true" title="Lainnya"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg></button>`;
  }
  b.innerHTML = hist + '<i class="cedsep"></i>' + mid;
  b.onpointerdown = (ev) => CV.edit && !ev.target.closest('input,select') && ev.preventDefault();
  cvTbInfo();
}
function cvTbInfo() {
  const x = document.getElementById('cedxy'),
    e = cvGet(CV.sel);
  if (x && e) x.textContent = e.r ? `${Math.round(e.w)}×${Math.round(e.h)} · ${e.r}°` : `${Math.round(e.w)}×${Math.round(e.h)}`;
}
// menu lainnya: transparansi, kunci, kapital, lapisan, dan posisi
function cvMenu(btn) {
  const old = document.getElementById('cedpop');
  if (old) {
    old.remove();
    return;
  }
  const m = document.createElement('div');
  m.id = 'cedpop';
  m.className = 'cedpop';
  m.setAttribute('role', 'menu');
  const it = (f, t) => `<button role="menuitem" onclick="${f};document.getElementById('cedpop')&&document.getElementById('cedpop').remove()">${t}</button>`;
  const e = cvGet(CV.sel);
  if (!e) return;
  m.innerHTML = `<label class="cedpo"><span>Transparansi</span><input type="range" min="5" max="100" value="${Math.round((e.o == null ? 1 : e.o) * 100)}" oninput="cvSet('o',this.value)" aria-label="Transparansi"></label>${it('cvLock()', e.lk ? 'Buka kunci' : 'Kunci (tidak bisa digeser)')}${e.t == 'tx' ? it("cvTog('up',1,0)", e.up ? 'Huruf biasa' : 'HURUF KAPITAL') : ''}<p>Lapisan</p>${it("cvLayer('top')", 'Paling depan')}${it('cvLayer(1)', 'Maju satu')}${it('cvLayer(-1)', 'Mundur satu')}${it("cvLayer('bot')", 'Paling belakang')}<p>Rata di halaman</p><div class="cedpg3">${it("cvPos('l')", 'Kiri')}${it("cvPos('c')", 'Tengah')}${it("cvPos('r')", 'Kanan')}${it("cvPos('t')", 'Atas')}${it("cvPos('m')", 'Tengah')}${it("cvPos('b')", 'Bawah')}</div>`;
  document.body.appendChild(m);
  const r = btn.getBoundingClientRect();
  m.style.left = Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.left)) + 'px';
  // di bawah tombol kalau muat, di atasnya kalau tidak, dan selalu di dalam layar (layar pendek: menu bisa digulir)
  let top = r.bottom + m.offsetHeight + 8 > innerHeight ? r.top - m.offsetHeight - 6 : r.bottom + 6;
  top = Math.max(8, Math.min(top, innerHeight - m.offsetHeight - 8));
  m.style.top = top + 'px';
  const f = m.querySelector('button');
  if (f) f.focus();
  setTimeout(() => {
    const off = (ev) => {
      if (!m.contains(ev.target)) {
        m.remove();
        document.removeEventListener('pointerdown', off, true);
      }
    };
    document.addEventListener('pointerdown', off, true);
  }, 0);
}
/* ---------- panel kiri ---------- */
function cvTab(t) {
  const desk = matchMedia('(min-width: 900px)').matches;
  if (!t || (t == CV.tab && CV.pan)) {
    CV.pan = 0;
    if (desk && t) CV.tab = t;
  } else {
    CV.tab = t;
    CV.pan = 1;
  }
  const c = document.getElementById('ced');
  if (c) c.classList.toggle('pan', !!CV.pan);
  document.querySelectorAll('.cedrail button').forEach((b) => {
    const on = b.dataset.t == CV.tab && !!CV.pan;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
  });
  cvPan();
  setTimeout(() => !CV.z && cvFit(), 260);
}
function cvPan() {
  const b = document.getElementById('cedpb'),
    h = document.getElementById('cedpt');
  if (!b) return;
  const d = cvD(),
    T = CVTP[d.tp],
    t = CV.tab;
  const tab = CVTAB.find((x) => x[0] == t);
  if (h) h.textContent = tab ? tab[1] : '';
  let H = '';
  if (t == 'tpl') {
    H = `<p class="cedlb">Gaya template</p><div class="cedtpl">${CVTP.map((x, j) => {
      const p = cvMake('sampul', j);
      return `<button class="${d.tp == j ? 'on' : ''}" onclick="cvTpl(${j})"><span class="cedthi">${cvPgH(p)}</span><b>${x.n}</b><small>${x.d}</small></button>`;
    }).join('')}</div><p class="cedhint">Ganti template mengganti semua halaman. Nama, profil, skill, dan karya diisi dari tugas yang kamu tulis di materi.</p>
<p class="cedlb">Tambah halaman jadi</p><div class="cedpgl">${CVPG.map((p) => `<button onclick="cvPgAdd('${p[0]}')"><span class="cedthi">${p[0] == 'kosong' ? `<div class="cvpg" style="background:${T.bg}"></div>` : cvPgH(cvMake(p[0], d.tp))}</span><small>${p[1]}</small></button>`).join('')}</div>`;
  }
  if (t == 'el')
    H = `<p class="cedlb">Bentuk</p><div class="cedshp">${Object.keys(CVSH).map((k) => `<button onclick="cvAddSh('${k}')" aria-label="${CVSH[k][0]}" title="${CVSH[k][0]}"><i class="cedsh ${k}" style="${CVSH[k][1] ? `clip-path:${CVSH[k][1]}` : ''}"></i></button>`).join('')}</div>
<p class="cedlb">Garis</p><div class="cedshp"><button onclick="cvAdd(cvL(0,0,320,CVTP[cvD().tp].ac,4))" aria-label="Garis tipis"><i class="cedln" style="height:3px"></i></button><button onclick="cvAdd(cvL(0,0,320,CVTP[cvD().tp].ac,12))" aria-label="Garis tebal"><i class="cedln" style="height:9px"></i></button><button onclick="cvAdd(cvL(0,0,120,CVTP[cvD().tp].ac,6))" aria-label="Garis pendek"><i class="cedln" style="height:5px;width:40%"></i></button></div>
<p class="cedlb">Bingkai foto</p><div class="cedshp"><button onclick="cvAdd(cvI(0,0,320,240,''))" aria-label="Bingkai kotak"><i class="cedfr"></i></button><button onclick="cvAdd(cvI(0,0,260,260,'',{rad:999}))" aria-label="Bingkai bulat"><i class="cedfr" style="border-radius:50%;width:56%"></i></button><button onclick="cvAdd(cvI(0,0,320,240,'',{rad:28}))" aria-label="Bingkai sudut bulat"><i class="cedfr" style="border-radius:12px"></i></button><button onclick="cvAdd(cvI(0,0,220,300,'',{rad:16}))" aria-label="Bingkai berdiri"><i class="cedfr" style="width:44%;height:80%;border-radius:8px"></i></button></div>
<p class="cedhint">Klik untuk menaruh di tengah halaman, lalu geser sesukamu. Tahan Shift saat menarik sudut supaya bentuknya tidak gepeng.</p>`;
  if (t == 'tx')
    H = `<button class="cedtxb h" onclick="cvAddTx('h')">Tambahkan judul</button><button class="cedtxb s" onclick="cvAddTx('s')">Tambahkan subjudul</button><button class="cedtxb b" onclick="cvAddTx('b')">Tambahkan teks isi</button>
<p class="cedlb">Gaya cepat</p><div class="cedtxg"><button onclick="cvAddTx('k')"><b style="letter-spacing:3px;font-size:11px">LABEL KECIL</b></button><button onclick="cvAddTx('l')"><span>• Daftar poin</span></button><button onclick="cvAddTx('q')"><i style="font-family:Georgia,serif">“Kutipan”</i></button></div>
<p class="cedhint">Klik dua kali teks di halaman untuk mengetik. Tarik sudutnya untuk memperbesar huruf, tarik sisinya untuk melebarkan kotak.</p>`;
  if (t == 'up')
    H = `<label class="btn cedupb">${I('upl')} Unggah gambar<input type="file" accept="image/*" multiple onchange="cvUpload(this)"></label><p class="cedhint">Foto dan karyamu dikecilkan otomatis supaya muat di penyimpanan browser. Pilih bingkai foto di halaman dulu kalau mau langsung mengisinya.</p>${d.up.length ? `<div class="cedupg">${d.up.map((u, j) => `<div class="cedup"><button onclick="cvUseImg(${j})" aria-label="Pakai gambar ${j + 1}" style="background-image:url('${cvSrc(u.s)}')"></button><button class="cedupx" onclick="cvUpDel(${j})" aria-label="Hapus gambar ${j + 1} dari daftar">${I('x')}</button></div>`).join('')}</div>` : `<div class="cedemp">${I('upl')}<b>Belum ada gambar</b><small>Unggah foto profil dan 3 sampai 6 karya terbaikmu.</small></div>`}`;
  if (t == 'bg') {
    const cur = cvPage().bg;
    H = `<p class="cedlb">Warna latar halaman ${d.cur + 1}</p><div class="cedbgs">${CVBG.map((c, j) => `<button class="${cur == c ? 'on' : ''}" style="background:${c}" onclick="cvBg(CVBG[${j}])" aria-label="Latar ${j + 1}"></button>`).join('')}<label class="cedbgc" title="Warna lain"><input type="color" value="${/^#[0-9a-f]{6}$/i.test(cur) ? cur : '#ffffff'}" oninput="cvBg(this.value)" aria-label="Pilih warna latar lain"></label></div><button class="btn g sm" style="margin-top:12px" onclick="cvBg(cvPage().bg,1)">Pakai latar ini di semua halaman</button>`;
  }
  if (t == 'ly') {
    const L = cvPage().el.slice().reverse();
    const nm = (e) => (e.t == 'tx' ? (e.tx || 'Teks').split('\n')[0].slice(0, 28) : e.t == 'img' ? (e.src ? 'Gambar' : 'Bingkai foto kosong') : e.t == 'ln' ? 'Garis' : CVSH[e.sh] ? CVSH[e.sh][0] : 'Bentuk');
    const ic = (e) => (e.t == 'tx' ? '<b>T</b>' : e.t == 'img' ? I('eye') : e.t == 'ln' ? '<i class="cedlyl"></i>' : `<i class="cedlys" style="background:${e.fill}"></i>`);
    H = L.length
      ? `<p class="cedhint">Paling atas = paling depan. Klik untuk memilih.</p><div class="cedly">${L.map((e) => `<div class="cedlyr${e.id == CV.sel ? ' on' : ''}"><button class="cedlyn" onclick="cvSel('${e.id}')">${ic(e)}<span>${esc(nm(e))}</span></button><button class="ib" onclick="cvSel('${e.id}');cvLayer(1)" aria-label="Maju satu lapisan">${I('arr')}</button><button class="ib" onclick="cvSel('${e.id}');cvLayer(-1)" aria-label="Mundur satu lapisan">${I('bk')}</button><button class="ib${e.lk ? ' on' : ''}" onclick="cvSel('${e.id}');cvLock()" aria-label="${e.lk ? 'Buka kunci' : 'Kunci'}">${I('lock')}</button></div>`).join('')}</div>`
      : `<div class="cedemp">${I('lines')}<b>Halaman masih kosong</b><small>Tambahkan teks, bentuk, atau gambar dari panel lain.</small></div>`;
  }
  if (t == 'ck') {
    const C = cvChecks(),
      ok = C.filter((c) => c[0]).length;
    H = `<div class="cedsc"><b>${ok}/${C.length}</b><span>${ok == C.length ? 'Siap dibagikan!' : 'Hampir siap. Rapikan yang belum dicentang.'}</span></div><div class="cedck">${C.map((c, j) => `<button class="${c[0] ? 'ok' : ''}" onclick="cvCkGo(${j})"><i>${I(c[0] ? 'chk' : 'x')}</i><span>${c[1]}</span></button>`).join('')}</div>
<button class="btn" style="width:100%;margin-top:14px" onclick="cvPrint()">${I('doc')} Simpan PDF</button><button class="btn g" style="width:100%;margin-top:8px" onclick="cvCopy()">${I('copy')} Salin semua teks</button><button class="link" style="margin-top:12px" onclick="cvReset()">Mulai dari awal</button>
<p class="cedhint">PDF dibuat lewat jendela cetak browser: pilih "Simpan sebagai PDF". Satu halaman jadi satu lembar A4 lanskap.</p>`;
  }
  b.innerHTML = H;
}
/* ---------- cek kelengkapan ---------- */
function cvChecks() {
  const d = cvD(),
    all = [];
  d.pg.forEach((p, i) => p.el.forEach((e) => all.push([i, e])));
  const tx = all.filter((x) => x[1].t == 'tx'),
    im = all.filter((x) => x[1].t == 'img');
  const f = (arr) => (arr.length ? arr[0] : null);
  const C = [
    [d.pg[0] && d.pg[0].el.some((e) => e.t == 'tx' && e.fs >= 36 && !e.ph), 'Sampul punya nama besar yang sudah diisi', [0, f(d.pg[0] ? d.pg[0].el.filter((e) => e.t == 'tx' && e.fs >= 36) : [])]],
    [im.some((x) => x[1].src), 'Ada foto profil', f(im.filter((x) => !x[1].src)) || [0]],
    [im.filter((x) => x[1].src && x[0] > 0).length >= 3, 'Ada minimal 3 gambar karya', f(im.filter((x) => !x[1].src && x[0] > 0)) || [Math.min(2, d.pg.length - 1)]],
    [!im.some((x) => !x[1].src), 'Semua bingkai foto sudah terisi', f(im.filter((x) => !x[1].src))],
    [!tx.some((x) => x[1].ph), 'Teks contoh sudah diganti tulisanmu', f(tx.filter((x) => x[1].ph))],
    [tx.some((x) => !x[1].ph && /@|(\+62|\b08)\d|linkedin|behance/i.test(x[1].tx)), 'Ada kontak yang bisa dihubungi', [d.pg.length - 1]],
    [!tx.some((x) => x[1].fs < 14), 'Semua teks cukup besar untuk dibaca (minimal 14)', f(tx.filter((x) => x[1].fs < 14))],
    [!all.some((x) => (x[1].t == 'tx' || x[1].t == 'img') && (x[1].x < -2 || x[1].y < -2 || x[1].x + x[1].w > CVW + 2 || x[1].y + x[1].h > CVH + 2)), 'Teks dan foto tidak keluar halaman', f(all.filter((x) => (x[1].t == 'tx' || x[1].t == 'img') && (x[1].x < -2 || x[1].y < -2 || x[1].x + x[1].w > CVW + 2 || x[1].y + x[1].h > CVH + 2)))],
    [d.pg.length >= 3 && d.pg.length <= 8, 'Jumlah halaman 3 sampai 8', null],
  ];
  return C;
}
function cvCkGo(j) {
  const c = cvChecks()[j];
  if (!c || !c[2]) return;
  const [i, e] = c[2];
  cvGoPg(i);
  if (e) cvSel(e.id);
  if (!matchMedia('(min-width: 900px)').matches) cvTab('');
}
function cvText() {
  return cvD()
    .pg.map((p, i) => p.el.filter((e) => e.t == 'tx' && e.tx.trim()).map((e) => e.tx.trim()).join('\n'))
    .filter(Boolean)
    .join('\n\n');
}
function cvCopy() {
  const t = cvText();
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject())
    .then(() => toast('Semua teks udah disalin. Tinggal tempel di Canva.', 'chk'))
    .catch(() => toast('Browser ini nggak bisa nyalin otomatis. Salin manual aja ya.'));
}
function cvReset() {
  if (!confirm('Hapus semua halaman di Studio dan mulai lagi dari template?')) return;
  cvPush();
  S.cv = null;
  CV.sel = null;
  cvD();
  cvCommit();
}
function cvPrint() {
  if (INAPP) return toast('Simpan PDF nggak jalan di browser bawaan aplikasi ini. Buka link FolioKit di Chrome atau Safari, lalu coba lagi.', 'warn');
  if (CV.edit) cvEditEnd();
  const box = document.createElement('div');
  box.id = 'stprint';
  box.innerHTML = cvD().pg.map((p) => cvPgH(p, 'cvpprt')).join('');
  document.body.appendChild(box);
  document.documentElement.classList.add('stprinting');
  const done = () => {
    document.documentElement.classList.remove('stprinting');
    box.remove();
    removeEventListener('afterprint', done);
  };
  addEventListener('afterprint', done);
  setTimeout(() => {
    window.print();
    setTimeout(done, 1500);
  }, 200);
}
/* ---------- pintasan keyboard ---------- */
document.addEventListener('keydown', (ev) => {
  if (cur.r != 'studio' || !document.getElementById('ced') || document.getElementById('sh').classList.contains('on')) return;
  const a = document.activeElement || {},
    typing = /INPUT|TEXTAREA|SELECT/.test(a.tagName || '') || a.isContentEditable,
    mod = ev.ctrlKey || ev.metaKey,
    k = ev.key.toLowerCase();
  if (CV.edit) {
    if (mod && (k == 'b' || k == 'i')) {
      ev.preventDefault();
      cvTog(k == 'b' ? 'fw' : 'it', k == 'b' ? 700 : 1, k == 'b' ? 400 : 0);
    }
    return;
  }
  if (typing) return;
  if (mod && k == 'z') {
    ev.preventDefault();
    cvUndo(!ev.shiftKey);
    return;
  }
  if (mod && k == 'y') {
    ev.preventDefault();
    cvUndo(false);
    return;
  }
  const e = cvGet(CV.sel);
  if (!e) return;
  if (k == 'delete' || k == 'backspace') {
    ev.preventDefault();
    cvDel();
  } else if (mod && k == 'd') {
    ev.preventDefault();
    cvDup();
  } else if (mod && k == 'c') {
    CV.clip = cvClone(e);
    toast('Elemen disalin. Tekan Ctrl+V untuk menempel.', 'copy');
  } else if (mod && k == 'v' && CV.clip) {
    ev.preventDefault();
    cvAdd(Object.assign(cvClone(CV.clip), { id: cvId(), x: CV.clip.x + 24, y: CV.clip.y + 24, lk: 0 }), true);
  } else if (mod && (k == 'b' || k == 'i') && e.t == 'tx') {
    ev.preventDefault();
    cvTog(k == 'b' ? 'fw' : 'it', k == 'b' ? 700 : 1, k == 'b' ? 400 : 0);
  } else if (k == 'enter' && e.t == 'tx') {
    ev.preventDefault();
    cvEdit();
  } else if (k == 'escape') cvSel(null);
  else if (/^arrow/.test(k) && !e.lk) {
    ev.preventDefault();
    const s = ev.shiftKey ? 10 : 1;
    cvBurst();
    if (k == 'arrowleft') e.x -= s;
    if (k == 'arrowright') e.x += s;
    if (k == 'arrowup') e.y -= s;
    if (k == 'arrowdown') e.y += s;
    const n = document.querySelector(`#cedst .cvpe[data-id="${e.id}"]`);
    if (n) {
      n.style.left = e.x + 'px';
      n.style.top = e.y + 'px';
    }
    cvOv();
  }
});
// keluar dari Studio: selesaikan ketikan yang masih terbuka
addEventListener('pagehide', () => {
  if (CV.edit) cvEditEnd();
  if (S.cv) save();
});

/* ===== Pengaturan course ===== */
/* Disimpan di S.set per pengguna. Ukuran teks lewat zoom, animasi tenang lewat kelas .calm (+ .lite supaya efek berat ikut mati),
   kontras lewat .hc, spasi baca lewat .sp, suara lewat pembungkus sfx(), tema terang/gelap lewat thApply(), musik latar lewat mu*(). */
P.gear =
  '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M2.5 12h3M18.5 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>';
P.pal =
  '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7.2" r="1.2"/><circle cx="14.5" cy="7.2" r="1.2"/>';
P.music = '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>';
P.vol = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>';
P.mute = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>';
P.lines = '<path d="M4 6h16M4 12h16M4 18h10"/>';
P.phone = '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2M3.5 9v6M20.5 9v6"/>';
P.cloud = '<path d="M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6 1.6A3.8 3.8 0 0 1 17.5 18.5z"/><path d="M9.5 14l2 2 3.5-3.5"/>';
P.drop = '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>';
P.wave = '<path d="M2.5 9c2.4 0 2.4-2 4.8-2s2.4 2 4.7 2 2.4-2 4.7-2 2.4 2 4.8 2M2.5 15c2.4 0 2.4-2 4.8-2s2.4 2 4.7 2 2.4-2 4.7-2 2.4 2 4.8 2"/>';
P.piano =
  '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M8 4.5v15M13 4.5v15M18 4.5v15M6.5 4.5v8h3v-8M11.5 4.5v8h3v-8M16.5 4.5v8h3v-8"/>';
const SETD = { fs: 'md', calm: 0, sound: 1, hc: 0, th: 'light', sp: 0, mus: '', mv: 50, sv: 70, duck: 1, vib: 1, nav: 'side' };
const setG = () => Object.assign({}, SETD, S.set || {});
const LITE0 = document.documentElement.classList.contains('lite');
const VIBOK = 'vibrate' in navigator && matchMedia('(pointer: coarse)').matches;

/* ---------- tema terang / gelap ----------
   Bawaan terang (palet biru muda). Tema gelap dibuat otomatis dari warna yang sudah ada: tiap warna di style.css (CSSOM)
   dan atribut style di halaman diubah terang-gelapnya lewat OKLCH. Latar terang jadi biru tua, teks gelap jadi terang,
   warna utama (tombol, aksen) tetap. "Ikuti perangkat" membaca prefers-color-scheme. Ilustrasi SVG tidak diubah. */
const CRX = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|rgba?\(\s*[\d.]+[\s,]+[\d.]+[\s,]+[\d.]+\s*(?:[,/]\s*[\d.]+%?\s*)?\)/gi;
const THSH = ['background', 'border', 'border-color', 'border-top', 'border-right', 'border-bottom', 'border-left', 'outline', 'text-decoration', 'mask'];
const THTX = /^(color|caret-color|-webkit-text-fill-color|text-decoration-color|text-emphasis-color|--ink|--mute|--pd)$/;
// dokumen (halaman Studio, buku contoh portofolio) tetap putih seperti kertas
const THKEEP = /\.(stpg|stin|std[12]|pg[a-z0-9]*|iv[a-z0-9]*|cvp[a-z0-9]*|cmp|e7[a-z]|vm[AB]|pv[whabtkc])\b/;
const THFILE = location.protocol == 'file:'; // stylesheet dari file lokal tidak bisa dibaca CSSOM
const MQD = matchMedia('(prefers-color-scheme: dark)');
let THK = 0, // 0 terang, 1 gelap (yang sedang dipakai)
  THO = null,
  THMO = null;
const THC = {};
function thRgb(s) {
  if (s[0] == '#') {
    let h = s.slice(1);
    if (h.length < 5) h = h.replace(/./g, '$&$&');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length == 8 ? parseInt(h.slice(6, 8), 16) / 255 : null];
  }
  const n = s.match(/[\d.]+%?/g);
  const a = n[3] == null ? null : /%$/.test(n[3]) ? parseFloat(n[3]) / 100 : +n[3];
  return [+n[0], +n[1], +n[2], a];
}
function thLch(r, g, b) {
  const li = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const R = li(r),
    G = li(g),
    B = li(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B),
    m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B),
    s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  let H = (Math.atan2(Bb, A) * 180) / Math.PI;
  return [L, Math.hypot(A, Bb), H < 0 ? H + 360 : H];
}
function thFromLch(L, C, H) {
  const hr = (H * Math.PI) / 180;
  const out = (c) => {
    const a = c * Math.cos(hr),
      bb = c * Math.sin(hr);
    const l2 = (L + 0.3963377774 * a + 0.2158037573 * bb) ** 3,
      m2 = (L - 0.1055613458 * a - 0.0638541728 * bb) ** 3,
      s2 = (L - 0.0894841775 * a - 1.291485548 * bb) ** 3;
    return [
      4.0767416621 * l2 - 3.3077115913 * m2 + 0.2309699292 * s2,
      -1.2684380046 * l2 + 2.6097574011 * m2 - 0.3413193965 * s2,
      -0.0041960863 * l2 - 0.7034186147 * m2 + 1.707614701 * s2,
    ];
  };
  let v = out(C);
  for (let i = 0; i < 40 && v.some((x) => x < -0.0005 || x > 1.0005); i++) v = out((C *= 0.94)); // jaga tetap di gamut layar
  return v.map((c) => {
    c = Math.min(1, Math.max(0, c));
    return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
  });
}
// t = warna teks, b = latar/garis. Hasil null berarti warnanya dibiarkan.
function thDark(r, g, b, kind) {
  let [L, C, H] = thLch(r, g, b);
  if (kind == 'a') kind = L < 0.5 ? 't' : 'b';
  if (C < 0.02) {
    H = 262; // abu-abu netral diberi sedikit rona biru supaya serasi
    C = Math.max(C, 0.05);
  }
  if (kind == 't') {
    if (L >= 0.62) return null;
    return thFromLch(0.97 - L * 0.36, C * 0.75, H);
  }
  if (C > 0.1) return null; // warna cerah (ikon, tombol, aksen) dibiarkan
  // gelapnya sedang (biru-abu), bukan hitam: kartu putih 0.32, latar halaman 0.28, garis dan isian sedikit lebih terang
  // putih jadi lapisan kaca tipis (ikut warna kartu di bawahnya)
  if (L >= 0.995) return [168, 190, 245, 0.13];
  if (L >= 0.97) return [160, 184, 240, 0.08];
  if (L > 0.72) return thFromLch(0.33 + (0.97 - L) * 0.6, Math.max(C * 0.9, 0.045), H);
  if (L > 0.6) return thFromLch(L * 0.8, C * 0.9, H);
  return null;
}
function thCol(s, kind) {
  const k = kind + s;
  if (k in THC) return THC[k];
  const c = thRgb(s.toLowerCase()),
    n = thDark(c[0], c[1], c[2], kind);
  let o = s;
  if (n) {
    const a = n[3] == null ? c[3] : (c[3] == null ? 1 : c[3]) * n[3];
    o = a == null ? '#' + n.slice(0, 3).map((x) => x.toString(16).padStart(2, '0')).join('') : `rgba(${n[0]}, ${n[1]}, ${n[2]}, ${+a.toFixed(3)})`;
  }
  return (THC[k] = o);
}
// fill/stroke: garis gelap diperlakukan seperti teks, garis terang seperti latar
// teks yang memakai warna utama (var(--p) dkk.) diganti versi terangnya
const THVAR = /var\(--(p|p2|pd)\)/;
const thStr = (v, p) => (THTX.test(p) ? v.replace(/var\(--(p|p2|pd)\)/g, 'var(--tx-$1)') : v).replace(CRX, (m) => thCol(m, THTX.test(p) ? 't' : /^(fill|stroke|stop-color)$/.test(p) ? 'a' : 'b'));
// latar cerah (kuning, hijau, dsb.) di aturan yang sama: warna teksnya dibiarkan supaya tetap kontras
function thVivid(st) {
  const v = st.getPropertyValue('background-color') + ' ' + st.getPropertyValue('background-image') + ' ' + st.getPropertyValue('background');
  return (v.match(CRX) || []).some((m) => {
    const c = thRgb(m.toLowerCase());
    if (c[3] != null && c[3] < 0.6) return false;
    const [L, C] = thLch(c[0], c[1], c[2]);
    return C > 0.1 && L > 0.55;
  });
}
function thScan() {
  THO = [];
  const walk = (rs) => {
    for (const r of rs) {
      if (r.media && /print/.test(r.media.mediaText)) continue; // hasil cetak tetap terang
      if (r.cssRules) walk(r.cssRules);
      // aturan khusus tema gelap (html.dark) sudah ditulis untuk gelap, jadi tidak diubah lagi
      if (!r.style || THKEEP.test(r.selectorText || '') || /html\.dark/.test(r.selectorText || '')) continue;
      CRX.lastIndex = 0;
      if (!CRX.test(r.style.cssText) && !THVAR.test(r.style.cssText)) continue; // aturan tanpa warna dilewati cepat
      const keepTx = thVivid(r.style);
      for (let i = 0; i < r.style.length; i++) {
        const p = r.style[i],
          v = r.style.getPropertyValue(p);
        CRX.lastIndex = 0;
        if (p == '--on') continue; // teks di atas tombol biru tetap putih
        if (keepTx && THTX.test(p)) continue;
        if (v && (CRX.test(v) || (THTX.test(p) && THVAR.test(v)))) THO.push([r.style, p, v, r.style.getPropertyPriority(p)]);
      }
      // shorthand yang memakai var() tidak terurai ke longhand, jadi dibaca utuh
      for (const p of THSH) {
        const v = r.style.getPropertyValue(p);
        CRX.lastIndex = 0;
        if (v && v.includes('var(') && CRX.test(v)) THO.push([r.style, p, v, r.style.getPropertyPriority(p)]);
      }
    }
  };
  for (const sh of document.styleSheets) {
    try {
      walk(sh.cssRules);
    } catch (e) {}
  }
}
// atribut style di elemen halaman (bukan di dalam ilustrasi SVG)
function thEl(el, on) {
  if (el.__th === on) return;
  if (el.__th0 == null) el.__th0 = el.getAttribute('style') || '';
  el.setAttribute('style', el.__th0);
  if (on) {
    const st = el.style,
      keepTx = thVivid(st);
    for (let i = 0; i < st.length; i++) {
      const p = st[i],
        v = st.getPropertyValue(p);
      CRX.lastIndex = 0;
      if (keepTx && THTX.test(p)) continue;
      if (v && (CRX.test(v) || (THTX.test(p) && THVAR.test(v)))) st.setProperty(p, thStr(v, p), st.getPropertyPriority(p));
    }
  }
  el.__th = on;
}
function thTree(root, on) {
  if (root.nodeType != 1) return;
  const ok = (e) => !(e instanceof SVGElement) && !e.closest('.stpg,.pg,.ivs,.cvpg,.cedcol,.cedbgs,.cedlys,.tugpv,.cmp,.e7m,.vmA,.vmB,.pvw');
  if (root.hasAttribute('style') && ok(root)) thEl(root, on);
  root.querySelectorAll('[style]').forEach((e) => ok(e) && thEl(e, on));
}
// dibuka dari file: CSSOM diblokir, jadi pakai salinan gelap yang sudah jadi (style-dark.css, dibuat tests/build-dark.js)
function thFileCss(on) {
  let l = document.getElementById('dcss');
  if (on && !l) {
    l = document.createElement('link');
    l.rel = 'stylesheet';
    l.id = 'dcss';
    l.href = 'style-dark.css';
    const m = document.querySelector('link[href$="style.css"]');
    m ? m.after(l) : document.head.appendChild(l);
  }
  if (!on && l) l.remove();
}
const thMode = (k) => (k == 'dark' || (k == 'auto' && MQD.matches) ? 1 : 0);
function thApply(k) {
  const on = thMode(k);
  if (on == THK) return;
  if (THFILE) thFileCss(on);
  else {
    if (!THO) thScan();
    for (const [st, p, v, pr] of THO) st.setProperty(p, on ? thStr(v, p) : v, pr);
  }
  thTree(document.body, on);
  if (on && !THMO) {
    THMO = new MutationObserver((ms) => {
      if (!THK) return;
      for (const m of ms) for (const n of m.addedNodes) thTree(n, 1);
    });
    THMO.observe(document.body, { childList: true, subtree: true });
  }
  const h = document.documentElement;
  h.classList.toggle('dark', !!on);
  h.style.colorScheme = on ? 'dark' : '';
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.content = on ? '#0f1a33' : '#2d6fd6';
  THK = on;
}
MQD.addEventListener && MQD.addEventListener('change', () => setG().th == 'auto' && thApply('auto'));
// cetak (PDF portofolio, rapor) selalu pakai tampilan terang
window.addEventListener('beforeprint', () => THK && thApply('light'));
window.addEventListener('afterprint', () => thApply(setG().th));

/* ---------- musik latar ----------
   Dibuat langsung di browser lewat Web Audio (tanpa file lagu), jadi ringan, bebas hak cipta, dan tetap jalan offline.
   Berhenti sendiri saat tab disembunyikan, dan dipelankan saat video YouTube sedang terbuka. */
const MUSK = {
  lofi: ['Lo-fi santai', 'music', 'Ketukan pelan buat nemenin belajar'],
  piano: ['Piano tenang', 'piano', 'Denting lembut, nggak ganggu fokus'],
  hujan: ['Suara hujan', 'drop', 'Rintik hujan di luar jendela'],
  ombak: ['Ombak pantai', 'wave', 'Deburan ombak yang pelan'],
};
const MU = { k: '', out: null, bus: null, rv: null, src: [], nx: 0, st: 0, iv: 0, dk: 1, nz: {} };
const mtof = (n) => 440 * Math.pow(2, (n - 69) / 12);
function muCtx() {
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state == 'suspended') AC.resume();
  return AC;
}
function muNoise(kind) {
  if (MU.nz[kind]) return MU.nz[kind];
  const sr = AC.sampleRate,
    n = sr * (kind == 'crk' ? 4 : 3),
    b = AC.createBuffer(1, n, sr),
    d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    if (kind == 'white') d[i] = w;
    else if (kind == 'brown') {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    } else d[i] = Math.random() < 0.00035 ? (Math.random() * 2 - 1) * 0.7 : w * 0.012; // derak piringan hitam
  }
  return (MU.nz[kind] = b);
}
function muLoop(kind, chain, vol) {
  const s = AC.createBufferSource(),
    g = AC.createGain();
  s.buffer = muNoise(kind);
  s.loop = true;
  g.gain.value = vol;
  let x = s;
  for (const f of chain) {
    const bq = AC.createBiquadFilter();
    bq.type = f[0];
    bq.frequency.value = f[1];
    if (f[2]) bq.Q.value = f[2];
    x.connect(bq);
    x = bq;
  }
  x.connect(g).connect(MU.out);
  s.start();
  MU.src.push(s);
  return { s, g, last: x };
}
function muLfo(param, hz, amt) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.frequency.value = hz;
  g.gain.value = amt;
  o.connect(g).connect(param);
  o.start();
  MU.src.push(o);
}
function muTone(f, t, d, v, typ, cut, atk, wet) {
  const o = AC.createOscillator(),
    g = AC.createGain(),
    lp = AC.createBiquadFilter();
  o.type = typ || 'sine';
  o.frequency.value = f;
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(cut || 2400, t);
  lp.frequency.exponentialRampToValueAtTime(Math.max(300, (cut || 2400) * 0.35), t + d);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + (atk || 0.01));
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(lp).connect(g);
  g.connect(MU.bus);
  if (wet !== 0) g.connect(MU.rv);
  o.start(t);
  o.stop(t + d + 0.05);
}
function muPad(ns, t, d, v) {
  for (const n of ns)
    for (const dt of [-7, 7]) {
      const o = AC.createOscillator(),
        g = AC.createGain(),
        lp = AC.createBiquadFilter();
      o.type = 'triangle';
      o.frequency.value = mtof(n);
      o.detune.value = dt;
      lp.type = 'lowpass';
      lp.frequency.value = 900;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + 0.9);
      g.gain.setValueAtTime(v, t + d - 0.5);
      g.gain.linearRampToValueAtTime(0, t + d + 0.4);
      o.connect(lp).connect(g);
      g.connect(MU.bus);
      g.connect(MU.rv);
      o.start(t);
      o.stop(t + d + 0.5);
    }
}
function muHit(t, kind) {
  if (kind == 'kick') {
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.frequency.setValueAtTime(115, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.22);
    g.gain.setValueAtTime(0.26, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g).connect(MU.bus);
    o.start(t);
    o.stop(t + 0.35);
    return;
  }
  const s = AC.createBufferSource(),
    f = AC.createBiquadFilter(),
    g = AC.createGain(),
    d = kind == 'hat' ? 0.05 : 0.2;
  s.buffer = muNoise('white');
  f.type = kind == 'hat' ? 'highpass' : 'bandpass';
  f.frequency.value = kind == 'hat' ? 7000 : 1700;
  g.gain.setValueAtTime(kind == 'hat' ? 0.03 : 0.07, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f).connect(g).connect(MU.bus);
  s.start(t, Math.random() * 2, d + 0.05);
}
function muDrop(t) {
  const o = AC.createOscillator(),
    g = AC.createGain(),
    f = 1500 + Math.random() * 2600;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.04);
  g.gain.setValueAtTime(0.012 + Math.random() * 0.02, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  o.connect(g).connect(MU.bus);
  o.start(t);
  o.stop(t + 0.07);
}
const LOFI = [
  [53, 57, 60, 64],
  [52, 55, 59, 62],
  [50, 53, 57, 60],
  [48, 52, 55, 59],
];
const PIANO = [
  [48, 60, 64, 67, 72],
  [45, 57, 60, 64, 69],
  [41, 53, 57, 60, 65],
  [43, 55, 59, 62, 67],
];
const PENT = [72, 74, 76, 79, 81, 84];
function muStep(t) {
  const k = MU.k,
    s = MU.st;
  if (k == 'lofi') {
    const sp = 60 / 72 / 2,
      pos = s % 8,
      ch = LOFI[Math.floor(s / 8) % 4],
      sw = pos % 2 ? sp * 0.14 : 0;
    if (pos == 0) {
      muPad(ch, t, sp * 8, 0.022);
      muTone(mtof(ch[0] - 12), t, 1.5, 0.15, 'sine', 500, 0.02, 0);
    }
    if (pos == 5) muTone(mtof(ch[0] - 12), t + sw, 0.9, 0.11, 'sine', 500, 0.02, 0);
    if (pos == 0 || pos == 4) muHit(t, 'kick');
    if (pos == 2 || pos == 6) muHit(t, 'snr');
    if (pos % 2) muHit(t + sw, 'hat');
    if (Math.random() < (pos % 2 ? 0.18 : 0.34)) {
      const n = Math.random() < 0.6 ? ch[1 + Math.floor(Math.random() * 3)] + 12 : PENT[Math.floor(Math.random() * PENT.length)];
      muTone(mtof(n), t + sw, 1.1, 0.05, 'triangle', 1900, 0.008);
      muTone(mtof(n + 12), t + sw, 0.5, 0.012, 'sine', 3000, 0.008);
    }
    return sp;
  }
  if (k == 'piano') {
    const sp = 60 / 64 / 2,
      pos = s % 8,
      ch = PIANO[Math.floor(s / 8) % 4];
    const pno = (n, tt, v) => {
      muTone(mtof(n), tt, 2.8, v, 'triangle', 2600, 0.006);
      muTone(mtof(n) * 2, tt, 1.2, v * 0.18, 'sine', 4000, 0.006);
    };
    if (pos == 0) pno(ch[0], t, 0.11);
    if (pos % 2 == 0 && Math.random() < 0.9) pno(ch[1 + pos / 2], t, 0.055);
    if (pos % 2 && Math.random() < 0.22) pno(PENT[Math.floor(Math.random() * PENT.length)], t, 0.045);
    return sp;
  }
  if (k == 'hujan') {
    if (Math.random() < 0.7) muDrop(t + Math.random() * 0.1);
    return 0.1;
  }
  return 0.5;
}
function muTick() {
  if (!MU.k || !AC || AC.state != 'running') return;
  const ahead = AC.currentTime + 0.7;
  if (MU.nx < AC.currentTime) MU.nx = AC.currentTime + 0.05;
  while (MU.nx < ahead) {
    MU.nx += muStep(MU.nx);
    MU.st++;
  }
  const want = setG().duck && (document.querySelector('iframe[src*="youtube"]') || (IV && !IV.paused && !S.ivm)) ? 0.08 : 1;
  if (want != MU.dk) {
    MU.dk = want;
    muVol();
  }
}
const MULV = { lofi: 1, piano: 1.5, hujan: 0.45, ombak: 0.5 }; // samakan keras-pelan antarmusik
const muLvl = () => Math.pow(setG().mv / 100, 1.5) * 2 * (MULV[MU.k] || 1) * MU.dk;
function muVol() {
  if (MU.out) MU.out.gain.setTargetAtTime(muLvl(), AC.currentTime, 0.3);
}
function muStop() {
  if (!MU.k) return;
  const out = MU.out,
    src = MU.src;
  MU.k = '';
  MU.src = [];
  MU.out = null;
  clearInterval(MU.iv);
  out.gain.setTargetAtTime(0, AC.currentTime, 0.15);
  setTimeout(() => {
    src.forEach((x) => {
      try {
        x.stop();
      } catch (e) {}
    });
    out.disconnect();
  }, 700);
}
function muStart(k) {
  muCtx();
  MU.k = k;
  MU.st = 0;
  MU.dk = 1;
  MU.out = AC.createGain();
  MU.out.gain.value = 0;
  {
    const lim = AC.createDynamicsCompressor(); // jaga supaya tidak pecah
    lim.threshold.value = -8;
    lim.ratio.value = 12;
    MU.out.connect(lim).connect(AC.destination);
  }
  MU.bus = AC.createGain();
  MU.bus.connect(MU.out);
  MU.rv = AC.createConvolver();
  {
    const sr = AC.sampleRate,
      n = sr * 2.4,
      ir = AC.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    }
    MU.rv.buffer = ir;
  }
  const wet = AC.createGain();
  wet.gain.value = k == 'piano' ? 0.5 : 0.28;
  MU.rv.connect(wet).connect(MU.out);
  if (k == 'lofi') muLoop('crk', [['lowpass', 5000]], 0.5);
  if (k == 'hujan') {
    const a = muLoop('white', [['highpass', 450], ['lowpass', 2600]], 0.32);
    muLoop('brown', [['lowpass', 480]], 0.5);
    muLfo(a.last.frequency, 0.06, 500);
  }
  if (k == 'ombak') {
    const a = muLoop('brown', [['lowpass', 650]], 0.34),
      b = muLoop('white', [['highpass', 1800], ['lowpass', 5200]], 0.05);
    muLfo(a.g.gain, 0.085, 0.3);
    muLfo(b.g.gain, 0.085, 0.045);
  }
  MU.nx = AC.currentTime + 0.15;
  MU.out.gain.setTargetAtTime(muLvl(), AC.currentTime, 0.8);
  MU.iv = setInterval(muTick, 200);
  muTick();
}
function muSync() {
  const k = MUSK[setG().mus] ? setG().mus : '';
  if (k == MU.k) return muVol();
  muStop();
  if (k) muStart(k);
}
// Browser baru mengizinkan suara setelah ada sentuhan/klik pertama.
['pointerdown', 'keydown'].forEach((ev) =>
  document.addEventListener(
    ev,
    () => {
      if (setG().mus && !MU.k) muSync();
    },
    { passive: true },
  ),
);
document.addEventListener('visibilitychange', () => {
  if (!AC || !MU.k) return;
  if (document.hidden) AC.suspend();
  else AC.resume();
});

/* ---------- suara efek dan getar ---------- */
let SFXG = null;
function sfxOut() {
  if (!SFXG) {
    SFXG = AC.createGain();
    SFXG.connect(AC.destination);
  }
  SFXG.gain.value = (setG().sv / 70) * 1.0;
  return SFXG;
}
{
  const sfx0 = sfx;
  sfx = function (t) {
    const s = setG();
    if (VIBOK && s.vib && (t == 'ok' || t == 'no'))
      try {
        navigator.vibrate(t == 'ok' ? 14 : [24, 40, 24]);
      } catch (e) {}
    if (!s.sound || !s.sv) return;
    return sfx0(t);
  };
}

/* ---------- terapkan ---------- */
function setApply() {
  const s = setG(),
    h = document.documentElement;
  h.dataset.fs = s.fs;
  h.classList.toggle('calm', !!s.calm);
  h.classList.toggle('lite', LITE0 || !!s.calm);
  h.classList.toggle('hc', !!s.hc);
  h.classList.toggle('sp', !!s.sp);
  h.classList.toggle('nofx', s.fx === 0);
  h.classList.toggle('navr', s.nav == 'radial');
  thApply(s.th);
  h.classList.toggle('dark', !!THK); // rapikan kelas yang dipasang lebih awal dari <head>
  try {
    localStorage.setItem('pdc_th', s.th); // dibaca skrip kecil di <head> saat halaman berikutnya dibuka
  } catch (e) {}
  if (MU.k || (s.mus && AC && AC.state == 'running')) muSync();
}
let SETTAB = 'tam';
function setRe(top) {
  const b = document.getElementById('shb'),
    sh = document.getElementById('sh');
  if (!b || !sh.classList.contains('on') || document.getElementById('sht').textContent != 'Pengaturan') return sheet('set');
  const y = b.scrollTop;
  b.innerHTML = setSheet();
  b.scrollTop = top ? 0 : y;
}
function setOpt(k, v) {
  S.set = Object.assign(setG(), { [k]: v });
  save();
  setApply();
  if (k == 'sound' && v) sfx('ok');
  if (k == 'mus') muSync();
  setRe();
}
function setVol(k, v, done) {
  S.set = Object.assign(setG(), { [k]: +v });
  if (k == 'mv') muVol();
  const o = document.getElementById('sv-' + k);
  if (o) o.textContent = v + '%';
  if (done) {
    save();
    if (k == 'sv') sfx('ok');
  }
}
function setTabGo(k) {
  SETTAB = k;
  setRe(1);
  const t = document.querySelector('.settabs .on');
  if (t) t.focus({ preventScroll: true });
}
function setSide(v) {
  try {
    if (v) localStorage.setItem('pdc_side', v);
    else localStorage.removeItem('pdc_side');
  } catch (e) {}
  sideMode();
  sideR();
  setRe();
}
function setTour() {
  S.tour = {};
  save();
  closeSh();
  toast('Tur panduan bakal muncul lagi di tiap halaman.', 'chk');
  setTimeout(() => tourStart(cur.r == 'materi' ? 'materi' : 'home', 1), 350);
}
function setDef() {
  if (!confirm('Kembalikan semua pengaturan ke bawaan? Progres belajar tidak ikut terhapus.')) return;
  S.set = {};
  save();
  setSide('');
  setApply();
  muSync();
  setRe();
  toast('Pengaturan balik ke bawaan.', 'chk');
}
async function setUpd() {
  if (!navigator.onLine) return toast('Lagi offline. Sambungkan internet dulu ya.', 'warn');
  toast('Ngambil versi terbaru...', 'dl');
  try {
    const reg = navigator.serviceWorker && (await navigator.serviceWorker.getRegistration());
    if (reg) await reg.update();
    if (window.caches)
      for (const k of await caches.keys()) {
        if (!/^foliokit-/.test(k)) continue;
        const c = await caches.open(k);
        await Promise.all(
          (await c.keys()).map((q) =>
            fetch(q.url, { cache: 'reload' })
              .then((r) => r.ok && c.put(q, r))
              .catch(() => {}),
          ),
        );
      }
  } catch (e) {}
  setTimeout(() => location.reload(), 400);
}
async function setInfo() {
  const of = document.getElementById('set-of'),
    st = document.getElementById('set-st');
  if (of) {
    let ok = false;
    try {
      ok = !!(navigator.serviceWorker && navigator.serviceWorker.controller) || (window.caches && (await caches.keys()).some((k) => /^foliokit-/.test(k)));
    } catch (e) {}
    of.textContent = ok ? 'Siap. FolioKit bisa dibuka tanpa internet di browser ini.' : 'Belum siap. Buka sekali saat online, nanti tersimpan sendiri.';
  }
  if (st && navigator.storage && navigator.storage.estimate)
    try {
      const e = await navigator.storage.estimate();
      st.textContent = `Terpakai sekitar ${(e.usage / 1048576).toFixed(1)} MB untuk materi offline dan progres.`;
    } catch (e) {}
}
function setSheet() {
  const s = setG();
  let side = '';
  try {
    side = localStorage.getItem('pdc_side') || '';
  } catch (e) {}
  const lit = (v) => (typeof v == 'number' ? String(v) : `'${v}'`);
  const seg = (fn, opts, cur) =>
    `<div class="setseg" role="group">${opts.map((o) => `<button class="${cur === o[0] ? 'on' : ''}" aria-pressed="${cur === o[0]}" onclick="${fn.replace('$V', lit(o[0]))}">${o[1]}</button>`).join('')}</div>`;
  const row = (ic, t, d, ctl, x) => `<div class="setr ${x || ''}"><span class="ic">${I(ic)}</span><div class="sett"><b>${t}</b><small>${d}</small></div>${ctl}</div>`;
  const rng = (k, lbl, dis) =>
    `<div class="setrg"><input type="range" min="0" max="100" step="5" value="${s[k]}" aria-label="${lbl}" ${dis ? 'disabled' : ''} oninput="setVol('${k}',this.value)" onchange="setVol('${k}',this.value,1)"><output id="sv-${k}">${s[k]}%</output></div>`;
  const TABS = [
    ['tam', 'pal', 'Tampilan'],
    ['sua', 'music', 'Suara'],
    ['bel', 'book', 'Belajar'],
    ['dat', 'cloud', 'Data'],
  ];
  const tabs = `<div class="settabs" role="tablist">${TABS.map((t) => `<button role="tab" aria-selected="${SETTAB == t[0]}" class="${SETTAB == t[0] ? 'on' : ''}" onclick="setTabGo('${t[0]}')">${I(t[1])}<span>${t[2]}</span></button>`).join('')}</div>`;
  let body = '';
  if (SETTAB == 'tam') {
    body =
      row('pal', 'Tema', 'Ikuti perangkat: ikut mode terang/gelap HP atau laptopmu.', seg("setOpt('th',$V)", [['light', 'Terang'], ['dark', 'Gelap'], ['auto', 'Ikuti perangkat']], s.th)) +
      row('doc', 'Ukuran teks', 'Gedein kalau tulisannya kekecilan.', seg("setOpt('fs',$V)", [['sm', 'Kecil'], ['md', 'Normal'], ['lg', 'Besar'], ['xl', 'Paling besar']], s.fs)) +
      row('lines', 'Spasi baca', 'Jarak antarbaris dan antarkata lebih lega, enak buat bacaan panjang.', seg("setOpt('sp',$V)", [[0, 'Normal'], [1, 'Lega']], s.sp)) +
      row('eye', 'Kontras lebih tegas', 'Teks abu-abu dan garis jadi lebih gelap.', seg("setOpt('hc',$V)", [[0, 'Mati'], [1, 'Nyala']], s.hc)) +
      row('spark', 'Animasi', 'Pilih Tenang kalau bikin pusing atau HP terasa berat.', seg("setOpt('calm',$V)", [[0, 'Biasa'], [1, 'Tenang']], s.calm)) +
      row('target', 'Efek kursor & scroll', 'Tombol ketarik halus ke arah kursor, riak saat klik, dan isi yang muncul halus saat digulir.', seg("setOpt('fx',$V)", [[1, 'Nyala'], [0, 'Mati']], s.fx)) +
      row('grid', 'Gaya menu', 'Sidebar: menu selalu di kiri. Radial: menu melingkar dari tombol ☰ di atas, layar jadi lebih lega.', seg("setOpt('nav',$V);sideR&&sideR()", [['side', 'Sidebar'], ['radial', 'Radial']], s.nav)) +
      row('grid', 'Sidebar di laptop', 'Mau lebar, cuma ikon, atau ikut ukuran layar.', seg('setSide($V)', [['', 'Otomatis'], ['max', 'Lebar'], ['min', 'Ikon saja']], side));
  } else if (SETTAB == 'sua') {
    const mus = [['', 'Mati', 'mute', 'Sepi aja']].concat(Object.keys(MUSK).map((k) => [k, MUSK[k][0], MUSK[k][1], MUSK[k][2]]));
    body =
      row(
        'music',
        'Musik latar',
        'Dibuat langsung di browser, jadi tetap jalan saat offline. Berhenti sendiri kalau tab ditinggal.',
        `<div class="mugrid">${mus.map((m) => `<button class="muop ${s.mus == m[0] ? 'on' : ''}" aria-pressed="${s.mus == m[0]}" onclick="setOpt('mus','${m[0]}')"><span class="ic">${I(m[2])}</span><b>${m[1]}</b><small>${m[3]}</small>${s.mus == m[0] && m[0] ? '<i class="eq" aria-hidden="true"><u></u><u></u><u></u></i>' : ''}</button>`).join('')}</div>`,
        'full',
      ) +
      row('vol', 'Volume musik', s.mus ? 'Geser sampai pas di telinga.' : 'Pilih musik dulu di atas.', rng('mv', 'Volume musik', !s.mus)) +
      row('play', 'Pelankan saat video diputar', 'Musik otomatis mengecil waktu kamu buka video materi.', seg("setOpt('duck',$V)", [[1, 'Nyala'], [0, 'Mati']], s.duck)) +
      row('spark', 'Suara efek', 'Bunyi kecil waktu klik dan jawab benar atau salah.', seg("setOpt('sound',$V)", [[1, 'Nyala'], [0, 'Mati']], s.sound)) +
      row('vol', 'Volume suara efek', s.sound ? 'Lepas slider buat dengar contohnya.' : 'Suara efek lagi mati.', rng('sv', 'Volume suara efek', !s.sound)) +
      (VIBOK ? row('phone', 'Getar', 'HP bergetar pelan waktu jawaban benar atau salah.', seg("setOpt('vib',$V)", [[1, 'Nyala'], [0, 'Mati']], s.vib)) : '');
  } else if (SETTAB == 'bel') {
    body =
      row('book', 'Cara baca materi', 'Cerita: slide satu per satu. Ringkasan: semua poin dalam satu halaman.', seg("S.mode=$V;save();setRe()", [['story', 'Cerita'], ['list', 'Ringkasan']], S.mode || 'story')) +
      row('info', 'Tur panduan', 'Tampilkan lagi petunjuk singkat di tiap halaman.', `<button class="btn g sm" onclick="setTour()">Ulangi tur</button>`) +
      row('chat', 'Tanya Kak Folio', 'Bingung soal materi atau Canva? Tanya di sini.', `<button class="btn g sm" onclick="sheet('ai')">Buka</button>`) +
      row('target', 'Peta materi', 'Lihat semua materi dan mana yang udah kelar.', `<button class="btn g sm" onclick="sheet('mlist')">Lihat</button>`);
  } else {
    body =
      row('cloud', 'Versi offline', '<span id="set-of">Ngecek...</span>', `<button class="btn g sm" onclick="setUpd()">${I('rst')} Perbarui sekarang</button>`) +
      row('dl', 'Penyimpanan', '<span id="set-st">Progres tersimpan di browser ini.</span>', `<button class="btn g sm" onclick="sheet('acc')">Cadangkan progres</button>`) +
      row('gear', 'Pengaturan bawaan', 'Balikin tema, suara, dan tampilan ke awal. Progres aman.', `<button class="btn g sm" onclick="setDef()">Kembalikan</button>`) +
      row('rst', 'Mulai dari awal', 'Hapus semua progres di browser ini.', `<button class="btn g sm" onclick="sheet('reset')">Hapus progres</button>`);
    setTimeout(setInfo, 0);
  }
  return `${tabs}<div class="setbody">${body}</div>`;
}
setApply();

/* ===== Efek kursor dan scroll =====
   Kursor (hanya mouse/trackpad): tombol ketarik halus ke arah kursor (magnet) dan riak kecil saat klik.
   Kursor asli tetap dipakai.
   Scroll: isi yang belum kelihatan muncul dengan zoom memantul saat digulir.
   Mati otomatis di mode Animasi Tenang, perangkat lemah (.lite), prefers-reduced-motion, atau lewat Pengaturan. */
SETD.fx = 1;
// efek kursor & scroll ringan, jadi tetap nyala di perangkat yang terdeteksi lemah (.lite); mati lewat setelan, mode Tenang, atau reduced motion
const fxOn = () => setG().fx && !setG().calm && !RM.matches;
{
  const FINE = matchMedia('(pointer: fine)').matches;
  /* magnet: tombol ketarik halus ke arah kursor (pakai properti translate, jadi tidak bentrok dengan transform lain) */
  // semua yang bisa diklik ikut; makin lebar elemennya makin kecil geserannya
  const MAG = 'button, a[href], [role="button"], [onclick], label, summary, .knote';
  let magEl = null;
  // kotak terdekat yang memotong isinya (overflow selain visible)
  const magClip = (el) => {
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.overflowX != 'visible' || s.overflowY != 'visible') return a.getBoundingClientRect();
    }
    return null;
  };
  const magOff = () => {
    if (!magEl) return;
    const el = magEl;
    el.style.translate = '';
    el.__mx = el.__my = 0;
    magBox = null;
    setTimeout(() => el !== magEl && el.classList.remove('mag'), 260); // balik pelan dulu baru lepas transisinya
    magEl = null;
  };
  let magBox = null,
    magEv = null,
    magRaf = 0;
  const magEnter = (el) => {
    const r = el.getBoundingClientRect();
    const mx = el.__mx || 0,
      my = el.__my || 0;
    const r0 = { l: r.left - mx, r: r.right - mx, t: r.top - my, b: r.bottom - my, w: r.width, h: r.height };
    const big = Math.max(r.width, r.height * 2);
    r0.max = big > 400 ? 2 : big > 180 ? 4 : Math.min(10, Math.max(4, r.width / 12));
    r0.cl = magClip(el);
    return r0;
  };
  const magFrame = () => {
    magRaf = 0;
    const e = magEv;
    if (!e || !magEl || !magBox) return;
    const B = magBox,
      max = B.max;
    let dx = Math.max(-max, Math.min(max, (e.clientX - (B.l + B.w / 2)) * 0.3));
    let dy = Math.max(-max, Math.min(max, (e.clientY - (B.t + B.h / 2)) * 0.3));
    // jangan sampai tombol kepotong oleh pembungkus yang overflow-nya disembunyikan/digulir
    const cl = B.cl;
    if (cl) {
      dx = Math.max(Math.min(dx, cl.right - 2 - B.r), cl.left + 2 - B.l);
      dy = Math.max(Math.min(dy, cl.bottom - 2 - B.b), cl.top + 2 - B.t);
      if (B.l < cl.left || B.r > cl.right) dx = 0;
      if (B.t < cl.top || B.b > cl.bottom) dy = 0;
    }
    magEl.__mx = dx;
    magEl.__my = dy;
    magEl.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
  };
  if (FINE) {
    document.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType != 'mouse' || !fxOn()) return magOff();
        const t = e.target.closest && e.target.closest(MAG);
        if (t !== magEl) {
          magOff();
          if (!t || t.disabled) return;
          const B = magEnter(t);
          if (B.w > 760 || B.h > 260) return; // area klik raksasa tidak digeser
          magEl = t;
          magBox = B;
          t.classList.add('mag');
        }
        if (!magEl) return;
        magEv = e;
        if (!magRaf) magRaf = requestAnimationFrame(magFrame);
      },
      { passive: true },
    );
    // posisi tombol berubah saat digulir: lepas magnet supaya dihitung ulang
    document.addEventListener('scroll', () => magOff(), { capture: true, passive: true });
    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType != 'mouse' || !fxOn()) return;
      const r = document.createElement('i');
      r.className = 'curRip';
      r.setAttribute('aria-hidden', 'true');
      r.style.left = e.clientX + 'px';
      r.style.top = e.clientY + 'px';
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 600);
    });
    document.documentElement.addEventListener('mouseleave', magOff);
    window.addEventListener('blur', magOff);
  }

  // isi di bawah lipatan (belum kelihatan) diberi kelas .rv lalu muncul saat masuk layar
  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (es) => {
            // berulang: keluar layar = disembunyikan lagi, masuk lagi = muncul memantul lagi.
            // yang masuk bersamaan muncul berurutan (jeda 70ms, maksimal 6 jeda)
            let k = 0;
            es.forEach((x) => {
              const el = x.target;
              // baru muncul setelah sepertiga bagiannya masuk, jadi gerakannya terjadi di depan mata, bukan di tepi
              clearTimeout(el.__rvT);
              if (x.isIntersecting && x.intersectionRatio >= 0.02 && !el.classList.contains('in'))
                el.__rvT = setTimeout(() => el.classList.add('in'), 700);
              if (!x.isIntersecting || x.intersectionRatio < 0.02) {
                el.style.transitionDelay = '';
                el.classList.remove('in');
              } else if (x.intersectionRatio >= 0.3 && !el.classList.contains('in')) {
                el.style.transitionDelay = Math.min(k++, 6) * 90 + 'ms';
                el.classList.add('in');
              }
            });
          },
          { threshold: [0, 0.02, 0.3] },
        )
      : null;
  const SEL = '.card, .opt, .setr, .muop, li, .knote, .kv > *, .stitem, .tln > *, .refs a, .mi, .bdg, .chip, .stx2, .pchki, .ckl > *, .qk, .hst, .tag, .vcard, .src a, .srcv, .ahint, .pf, p, h2, h3, img, figure, details, blockquote, table, .row';
  const rvScan = (root) => {
    if (!io || !root || !fxOn()) return;
    const vh = innerHeight;
    const cand = new Set(root.querySelectorAll(SEL));
    root.querySelectorAll('*').forEach((a) => {
      if (a.scrollHeight <= a.clientHeight + 4) return;
      const s = getComputedStyle(a).overflowY;
      if (s != 'auto' && s != 'scroll') return;
      for (const k of a.children) if (k.offsetHeight > 20) cand.add(k);
    });
    // pembungkus yang berisi kandidat lain dilewati, supaya yang beranimasi itu item-itemnya (kelihatan berurutan), bukan satu blok besar
    const wrap = new Set();
    cand.forEach((c) => {
      for (let p = c.parentElement; p && p !== root; p = p.parentElement) {
        if (wrap.has(p)) break;
        wrap.add(p);
      }
    });
    [...cand].forEach((el) => {
      if (wrap.has(el) || (el.parentElement && el.parentElement.closest('.rv'))) return;
      // isi yang dibuka-tutup (lipatan materi, slide, jendela kecil) tidak ikut: tingginya berubah-ubah, jadi bisa tertinggal tak terlihat
      if (el.classList.contains('rv') || el.closest('.stpg,.pg,svg,.sld,.ab,.acc .ab,details,.say,.cqf,#ex7s,.ivw,.ced,.cedpop')) return;
      const r = el.getBoundingClientRect();
      let lim = vh;
      for (let a = el.parentElement; a && a !== root.parentElement; a = a.parentElement) {
        if (/(auto|scroll)/.test(getComputedStyle(a).overflowY)) {
          lim = Math.min(vh, a.getBoundingClientRect().bottom);
          break;
        }
      }
      if (!r.height) return;
      // yang sudah kelihatan langsung tampil (tanpa animasi pertama), tapi tetap ikut efek saat digulir bolak-balik
      if (r.top < lim - 4) el.classList.add('rv', 'in');
      else el.classList.add('rv');
      io.observe(el);
    });
  };
  let rvT = 0;
  const rvIdle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 500 }) : (f) => setTimeout(f, 0);
  new MutationObserver((ms) => {
    // abaikan elemen kecil yang datang dan pergi (riak klik, toast, garis progres)
    if (ms.every((m) => [...m.addedNodes, ...m.removedNodes].every((n) => n.nodeType != 1 || n.matches('.curRip,#toast,.toast,i')))) return;
    if (!fxOn()) return;
    clearTimeout(rvT);
    rvT = setTimeout(() => rvIdle(() => {
      rvScan(document.getElementById('view'));
      const sh = document.getElementById('sh');
      if (sh && sh.classList.contains('on')) rvScan(sh);
    }), 120);
  }).observe(document.body, { childList: true, subtree: true });
}

/* ===== Menu radial (HP dan tablet berdiri) =====
   Tombol ☰ di header membuka sheet 'radial': menu melingkar yang keluar dari tengah layar.
   Tombol tutup (×) jadi lingkaran di tengah. Karena memakai sheet biasa, kunci fokus, Esc, dan tombol kembali tetap jalan.
   "Menu lengkap" membuka laci menu lama (sheet 'menu') yang berisi pencarian dan semua bantuan. */
function radSheet() {
  const r = cur.r;
  const L = [
    ['home', 'Beranda', r == 'home', "go('home')", 0],
    preOk() ? ['book', 'Materi', r == 'materi', "go('materi',firstM())", 0] : ['bulb', 'Pre-test', r == 'pre', "go('pre')", 0],
    ['task', 'Aktivitas', r == 'akt' || /^a\d$/.test(r), "go('akt')", lock('akt')],
    ['lap', 'Praktik', r == 'praktik', "go('praktik')", lock('praktik')],
    ['flag', 'Post-test', r == 'evaluasi', "go('evaluasi')", lock('evaluasi')],
    ['ref', 'Refleksi', r == 'refleksi', "go('refleksi')", lock('refleksi')],
    ['star', 'Rapor', r == 'rapor', "go('rapor')", 0],
    ['spark', 'Studio', r == 'studio', "go('studio')", 0],
    ['chat', 'Kak Folio', 0, "sheet('ai')", 0, 1],
    ['grid', 'Lainnya', 0, "sheet('menu')", 0, 1],
  ];
  const n = L.length;
  return `<div class="rad" style="--n:${n}">${L.map((x, i) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    // klik: tutup dulu (kecuali yang membuka jendela lain), lalu pindah halaman
    const on = x[5] ? x[3] : `closeSh();${x[3]}`;
    return `<button class="radi ${x[2] ? 'on' : ''} ${x[4] ? 'lk' : ''}" style="--i:${i};--cx:${Math.cos(a).toFixed(3)};--cy:${Math.sin(a).toFixed(3)}" onclick="${on}" aria-label="${x[1]}${x[4] ? ' (terkunci)' : ''}"${x[2] ? ' aria-current="page"' : ''}><span class="radc">${I(x[4] ? 'lock' : x[0])}</span><span class="radl">${x[1]}</span></button>`;
  }).join('')}</div>`;
}

// tombol ☰: buka menu sesuai setelan Gaya menu
function navMenu() {
  sheet(setG().nav == 'radial' ? 'radial' : 'menu');
}

/* ===== Efek belajar tambahan =====
   B angka berjalan (Beranda, Rapor), D kartu peta konsep terbalik saat dipilih, F selebrasi selesai materi,
   H petunjuk menu terkunci di sidebar. A (jawaban), C (lencana), E (progres), dan denyut tombol lanjut ada di CSS.
   Semua mati di mode Tenang dan reduced motion. */
const fxCalm = () => setG().calm || RM.matches;
/* B: angka berjalan dari 0 */
function cntUp(root) {
  if (!root || fxCalm()) return;
  root.querySelectorAll('b, strong, .num, .rnum').forEach((el) => {
    if (el.children.length || el.closest('.side,.top,svg,.stpg,.pg')) return;
    const m = el.textContent.trim().match(/^(\d{1,3})(%|\/\d{1,3})?$/);
    if (!m || +m[1] == 0) return;
    const to = +m[1],
      suf = m[2] || '',
      t0 = performance.now(),
      dur = 900;
    el.textContent = '0' + suf;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur),
        e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
['home', 'rapor'].forEach((r) => {
  const a0 = AFT[r];
  AFT[r] = function () {
    const o = a0 && a0.apply(this, arguments);
    setTimeout(() => cntUp(document.querySelector(`#view .scr[data-r="${r}"]`)), 60);
    return o;
  };
});
/* D: kartu peta konsep terbalik sekali saat dipilih */
{
  const k0 = kSel;
  kSel = function (k) {
    const o = k0.apply(this, arguments);
    if (!fxCalm()) {
      const n = document.querySelectorAll('.knote')[k];
      if (n) {
        n.classList.remove('kflip');
        void n.offsetWidth;
        n.classList.add('kflip');
        setTimeout(() => n.classList.remove('kflip'), 700);
      }
    }
    return o;
  };
}
/* F: selebrasi selesai materi */
{
  const d0 = doneM;
  doneM = function (i) {
    const was = S.md[i];
    const o = d0.apply(this, arguments);
    if (!was && !fxCalm()) {
      const el = document.createElement('div');
      el.className = 'mcele';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `<span class="mck">${I('chk')}</span><b>Materi ${i + 1} beres</b><small>${i < 7 ? 'Lanjut ke Materi ' + (i + 2) : 'Semua materi selesai'}</small>`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1900);
    }
    return o;
  };
}
/* H: petunjuk menu terkunci (sidebar laptop): goyang kecil + alasan kenapa masih terkunci */
{
  const tip = document.createElement('div');
  tip.id = 'lktip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  const why = (k) => lock(k == 'akt' ? 'akt' : k) || '';
  const show = (b) => {
    const t = why(b.dataset.k);
    if (!t) return;
    const r = b.getBoundingClientRect();
    tip.textContent = t;
    tip.style.left = r.right + 10 + 'px';
    tip.style.top = r.top + r.height / 2 + 'px';
    tip.classList.add('on');
    if (!fxCalm()) {
      b.classList.remove('lknud');
      void b.offsetWidth;
      b.classList.add('lknud');
    }
  };
  const hide = () => tip.classList.remove('on');
  document.addEventListener('pointerover', (e) => {
    const b = e.target.closest && e.target.closest('.side .sit.lk');
    b ? show(b) : hide();
  });
  document.addEventListener('focusin', (e) => {
    const b = e.target.closest && e.target.closest('.side .sit.lk');
    b ? show(b) : hide();
  });
  document.addEventListener('scroll', hide, { capture: true, passive: true });
}

/* ===== Kinerja: perangkat lemah =====
   Di perangkat yang terdeteksi lemah (.lite) atau mode Tenang, animasi hiasan yang berulang tanpa henti
   (gelombang, kilau, titik berdenyut) dihentikan beberapa detik setelah halaman/jendela dibuka, jadi saat diam layar benar-benar diam.
   Animasi yang punya fungsi (titik mengetik, putaran loading, bar musik) dibiarkan. */
function calmLoops() {
  if (!document.documentElement.classList.contains('lite')) return;
  document.getAnimations().forEach((a) => {
    const t = a.effect && a.effect.getTiming ? a.effect.getTiming() : null,
      el = a.effect && a.effect.target;
    if (!t || t.iterations !== Infinity || a.playState != 'running' || !el || !el.closest) return;
    if (el.closest('#splash,.dots3,.dots,.eq,.run,.ldb,#ldb,.sh.radial,.ivs')) return;
    // dilepas (bukan sekadar dijeda) supaya lapisan grafisnya ikut dibuang; elemen kembali ke tampilan diamnya
    a.cancel();
  });
}
{
  let cT = 0;
  const later = () => {
    clearTimeout(cT);
    cT = setTimeout(calmLoops, 5000);
  };
  const g0 = go;
  go = function () {
    const o = g0.apply(this, arguments);
    later();
    return o;
  };
  const s0 = sheet;
  sheet = function () {
    const o = s0.apply(this, arguments);
    later();
    return o;
  };
  later();
}

/* ===== Kesiapan uji coba: pengaman umum =====
   INAPP: dibuka dari browser bawaan aplikasi (Instagram, Facebook, TikTok, LINE, dll.) yang sering tidak bisa cetak/unduh.
   scrErr(): isi pengganti kalau satu layar gagal dibuat. Error tak terduga dicatat (maks 10) di localStorage pdc_err
   supaya bisa dilihat saat uji coba, dan pengguna diberi saran muat ulang (paling sering sekali per 30 detik). */
const INAPP = /FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|Snapchat|Twitter/i.test(navigator.userAgent);
function scrErr() {
  return `<article class="card pane screrr"><div class="pb"><span class="ic">${I('warn')}</span><h2>Bagian ini gagal dibuka</h2><p>Coba buka lagi. Kalau masih gagal, muat ulang halaman. Progresmu aman.</p><div class="row" style="justify-content:center;margin-top:14px"><button class="btn g" onclick="location.reload()">${I('rst')} Muat ulang</button><button class="btn" onclick="go('home')">${I('home')} Ke Beranda</button></div></div></article>`;
}
{
  let lastT = 0;
  const note = (msg, src) => {
    try {
      const L = JSON.parse(localStorage.getItem('pdc_err') || '[]');
      L.push({ t: new Date().toISOString(), m: String(msg).slice(0, 200), s: String(src || '').slice(-60), r: cur && cur.r });
      localStorage.setItem('pdc_err', JSON.stringify(L.slice(-10)));
    } catch (e) {}
    if (Date.now() - lastT > 30000) {
      lastT = Date.now();
      try {
        toast('Ada bagian yang nggak jalan. Kalau tampilan aneh, muat ulang halaman ya.', 'warn');
      } catch (e) {}
    }
  };
  addEventListener('error', (e) => {
    // hanya error dari kode FolioKit sendiri (bukan ekstensi browser atau video YouTube)
    if (!e.filename || !/\/script\.js/.test(e.filename)) return;
    note(e.message, e.filename + ':' + e.lineno);
  });
  addEventListener('unhandledrejection', (e) => {
    const s = String((e.reason && e.reason.stack) || '');
    if (!/\/script\.js/.test(s)) return;
    note(e.reason && e.reason.message, s.split('\n')[1]);
  });
}

/* ===== Hemat saat didiamkan (semua perangkat) =====
   Kalau 12 detik tidak ada gerakan mouse, sentuhan, ketikan, atau gulir, animasi hiasan yang berulang terus
   (ilustrasi, kilau, denyut, titik-titik, 3D) berhenti di posisinya. Begitu pengguna bergerak lagi, semuanya lanjut.
   Saat dipakai tampilannya sama persis; saat ditinggal membaca, kartu grafis bisa istirahat. */
var IDLE = false;
{
  const isLoop = (a) => {
    const tm = a.effect && a.effect.getTiming ? a.effect.getTiming() : null,
      el = a.effect && a.effect.target;
    return tm && tm.iterations === Infinity && el && el.closest && !el.closest('#splash,.dots3,.dots,.eq,.run,#ldb,.ivs');
  };
  const behindSheet = (a) => document.documentElement.classList.contains('shon') && a.effect.target.closest('#view');
  let t = 0;
  const sleep = () => {
    IDLE = true;
    document.getAnimations().forEach((a) => {
      if (a.playState == 'running' && isLoop(a)) a.pause();
    });
  };
  const wake = () => {
    clearTimeout(t);
    t = setTimeout(sleep, 12000);
    if (!IDLE) return;
    IDLE = false;
    document.getAnimations().forEach((a) => {
      if (a.playState == 'paused' && isLoop(a) && !behindSheet(a) && !(REST && a.effect.target.closest('#view'))) a.play();
    });
  };
  ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach((ev) => addEventListener(ev, wake, { passive: true, capture: true }));
  // halaman baru dibuka tanpa sentuhan (jarang): animasinya ikut dijeda kalau sedang mode hemat
  new MutationObserver(() => {
    if (IDLE) setTimeout(() => IDLE && sleep(), 400);
  }).observe(document.getElementById('view'), { childList: true });
  wake();
}

/* ===== Ilustrasi Beranda dan halaman awal: gerak 8 detik lalu diam (pilihan pemilik) =====
   Saat layar dibuka semua hiasan bergerak 8 detik, lalu berhenti di posisinya (kartu grafis istirahat).
   Kursor di atas gambar/judul (atau disentuh) menggerakkannya lagi; 2 detik setelah kursor keluar, diam lagi. */
var REST = false;
{
  const HOT = '.htop,.wel h1';
  const RT = ['home', 'welcome'];
  let t = 0;
  const loops = () =>
    document.getAnimations().filter((a) => {
      const tm = a.effect && a.effect.getTiming ? a.effect.getTiming() : null,
        el = a.effect && a.effect.target;
      return tm && tm.iterations === Infinity && el && el.closest && el.closest('#view');
    });
  const rest = () => {
    if (!cur || !RT.includes(cur.r)) return;
    REST = true;
    loops().forEach((a) => a.playState == 'running' && a.pause());
  };
  const play = () => {
    REST = false;
    if (IDLE || document.hidden || document.documentElement.classList.contains('shon')) return;
    loops().forEach((a) => a.playState == 'paused' && a.play());
  };
  const arm = (ms) => {
    clearTimeout(t);
    t = setTimeout(rest, ms);
  };
  new MutationObserver(() => {
    if (REST) play();
    arm(8000);
  }).observe(document.getElementById('view'), { childList: true });
  const hot = (e) => e && e.closest && e.closest(HOT);
  addEventListener('pointerover', (e) => {
    if (!hot(e.target)) return;
    clearTimeout(t);
    if (REST) play();
    if (e.pointerType != 'mouse') arm(8000); // sentuhan: tidak ada "kursor keluar", jadi diam lagi setelah 8 detik
  }, { passive: true });
  addEventListener('pointerout', (e) => {
    if (e.pointerType == 'mouse' && hot(e.target) && !hot(e.relatedTarget)) arm(2000);
  }, { passive: true });
  arm(8000);
}

/* pengaman: kalau ada isi efek scroll yang terlanjur tersembunyi di dalam lipatan materi, langsung tampilkan saat lipatan dibuka */
{
  const a0 = acc;
  acc = function (b) {
    const o = a0.apply(this, arguments);
    const box = b && b.closest && b.closest('.acc');
    if (box) box.querySelectorAll('.rv:not(.in)').forEach((e) => e.classList.add('in'));
    return o;
  };
}
