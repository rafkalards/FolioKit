# Catatan proyek untuk Claude

Web multimedia pembelajaran "Pembelajaran Portofolio Digital Menggunakan Canva" untuk fresh graduate. Tugas Kelompok 1, Teknologi Pendidikan A, UNJ, mata kuliah Pengembangan Multimedia Pembelajaran, model Hannafin & Peck. Akan diuji coba oleh dosen.

## Cara bicara dengan pemilik

- Pakai bahasa Indonesia santai dan singkat ("gw"/"lu" boleh). Hindari kalimat yang terdengar seperti AI dan kata yang tidak perlu.
- Setelah selesai, laporkan hasilnya singkat: apa yang berubah dan apa yang perlu dicek.

## Aturan tampilan dan isi (wajib dijaga)

- Terasa seperti aplikasi: satu layar tanpa scroll halaman. Isi panjang menggulir di dalam kartunya sendiri.
- Semua menu ada di kiri seperti LMS. Laptop dan tablet lanskap (lebar 900px ke atas) memakai sidebar kiri `#side` berisi semua menu (Cari, Belajar, Bantuan, Lainnya) dengan tombol buka/tutup `.stog`: lebar ↔ ramping (kelas `html.srail`, diatur `sideMode()`/`sideTog()`, pilihan disimpan di localStorage `pdc_side`). Default lebar di 1200px ke atas, ramping di 900–1199px. HP dan tablet berdiri memakai header atas `.top` dengan tombol ☰ di kiri (`navMenu()`). Setelan **Gaya menu** (`S.set.nav`, Pengaturan → Tampilan): `side` (bawaan) membuka laci menu dari kiri (sheet `menu` dengan kelas `.drawer`); `radial` membuka menu melingkar (sheet `radial`, `radSheet()`, kelas `.sh.radial`, item "Lainnya" ke laci menu) dan di laptop menyembunyikan sidebar lalu memakai header atas (kelas `html.navr`). Halaman awal (`welcome`) tanpa sidebar.
- Palet biru muda (v8) sebagai bawaan (tema Terang). Pengaturan punya pilihan Tema: Terang, Gelap, Ikuti perangkat (permintaan pemilik). Tidak ada tema warna lain.
- Teks bahasa Indonesia santai dan manusiawi, tanpa kalimat yang tidak perlu.
- Isi dibuka lewat klik. Alur wajib runtut tanpa tombol lewati (permintaan pemilik): intro, tes awal (materi terkunci sampai tes awal dikerjakan), materi 1–8, lalu aktivitas, praktik, evaluasi, dan refleksi (`lock()`). Tiap materi berisi tujuan belajar (`TJ`), landasan teori dari ahli/penelitian (`LD`, daftar pustaka `REFT` di Sumber materi), dan **evaluasi formatif 3 soal** (`fqs(i)` = `CQ[i]` + `FQX[i]`, `fqH`, `cq`, hasil di `S.fq[i][j]`: 1 benar di percobaan pertama, 2 setelah mencoba lagi). Materi baru bisa diselesaikan setelah ketiga soal benar (`fqGate`, `fqOk`); di mode Cerita tombol Lanjut mati dan slide tidak bisa dilompati sebelum tuntas, di mode Ringkasan tujuan, landasan, dan evaluasi ikut wajib dibuka (kelas `.ic.req`). Mode pratinjau pemilik tetap membuka semuanya.
- Animasi banyak tapi ringan. Hormati `prefers-reduced-motion`, kelas `.lite` (perangkat lemah), dan `.hid` (tab tersembunyi). **Animasi yang berulang terus wajib pakai transform/opacity saja** (jangan left/top/width, box-shadow, background-position, atau properti kustom seperti --ang), karena yang lain memaksa hitung ulang tiap frame walau halaman diam. Di `.lite`, `calmLoops()` melepas (cancel) animasi hiasan tak berujung 5 detik setelah halaman/jendela dibuka supaya lapisan grafisnya ikut dibuang, kartu miring (`fx()`) dan cahaya mendekat dimatikan,. Titik-titik jaringan halaman awal (`wNet`) sudah dihapus atas permintaan pemilik. **Hemat kartu grafis untuk semua perangkat** (laptop pemilik terbaca normal, bukan `.lite`: 8 GB, 8 thread, layar 125%): latar gradasi halaman (`body:before`) diam, kartu (`.card`) tanpa `backdrop-filter`, animasi di halaman belakang dijeda saat jendela terbuka (`html.shon`), kanvas 3D halaman awal digambar 30 fps, dan **mode hemat** `IDLE`: 12 detik tanpa gerakan mouse/sentuhan/ketikan/gulir, semua animasi hiasan tak berujung dan kanvas berhenti di posisinya lalu lanjut saat pengguna bergerak lagi. Ilustrasi Beranda dan halaman awal **gerak 8 detik lalu diam** (pilihan pemilik, `REST`): animasi hiasan tak berujung di `#view` dijeda 8 detik setelah layar dibuka, jalan lagi saat kursor di atas `.htop` atau judul halaman awal (diam lagi 2 detik setelah kursor keluar; sentuhan 8 detik), kanvas 3D dan kilau ikut berhenti. Kilau ulang tulisan "Canva" di halaman awal dijalankan `wShine()` (Web Animations, hanya saat menyapu) dan jam animasi gambaran materi (`visRun`) berhenti saat `IDLE`, tab tersembunyi, atau jendela terbuka; perubahan kelas di `.vis` tidak memicu `a11yEnhance()`. Ukur beban nyata dengan CPU dan GPU dari Windows (penghitung `GPU Engine`), bukan hanya fps.
- Data tersimpan yang rusak sebagian diperbaiki saat dimuat dan saat cadangan dipulihkan (`stFix()`): isian yang jenisnya tidak cocok dengan `def()` diganti nilai bawaan.
- Login sudah dihapus. Akses pemilik dan pengguna dibedakan lewat peran artifact (`ROLE`).
- Jangan mengubah fungsi yang tidak diminta.
- Kesiapan semua perangkat (wajib dijaga): setiap `dvh` didahului cadangan `vh` untuk browser lama; `html, body` memakai `overscroll-behavior: none` (tarik layar tidak memuat ulang); layar sentuh punya `touch-action: manipulation` dan tombol kecil minimal 36px; layar pendek lanskap (tinggi ≤ 520px) membuat kartu `.pane` digulir utuh dengan `.pf` menempel di bawah; ukuran teks besar memperbesar isi jendela (`#sh > *`), bukan kotaknya, dan `main#view` boleh digulir. `go()` menangkap error layar (`scrErr()`), error tak terduga dicatat di localStorage `pdc_err` (10 terakhir) dan memberi saran muat ulang, `save()` memberi tahu sekali kalau penyimpanan penuh, dan `INAPP` (browser bawaan Instagram/TikTok/dll.) memberi pesan saat simpan PDF.

## Struktur kode

- `index.html`: kerangka (splash, `#side`, header `.top`, `main#view`, sheet `#sh`, `#toast`).
- `style.css`: semua gaya. Bagian baru ditambahkan di akhir file. Urutan cascade penting.
- `script.js`: semua logika dan isi materi. Bagian penting:
  - `S` adalah state, disimpan di localStorage dengan kunci `pdc_v10:<uid>` lewat `save()`. Nilai awalnya ada di `def()`.
  - `go(r, i, dir)` merender `SCR[r](i)` ke `#view`, lalu `AFT[r]` menjalankan hook setelah render. `hdr()` memperbarui header dan memanggil `sideR()` untuk sidebar.
  - Sheet dibuka dengan `sheet(k)` (peta `SH`) dan ditutup dengan `closeSh()`.
  - `lock(r, i)` menentukan bagian yang terkunci. `nxt()` memberi langkah berikutnya.
  - Ikon: `I(nama)` membaca peta `P`. Tambahkan ikon baru ke `P` dulu, karena nama yang tidak ada menghasilkan ikon kosong.
  - Data materi `M`, aktivitas `AK`, praktik `PR`, kuis `QZ`, FAQ offline Kak Folio `FAQ`, rujukan `REFS`, tur `TOURS`.
  - Aksesibilitas ada di bagian akhir file: `inert`, focus trap, live region, dan skip link.
  - Setiap layar ditandai `data-r="<rute>"` di `section.scr`, dipakai CSS untuk gaya khusus per layar (misalnya Aktivitas).
  - Beranda: `estM()` (perkiraan menit), `sisaM()`, `doneN()`, dan target kecil hari ini `tgH()`/`tgSet()` yang disimpan di `S.tg`.
  - Video YouTube **selalu diputar di dalam halaman** (`ytB`, `vLoad`, `vPick` + sheet `vplay`). Jangan tambahkan tombol atau tulisan yang membuka YouTube di tab baru (permintaan pemilik).
  - Efek kursor dan scroll di paling akhir script.js (setelan `S.set.fx`): tombol ketarik halus ke arah kursor (magnet, pakai properti CSS `translate` supaya tidak bentrok dengan `transform`), riak kecil saat klik (`.curRip`), dan isi muncul dengan zoom memantul berurutan setiap masuk layar lagi (`.rv` dari translateY 36px + scale 0.5, easing overshoot, IntersectionObserver ambang 0.3; pembungkus yang berisi kandidat lain dilewati). Tetap nyala di perangkat `.lite` (efeknya ringan, magnet dihitung per frame lewat requestAnimationFrame); mati di mode Tenang, reduced motion, dan kalau dimatikan di Pengaturan.
  - Efek belajar (akhir script.js + bagian "Efek belajar tambahan" di style.css): jawaban benar membesar/salah goyang (`.op.ok/.no`), angka berjalan di Beranda dan Rapor (`cntUp`), lencana baru muter (`#bdp .md`), segmen progres materi terisi (`.dotsl i::after`), kartu peta konsep terbalik saat dipilih (`.kflip`), selebrasi selesai materi (`.mcele` lewat pembungkus `doneM`), Kak Folio mengetik (titik 900ms lalu huruf demi huruf), petunjuk menu terkunci di sidebar (`#lktip`), dan tombol Lanjut belajar berdenyut. Mati di mode Tenang dan reduced motion.
  - Efek: `fx()` memberi `.tilt` + `.glow` (kartu miring mengikuti kursor), kilau kartu saat pindah halaman (kelas `.ldsk`; garis loading atas `#ldb` sudah dihapus atas permintaan pemilik), dan ilustrasi 3D halaman awal `w3d()`/`w3dRun()`.
  - Studio portofolio (`SCR.studio`, fungsi `cv*`, data di `S.cv`, status editor di `CV`) ada setelah sertifikat: **editor bebas ala Canva** (permintaan pemilik), **terpisah dari alur belajar** (tidak dikunci, tidak masuk garis waktu, progres, atau praktik). Halaman A4 lanskap 1123x794 satuan kanvas (`CVW`/`CVH`), elemen teks/bentuk/gambar/garis bisa digeser, diubah ukuran, diputar (`cvDown`/`cvMove`/`cvUp`, garis bantu snap), klik dua kali untuk mengetik (`cvEdit`), urungkan/ulangi (`cvUndo`, `CV.hist`), bilah alat sesuai pilihan (`cvTb`, menu ⋯ `cvMenu`), panel kiri Template/Elemen/Teks/Unggah/Latar/Lapisan/Cek (`cvPan`, di HP jadi laci bawah), strip halaman (`cvThumbs`). Template (`CVTP`, `cvMake`) diisi dari data Studio lama `S.st` dan `S.name`; tinggi teks diperkirakan `cvEst` supaya susunan tidak tumpang tindih. Kelas di dalam halaman diawali `cvp` (masuk `THKEEP`, tidak diubah tema gelap). Simpan PDF lewat `cvPrint()` (`#stprint` + `html.stprinting`, satu halaman per lembar A4). Gambar dikecilkan maks 720px (JPEG, PNG kecil tetap PNG). **Foto disimpan di IndexedDB** (`pdc_img`, `imgPut`, `IMGC`, `IMGREADY`, `imgMove`): di `S` cukup rujukan `idb:<kunci>`, tampilkan lewat `cvSrc()`; foto lama `data:` dipindah otomatis dan yang tak terpakai dibuang; tanpa IndexedDB foto tetap disimpan langsung di `S`. Cubit dua jari di ruang kerja untuk zoom (`cvPinch`, `.cedws` `touch-action: pan-x pan-y`). Font di `CVF` pakai kutip tunggal karena ditulis di atribut style.
  - Sertifikat (sheet `cert`, `certDraw()`): kanvas 1600x1131, tanda tangan satu orang (Arman Fadhilah, Ketua Kelompok). Unduh PNG (`certSave`) atau Simpan PDF (`certPdf`, lewat `#stprint`).
  - Pengaturan (sheet `set`, fungsi `set*`, data di `S.set`, bawaan `SETD`) ada setelah Studio, dibagi tab Tampilan, Suara, Belajar, Data. Tema gelap `thApply()` dibuat otomatis: tiap warna di CSSOM dan atribut style diubah terang-gelapnya lewat OKLCH (`thDark`: latar pucat jadi biru tua, teks gelap jadi terang, warna cerah dibiarkan). Halaman dokumen (`.stpg`, `.pg*` contoh portofolio), ilustrasi SVG, dan aturan `@media print` tidak diubah; saat cetak otomatis balik terang. Dari file:// CSSOM diblokir, jadi dipakai salinan jadi `style-dark.css`. **Setiap mengubah style.css, jalankan `node tests/build-dark.js` supaya style-dark.css ikut diperbarui.** Penyesuaian manual ada di bagian "Tema gelap" di akhir style.css (`html.dark`). Musik latar `mu*()` dibuat dengan Web Audio tanpa file lagu, berhenti saat tab disembunyikan, dan mengecil saat video YouTube terbuka.
  - Mode offline ada di paling akhir file: pendaftaran `sw.js` (ditunda sampai halaman tenang) dan pesan "butuh internet" untuk YouTube, Canva, dan tautan luar.
- `vendor/three-folio.min.js`: Three.js (MIT) berisi bagian yang dipakai `w3dRun()` saja, dimuat hanya di halaman awal lewat http/https. Dibuat dari `vendor/three-folio.entry.js` dengan `npx esbuild vendor/three-folio.entry.js --bundle --minify --format=esm --legal-comments=inline --outfile=vendor/three-folio.min.js` (butuh `npm install three esbuild`). Kalau `w3dRun()` memakai kelas Three.js baru, tambahkan ke file entry lalu buat ulang.
- Intro (sheet `intro`, `introSheet()`): animasi cerita tokoh Raka sekitar 47 detik yang digambar langsung di halaman, **bukan file video** (permintaan pemilik: lebih hidup, 0 MB). Data adegan dan teks di `IVSC`, panggung `ivStage()`, jam `ivRun()`/`ivShow()`, kontrol `ivToggle()`/`ivSeek()`, status di `IV` (dihentikan `closeSh()`). Suara intro (`iva*`, status `IVA`): musik, efek suara, dan narasi dibuat di browser tanpa file. Partitur `ivaBuild()` dijadwalkan mengikuti jam intro lewat `ivaRun()` (jadi pas saat jeda/lompat), narasi `ivaSay()` membaca teks pakai suara bahasa Indonesia perangkat (antre, tidak saling potong), musik dipelankan saat narasi bicara, tombol bisu `ivMute()` (`S.ivm`), dan musik latar course dipelankan selama intro bersuara. Gaya di bagian "Intro animasi" akhir style.css: panggung 16:9 dengan 1em = 1/64 lebar (`cqw`), tampilan dasar tiap elemen = pose akhir (aman untuk mode Tenang/kurangi animasi), semua kelas diawali `iv` supaya tema gelap tidak mengubahnya (`THKEEP`), dan dikecualikan dari `calmLoops()`, `IDLE`, serta efek scroll.
- `sw.js` (service worker) dan `manifest.json`: mode offline dan install sebagai aplikasi (PWA). File inti (halaman, .js, .css, .json) diambil dari internet dulu dengan `cache: no-cache` supaya pengguna selalu dapat versi terbaru tanpa Ctrl+Shift+R; kalau offline atau lebih dari 3 detik, dipakai salinan tersimpan. File lain (huruf, ikon, Three.js) dari simpanan dulu. `manifest.json` hanya dipasang saat dibuka lewat http/https (dari file, Safari menolaknya).
  - **Kalau menambah, menghapus, atau mengganti nama file yang dipakai web, perbarui daftar `FILES` dan naikkan `VER` di `sw.js`.**
- `.nojekyll`: GitHub Pages langsung memasang file apa adanya tanpa diproses Jekyll (pemasangan lebih cepat). `docs/preview/*.jpg`: screenshot untuk README saja, tidak dimuat course.
- `og.jpg` (1200x630) dan tag `og:*` di `index.html`: gambar dan judul pratinjau saat link dibagikan (WhatsApp dll.). Buat ulang dari halaman awal kalau tampilannya berubah banyak.
- `fonts/`: Poppins dan Inter (subset latin) disimpan lokal lewat `fonts/fonts.css`, supaya tampilan sama saat offline. Jangan kembali ke Google Fonts.
- `icons/`: ikon aplikasi untuk manifest dan layar utama HP.

## Tempat web ini berjalan

**GitHub** `rafkalards/FolioKit` (branch `main`), dipasang di GitHub Pages: https://rafkalards.github.io/FolioKit/. Ini satu-satunya versi yang dipakai dan dibagikan (artifact claude.ai lama sudah dihapus). Di sini Kak Folio memakai jawaban offline, video YouTube bisa diputar langsung, dan web bisa dibuka tanpa internet setelah sekali dibuka online (PWA).

Fitur AI (`sample`: jawaban AI Kak Folio dan cek portofolio pakai AI) sudah dihapus atas permintaan pemilik. Kak Folio menjawab dari `FAQ` saja. Sisa kapabilitas claude.ai lain (`db`, `user`, `downloads`, `assets`) tidak aktif di GitHub Pages dan kodenya otomatis memakai cadangan.

Setiap perubahan harus di-commit dan di-push ke `main` (permintaan tetap dari pemilik).

## Tes

Butuh Node.js, Playwright (Chromium), dan Python dengan Pillow. Jalankan dari folder `tests/`. Hasil screenshot masuk ke `tests/out/` (diabaikan git).

```
npm install
npx playwright install chromium
node tests/flow.js hp        # alur pengguna baru di HP sampai sertifikat (atau: lap)
node tests/nav.js            # tombol kembali/maju browser dan pencarian menu
node tests/keyboard.js       # 17 cek keyboard di laptop
node tests/keyboard-hp.js    # 17 cek keyboard di HP
node tests/sweep.js lap      # buka semua layar dan klik semua tombol (lap, hp, tab, hpS, lapS, rail, tabL)
node tests/backup.js         # cadangan progres, tampilan cetak, fallback video
node tests/tester-hint.js    # petunjuk penguji dan Mode pratinjau
node tests/shots.js base hp,lap   # screenshot deterministik untuk perbandingan piksel
python tests/compare.py tests/out/base tests/out/baru
```

Temuan sweep yang memang bukan masalah: `vbadge`, tumpang tindih `.pf` 0px, dan overlay buku layar penuh.

Sebelum push: semua tes di atas lolos tanpa error di HP dan laptop.
