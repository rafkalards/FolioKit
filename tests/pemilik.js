// Akun pemilik: PIN yang benar membuka semua bagian, yang salah tetap terkunci, dan data pengguna di perangkat yang sama
// (progres dan foto Studio) tidak ikut berubah. PIN tes di bawah dipasang lewat tests/sandi.js ke salinan script.js,
// jadi script.js yang asli tidak tersentuh. Dijalankan di HP dan laptop sekaligus. Di mesin Safari: tambahkan webkit.
const fs = require('fs');
const http = require('http');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const mesin = require('playwright')[process.argv[2] || 'chromium'];

const ROOT = path.resolve(__dirname, '..');
const TMP = path.join(__dirname, 'out', 'pemilik-' + process.pid);
const VP = { hp: [390, 844, true], lap: [1366, 768, false] };
const PIN = '480613'; // hanya untuk salinan di tes ini
const TIPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png' };
let U = '';

// tiga salinan script.js: /a/ dengan PIN, /b/ setelah PIN-nya diganti, /kosong/ belum ada PIN
function siapkan() {
  fs.mkdirSync(TMP, { recursive: true });
  const alat = path.join(ROOT, 'tests', 'sandi.js');
  for (const [n, arg, isi] of [['a', 'pasang', `${PIN}\n${PIN}\n`], ['b', 'pasang', '123456\n123456\n'], ['kosong', 'hapus', '']]) {
    const f = path.join(TMP, n + '.js');
    fs.copyFileSync(path.join(ROOT, 'script.js'), f);
    execFileSync(process.execPath, [alat, arg, f], { input: isi });
  }
  const a = fs.readFileSync(path.join(TMP, 'a.js'), 'utf8');
  if (a.includes(PIN)) throw new Error('PIN tertulis apa adanya di script.js');
  // PIN yang dibuatkan alat harus sama dengan yang dipasang
  {
    const f = path.join(TMP, 'acak.js');
    fs.copyFileSync(path.join(ROOT, 'script.js'), f);
    const v = (/^ {4}(\S+)$/m.exec(execFileSync(process.execPath, [alat, 'acak', f], { encoding: 'utf8' })) || [])[1] || '',
      [, g, n, h] = /const SANDI = \{ g: '(\w+)', n: (\d+), h: '(\w+)' \};/.exec(fs.readFileSync(f, 'utf8'));
    if (!/^\d{6}$/.test(v) || crypto.pbkdf2Sync(v, g, +n, 32, 'sha256').toString('hex') != h) throw new Error('PIN acak tidak cocok dengan yang dipasang');
  }
  for (const isi of ['48061\n48061\n', '48o613\n48o613\n', '480613\n480614\n', '\n\n']) {
    let gagal = false;
    try {
      execFileSync(process.execPath, [alat, 'pasang', path.join(TMP, 'a.js')], { input: isi });
    } catch (e) {
      gagal = true;
    }
    if (!gagal || fs.readFileSync(path.join(TMP, 'a.js'), 'utf8') !== a) throw new Error('alat PIN menerima isian yang salah: ' + JSON.stringify(isi));
  }
}

function server() {
  const srv = http.createServer((q, r) => {
    const [, versi, sisa] = /^\/(a|b|kosong)\/([^?]*)/.exec(decodeURIComponent(q.url)) || [];
    const f = !versi ? '' : sisa == 'script.js' ? path.join(TMP, versi + '.js') : path.join(ROOT, sisa || 'index.html');
    fs.readFile(f, (e, d) => {
      r.writeHead(e ? 404 : 200, { 'Content-Type': TIPE[path.extname(f)] || 'application/octet-stream' });
      r.end(e ? '' : d);
    });
  });
  return new Promise((ok) => srv.listen(0, () => ((U = `http://localhost:${srv.address().port}/`), ok(srv))));
}

const siap = (p, k) => p.waitForFunction((x) => typeof PMK == 'boolean' && (x == null || PMK == x) && !document.getElementById('splash'), k, { timeout: 25000 });
async function buka(c, url, k) {
  const p = await c.newPage();
  p.on('pageerror', (e) => c.errs.push(e.message));
  await p.goto(url, { waitUntil: 'load' });
  await siap(p, k);
  await p.evaluate(() => IMGREADY);
  return p;
}

async function jalan(b, vn) {
  const [w, h, m] = VP[vn];
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m, reducedMotion: 'reduce', serviceWorkers: 'block' });
  c.errs = [];
  c.setDefaultTimeout(12000);
  const gagal = [];
  try {
    await langkah(c, m, gagal);
  } catch (e) {
    gagal.push('berhenti di tengah: ' + e.message.replace(/\x1b\[\d+m/g, '').split('\n').slice(0, 4).join(' | '));
  }
  await c.close();
  console.log(vn, 'gagal:', gagal.length ? gagal : 'tidak ada', '| error:', c.errs.length ? c.errs : 'tidak ada');
  return gagal.length + c.errs.length;
}

async function langkah(c, m, gagal) {
  const cek = (n, ok) => ok || gagal.push(n);
  const ada = (p, s) => p.evaluate((x) => [...document.querySelectorAll(x)].some((e) => e.offsetParent), s);
  const menu = async (p, t) => {
    if (m) await p.click('.tmenu');
    await p.click(m ? `#mlist0 .mi:has(b:text-is("${t}"))` : `.side .sit:has(.stx:text-is("${t}"))`);
  };
  const fotoBaru = (p) =>
    p.evaluate(async () => {
      const k = document.createElement('canvas');
      k.width = k.height = 8;
      cvD();
      S.cv.up.push({ s: k.toDataURL('image/png'), w: 8, h: 8 });
      await imgMove();
      save();
      return S.cv.up[S.cv.up.length - 1].s;
    });

  // 1. belum ada PIN: menunya tidak tampil sama sekali
  let p = await buka(c, U + 'kosong/', false);
  await p.evaluate(() => (Object.assign(S, { started: 1, name: 'Dina', iv: 1, tour: { home: 1, materi: 1 }, pre: { done: 1, sc: 50, skip: 0 }, md: { 0: 1, 1: 1 } }), save(), go('home')));
  if (m) await p.click('.tmenu');
  cek('tanpa PIN: menu tidak tampil', !(await p.evaluate(() => document.querySelector('[data-k=owner]') || document.querySelector('#sh').textContent.includes('Akun pemilik'))));
  await p.close();

  // 2. pengguna biasa dengan progres dan satu foto Studio, juga lewat alamat ?pemilik
  p = await buka(c, U + 'a/?pemilik', false);
  cek('pengguna harus terkunci', await p.evaluate(() => !ROLE.owner && !prv() && !!lock('akt') && !!lock('materi', 3)));
  cek('pengguna tanpa tanda pemilik', !(await ada(p, '#owt, .stag')));
  const foto = await fotoBaru(p);
  const asli = await p.evaluate(() => localStorage.getItem('pdc_v10:guest'));
  cek('foto pengguna masuk IndexedDB', /^idb:/.test(foto));

  // 3. form PIN: kosong, kurang, salah, lalu benar (dikirim dengan Enter)
  await p.evaluate(() => go('home'));
  await menu(p, 'Akun pemilik');
  await p.click('#sh [type=submit]');
  cek('isian kosong ditolak', /belum diisi/.test(await p.textContent('#pmkH')));
  cek('papan angka di HP', (await p.getAttribute('#pmkI', 'inputmode')) == 'numeric');
  await p.locator('#pmkI').pressSequentially('9a5 1');
  cek('selain angka diabaikan', (await p.inputValue('#pmkI')) == '951');
  await p.click('#sh [type=submit]');
  cek('PIN kurang ditolak', /kurang 3 lagi/.test(await p.textContent('#pmkH')));
  await p.fill('#pmkI', '951 37456');
  cek('paling banyak 6 angka', (await p.inputValue('#pmkI')) == '951374');
  cek('pesan hilang saat mengetik lagi', (await p.textContent('#pmkH')) == '');
  await p.click('#sh [type=submit]');
  await p.waitForFunction(() => /salah/.test(document.getElementById('pmkH').textContent), null, { timeout: 15000 });
  cek('salah PIN: tetap terkunci', await p.evaluate(() => !PMK && !!lock('akt') && !localStorage.getItem('pdc_pmk') && document.activeElement.id == 'pmkI'));
  await p.click('.pmkw .ib');
  cek('tombol lihat PIN', (await p.getAttribute('#pmkI', 'type')) == 'text');
  await p.click('.pmkw .ib');
  cek('tombol sembunyikan PIN', (await p.getAttribute('#pmkI', 'type')) == 'password');
  await p.fill('#pmkI', PIN);
  await p.press('#pmkI', 'Enter');
  await siap(p, true);
  await p.waitForFunction(() => cur.r == 'home' && document.getElementById('toast').classList.contains('on'), null, { timeout: 8000 });
  cek('kabar setelah masuk', /masuk sebagai pemilik/.test(await p.textContent('#toast')));
  cek('masuk: semua terbuka, data terpisah', await p.evaluate(() => UID == 'pemilik' && prv() && !lock('refleksi') && !lock('materi', 7) && mN() == 0 && S.name == 'Pemilik'));
  cek('PIN tidak tersimpan', await p.evaluate((k) => !JSON.stringify([{ ...localStorage }, { ...sessionStorage }]).includes(k), PIN));
  cek('kalimat di Beranda', (await p.textContent('.hello .lead')) == 'Akun pemilik, semua bagian udah kebuka.');
  cek('tanda Pemilik', await ada(p, m ? '#owt' : '.stag'));
  cek('Beranda tanpa gembok', !(await ada(p, '.stg.lock, .sit.lk')));

  // 4. semua bagian dibuka lewat menu, bukan lewat go()
  for (const [t, r] of [['Pre-test', 'pre'], ['Materi', 'materi'], ['Peta konsep', 'konsep'], ['Aktivitas', 'akt'], ['Praktik', 'praktik'], ['Post-test', 'evaluasi'], ['Refleksi', 'refleksi'], ['Rapor', 'rapor'], ['Beranda', 'home']]) {
    await menu(p, t);
    await p.waitForFunction((x) => cur.r == x, r, { timeout: 6000 }).catch(() => gagal.push('menu ' + t + ' tidak terbuka'));
  }

  // 5. delapan materi: slide bisa dilewati sampai habis tanpa menjawab evaluasi formatif, lalu diselesaikan
  for (let i = 0; i < 8; i++) {
    await p.evaluate((k) => go('materi', k), i);
    const n = await p.evaluate(() => document.getElementById('slt').children.length);
    for (let k = 1; k < n; k++) await p.click('#sln:not([disabled])', { timeout: 6000 });
    cek(`materi ${i + 1} sampai slide terakhir`, await p.evaluate((x) => SL.k == x - 1, n));
  }
  await p.evaluate(() => (setMode('list'), go('materi', 3)));
  await p.click('.pane .pf .btn:has-text("Sudah paham")');
  await p.waitForFunction(() => S.md[3] && cur.r == 'materi' && cur.i == 4, null, { timeout: 6000 }).catch(() => gagal.push('mode Ringkasan tidak bisa diselesaikan'));

  // 6. tujuh aktivitas berurutan tanpa mengerjakan, sampai praktik
  await p.evaluate(() => go('a1'));
  for (let j = 1; j <= 7; j++) {
    cek('aktivitas ' + j, await p.evaluate((x) => cur.r == 'a' + x, j));
    await p.click('#anx:not([disabled])', { timeout: 6000 });
  }
  cek('lanjut ke praktik', await p.evaluate(() => cur.r == 'praktik'));

  // 7. sertifikat tampil sebagai contoh
  await p.evaluate(() => sheet('cert'));
  await p.waitForFunction(() => (document.getElementById('crti') || {}).naturalWidth == 1600, null, { timeout: 10000 }).catch(() => gagal.push('contoh sertifikat tidak tampil'));
  cek('sertifikat ditandai contoh', /contoh/i.test(await p.textContent('#shb')) && (await p.evaluate(() => !certOk())));
  await p.evaluate(() => closeSh());

  // 8. mulai dari awal: hanya data akun pemilik yang hilang, dan tetap masuk. Begitu juga setelah dimuat ulang
  await p.evaluate(() => doReset());
  cek('setelah mulai dari awal tetap masuk', await p.evaluate(() => UID == 'pemilik' && prv() && mN() == 0 && !lock('refleksi') && S.name == 'Pemilik'));
  await fotoBaru(p);
  await p.reload({ waitUntil: 'load' });
  await siap(p, true).catch(() => gagal.push('keluar sendiri setelah dimuat ulang'));

  // 9. PIN diganti: yang masuk dengan PIN lama otomatis keluar
  const p2 = await buka(c, U + 'b/');
  cek('ganti PIN: otomatis keluar', await p2.evaluate(() => !PMK && UID == 'guest' && !!lock('akt')));
  await p2.close();

  // 10. keluar lewat tanda Pemilik: kembali ke pengguna, progres, kunci, dan foto masih sama persis
  await p.evaluate(() => go('home'));
  await p.click(m ? '#owt' : '.stag');
  await p.click('#sh .btn:has-text("Keluar")');
  await siap(p, false);
  await p.waitForFunction(() => document.getElementById('toast').classList.contains('on'), null, { timeout: 8000 });
  cek('kabar setelah keluar', /keluar/.test(await p.textContent('#toast')));
  await p.evaluate(() => IMGREADY);
  const akhir = await p.evaluate((f) => ({ raw: localStorage.getItem('pdc_v10:guest'), foto: /^data:image\//.test(cvSrc(f)), kunci: !!lock('akt') && !lock('materi', 2) && !!lock('materi', 3), nama: S.name }), foto);
  cek('progres pengguna berubah', akhir.raw == asli && akhir.nama == 'Dina');
  cek('foto pengguna hilang', akhir.foto);
  cek('kunci pengguna berubah', akhir.kunci);
  cek('tanda Pemilik hilang', !(await ada(p, '#owt, .stag')));
}

(async () => {
  siapkan();
  const srv = await server(),
    b = await mesin.launch();
  const n = await Promise.all(Object.keys(VP).map((v) => jalan(b, v)));
  await b.close();
  srv.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  process.exit(n.some(Boolean) ? 1 : 0);
})().catch((e) => {
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('error:', e.message.split('\n').slice(0, 4).join(' | '));
  process.exit(1);
});
