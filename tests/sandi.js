// Pasang atau ganti kata sandi Akun pemilik. Jalankan di Terminal:  node tests/sandi.js
// Bisa pilih salah satu dari tiga kata sandi acak yang ditawarkan, atau ketik sendiri.
// Kata sandinya tidak disimpan di mana pun. Yang ditulis ke script.js cuma hasil acaknya (PBKDF2-SHA256).
// Langsung dibuatkan satu tanpa memilih:  node tests/sandi.js acak
// Mematikan akun pemilik (menunya hilang lagi):  node tests/sandi.js hapus
// Argumen kedua (opsional): file script.js lain, dipakai tests/pemilik.js.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const hapus = process.argv[2] == 'hapus';
const FILE = process.argv[3] || path.resolve(__dirname, '..', 'script.js');
const PUTARAN = 600000;
const BARIS = /^const SANDI = .*;$/m;
// kata yang gampang diingat dan diketik di HP, dipakai untuk kata sandi acak
const KATA =
  'awan bambu batik bintang buku bunga cangkir cermin danau daun delima embun gajah galah gelas gitar gula gunung hujan hutan jagung jahe jambu jendela jeruk kabut kacang kancil kapal kapas kebun kelapa kelinci kemeja kereta kertas kolam kopi kota kuda kunci kuning kursi lampu langit laut layang lemari lilin lonceng madu mangga matahari meja melati menara merah merpati mobil musik nanas naga nasi ombak padi pagar pagi panda pantai papan pasir payung pelangi pena pepaya perahu perak permen pintu piring pisang pohon pulau radio rakit rambutan rantai roti rumah rumput rusa salak salju sawah selimut semangka semut senja sepatu sepeda siput sungai surat taman tangga tebing telaga tenda terong timun tinta tomat topi udang wajan wortel zebra'.split(' ');
const acak = () => {
  const p = new Set();
  while (p.size < 3) p.add(KATA[crypto.randomInt(KATA.length)]);
  return [...p, crypto.randomInt(10, 100)].join('-');
};

function berhenti(m) {
  console.log(m);
  process.exit(1);
}

// ketikan diganti bintang supaya kata sandinya tidak kelihatan di layar
function tanya(teks) {
  return new Promise((ok) => {
    const i = process.stdin;
    let v = '';
    process.stdout.write(teks);
    i.setRawMode(true);
    i.setEncoding('utf8');
    i.resume();
    const f = (d) => {
      if (d[0] == '\u001b') return; // tombol panah dan sejenisnya
      for (const c of d) {
        if (c == '\r' || c == '\n') {
          i.off('data', f);
          i.setRawMode(false);
          i.pause();
          process.stdout.write('\n');
          return ok(v);
        }
        if (c == '\u0003') {
          process.stdout.write('\n');
          berhenti('Dibatalkan. Tidak ada yang berubah.');
        } else if (c == '\b' || c == '\u007f') {
          if (v) {
            v = [...v].slice(0, -1).join('');
            process.stdout.write('\b \b');
          }
        } else if (c >= ' ') {
          v += c;
          process.stdout.write('*');
        }
      }
    };
    i.on('data', f);
  });
}

// menunggu satu tombol yang ada di daftar
function tombol(daftar) {
  return new Promise((ok) => {
    const i = process.stdin;
    i.setRawMode(true);
    i.setEncoding('utf8');
    i.resume();
    const f = (d) => {
      const c = d.toLowerCase();
      if (c != '\u0003' && !daftar.includes(c)) return;
      i.off('data', f);
      i.setRawMode(false);
      i.pause();
      process.stdout.write(c == '\u0003' ? '\n' : c + '\n');
      if (c == '\u0003') berhenti('Dibatalkan. Tidak ada yang berubah.');
      ok(c);
    };
    i.on('data', f);
  });
}

// tiga pilihan acak; kosong berarti mau ketik sendiri
async function pilih() {
  for (;;) {
    const p = [acak(), acak(), acak()];
    console.log(p.map((x, k) => `  ${k + 1}  ${x}`).join('\n') + '\n  4  Ketik sendiri\n  R  Acak lagi\n');
    process.stdout.write('Pilih 1, 2, 3, 4, atau R: ');
    const t = await tombol(['1', '2', '3', '4', 'r']);
    console.log('');
    if (t != 'r') return p[t - 1] || '';
  }
}

(async () => {
  const s = fs.readFileSync(FILE, 'utf8');
  if ((s.match(new RegExp(BARIS, 'gm')) || []).length != 1) berhenti('Baris "const SANDI" tidak ketemu di script.js.');
  if (hapus) {
    fs.writeFileSync(FILE, s.replace(BARIS, 'const SANDI = null;'));
    console.log('Kata sandi dihapus. Akun pemilik mati dan menunya tidak tampil lagi.');
    return;
  }
  let a, b;
  const tty = process.stdin.isTTY;
  if (process.argv[2] == 'acak') a = b = acak();
  else if (tty) {
    console.log('\nKata sandi Akun pemilik FolioKit\n');
    a = b = await pilih();
  }
  const dibuatkan = !!a;
  if (!dibuatkan && tty) {
    console.log('Minimal 8 karakter. Jangan pakai kata sandi akun lain, karena script.js bisa dilihat siapa saja di GitHub.\n');
    a = await tanya('Kata sandi baru : ');
    b = await tanya('Ketik sekali lagi: ');
  } else if (!dibuatkan) [a = '', b = ''] = fs.readFileSync(0, 'utf8').split(/\r?\n/);
  a = a.normalize('NFC').trim();
  if ([...a].length < 8) berhenti('Kata sandinya kurang panjang, minimal 8 karakter. Tidak ada yang berubah.');
  if (a.length > 128) berhenti('Kata sandinya kepanjangan, maksimal 128 karakter. Tidak ada yang berubah.');
  if (a !== b.normalize('NFC').trim()) berhenti('Dua ketikan tadi tidak sama. Tidak ada yang berubah.');
  const g = crypto.randomBytes(16).toString('hex');
  const h = crypto.pbkdf2Sync(a, g, PUTARAN, 32, 'sha256').toString('hex');
  fs.writeFileSync(FILE, s.replace(BARIS, `const SANDI = { g: '${g}', n: ${PUTARAN}, h: '${h}' };`));
  if (dibuatkan) console.log(`Kata sandimu:\n\n    ${a}\n\nSimpan sekarang, soalnya cuma muncul sekali ini. Kalau lupa, jalankan lagi alat ini buat bikin yang baru.`);
  console.log('\nKata sandi terpasang. Aktif di situs setelah perubahannya di-push ke GitHub.');
})();
