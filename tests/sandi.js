// Pasang atau ganti PIN Akun pemilik (6 angka). Jalankan di Terminal:  node tests/sandi.js
// Bisa pilih salah satu dari tiga PIN acak yang ditawarkan, atau ketik sendiri.
// PIN-nya tidak disimpan di mana pun. Yang ditulis ke script.js cuma hasil acaknya (PBKDF2-SHA256).
// script.js bisa dilihat siapa saja dan PIN cuma 6 angka, jadi orang yang paham kode bisa menebaknya. Jangan pakai PIN ATM, HP,
// atau dompet digital.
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

// PIN apa pun boleh asal 6 angka (permintaan pemilik)
const cek = (p) => (/^\d{6}$/.test(p) ? '' : 'PIN-nya harus 6 angka.');
const acak = () => String(crypto.randomInt(1000000)).padStart(6, '0');

function berhenti(m) {
  console.log(m);
  process.exit(1);
}
function baca() {
  const s = fs.readFileSync(FILE, 'utf8');
  if ((s.match(new RegExp(BARIS, 'gm')) || []).length != 1) berhenti('Baris "const SANDI" tidak ketemu di script.js.');
  return s;
}

// membaca tombol dari Terminal; f mengembalikan true kalau sudah selesai
function tombol(f) {
  return new Promise((ok) => {
    const i = process.stdin;
    i.setRawMode(true);
    i.setEncoding('utf8');
    i.resume();
    const terima = (d) => {
      const batal = d.includes('\u0003');
      if (!batal && (d[0] == '\u001b' || !f(d))) return; // tombol panah dan sejenisnya diabaikan
      i.off('data', terima);
      i.setRawMode(false);
      i.pause();
      process.stdout.write('\n');
      if (batal) berhenti('Dibatalkan. Tidak ada yang berubah.');
      ok();
    };
    i.on('data', terima);
  });
}

// angka yang diketik diganti bintang supaya tidak kelihatan di layar
async function tanya(teks) {
  let v = '';
  process.stdout.write(teks);
  await tombol((d) => {
    for (const c of d) {
      if (c == '\r' || c == '\n') return true;
      if (c == '\b' || c == '\u007f') {
        if (v) process.stdout.write('\b \b');
        v = v.slice(0, -1);
      } else if (/\d/.test(c) && v.length < 6) {
        v += c;
        process.stdout.write('*');
      }
    }
  });
  return v;
}

// tiga pilihan acak; kosong berarti mau ketik sendiri
async function pilih() {
  for (;;) {
    const p = [acak(), acak(), acak()];
    let t = '';
    console.log(p.map((x, k) => `  ${k + 1}  ${x}`).join('\n') + '\n  4  Ketik sendiri\n  R  Acak lagi\n');
    process.stdout.write('Pilih 1, 2, 3, 4, atau R: ');
    await tombol((d) => {
      t = d.toLowerCase();
      if (!['1', '2', '3', '4', 'r'].includes(t)) return false;
      process.stdout.write(t);
      return true;
    });
    console.log('');
    if (t != 'r') return p[t - 1] || '';
  }
}

async function ketik() {
  console.log('Jangan pakai PIN ATM, HP, atau dompet digital, soalnya PIN ini bisa ditebak orang yang paham kode.\n');
  for (;;) {
    const a = await tanya('PIN baru, 6 angka: '),
      m = cek(a);
    if (m) console.log(m + '\n');
    else if ((await tanya('Ketik sekali lagi: ')) === a) return a;
    else console.log('Dua ketikan tadi tidak sama, ulangi ya.\n');
  }
}

(async () => {
  baca();
  if (hapus) {
    fs.writeFileSync(FILE, baca().replace(BARIS, 'const SANDI = null;'));
    console.log('PIN dihapus. Akun pemilik mati dan menunya tidak tampil lagi.');
    return;
  }
  let pin,
    tampil = true;
  if (process.argv[2] == 'acak') pin = acak();
  else if (process.stdin.isTTY) {
    console.log('\nPIN Akun pemilik FolioKit\n');
    pin = await pilih();
    if (!pin) {
      tampil = false;
      pin = await ketik();
    }
  } else {
    const [a = '', b = ''] = fs.readFileSync(0, 'utf8').split(/\r?\n/);
    if (cek(a)) berhenti(cek(a) + ' Tidak ada yang berubah.');
    if (a !== b) berhenti('Dua ketikan tadi tidak sama. Tidak ada yang berubah.');
    tampil = false;
    pin = a;
  }
  const g = crypto.randomBytes(16).toString('hex');
  const h = crypto.pbkdf2Sync(pin, g, PUTARAN, 32, 'sha256').toString('hex');
  // dibaca ulang tepat sebelum ditulis, supaya perubahan lain di script.js selagi menunggu tidak tertimpa
  fs.writeFileSync(FILE, baca().replace(BARIS, `const SANDI = { g: '${g}', n: ${PUTARAN}, h: '${h}' };`));
  if (tampil) console.log(`PIN-mu:\n\n    ${pin}\n\nSimpan sekarang, soalnya cuma muncul sekali ini. Kalau lupa, jalankan lagi alat ini buat bikin yang baru.`);
  console.log('\nPIN terpasang. Aktif di situs setelah perubahannya di-push ke GitHub.');
})();
