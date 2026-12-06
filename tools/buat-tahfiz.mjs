// Membuat data/tahfiz.js dari data Juz 30 (teks mushaf Madinah + terjemahan Kemenag)
// milik proyek jelajah-juz-amma. Semua teks ayat diambil dari data, tidak diketik ulang.
// Jalankan dari folder app:  node tools/buat-tahfiz.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SUMBER = new URL('../../jelajah-juz-amma/data/juz30.json', import.meta.url);
const juz = JSON.parse(readFileSync(SUMBER, 'utf8'));
const S = Object.fromEntries(juz.map(s => [s.no, s]));

// Nama surah mengikuti ejaan kisi-kisi
const NAMA = { 81: 'At-Takwir', 82: 'Al-Infitar', 83: 'Al-Mutaffifin', 84: 'Al-Insyiqaq', 85: 'Al-Buruj', 86: 'At-Tariq',
  90: 'Al-Balad', 93: 'Ad-Duha', 94: 'Al-Insyirah', 95: 'At-Tin', 96: 'Al-‘Alaq', 99: 'Az-Zalzalah', 105: 'Al-Fil', 107: 'Al-Ma’un', 111: 'Al-Lahab' };
const DAFTAR = Object.keys(NAMA).map(Number);

// RNG bertahap agar hasil selalu sama setiap dijalankan
let benih = 20261206;
const acak = () => ((benih = (benih * 1103515245 + 12345) % 2147483648) / 2147483648);
const pilih = (arr, n, kecuali = []) => {
  const sisa = arr.filter(x => !kecuali.includes(x)); const hasil = [];
  while (hasil.length < n && sisa.length) hasil.push(sisa.splice(Math.floor(acak() * sisa.length), 1)[0]);
  return hasil;
};
const angkaAr = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const kata = (s, a) => S[s].ayat[a - 1].kata.map(k => k.ar);
const teksAyat = (s, a) => kata(s, a).join(' ');
const ar = t => `<span class="ar qr">${t}</span>`;
const blok = t => `<span class="ar qr ar-blok">${t}</span>`;
const ayatNo = (s, a) => `${teksAyat(s, a)} ﴿${angkaAr(a)}﴾`;
const arti = (s, a) => S[s].ayat[a - 1].arti;
const bahas = (s, ...as) => as.map(a => `${blok(ayatNo(s, a))}<div class="small muted" style="text-align:center">(${NAMA[s]}: ${a}) ${arti(s, a)}</div>`).join('');

const out = [];
const tulis = (fn, ...args) => out.push(`m.${fn}(${args.map(a => JSON.stringify(a)).join(',')});`);
const unik = arr => arr.filter((x, i) => arr.indexOf(x) === i);

/* ---------- jenis soal pilihan ganda ---------- */
function lanjut(k, s, a) { // tentukan lanjutan ayat a
  const benar = teksAyat(s, a + 1);
  const lain = unik(S[s].ayat.map(x => teksAyat(s, x.n)).filter(t => t !== benar && t !== teksAyat(s, a)));
  tulis('pg', k, String(s), `Lanjutan ayat berikut adalah ….${blok(ayatNo(s, a))}`, [benar, ...pilih(lain, 3)].map(ar), bahas(s, a, a + 1));
}
function sebelum(k, s, a) { // tentukan ayat sebelum ayat a
  const benar = teksAyat(s, a - 1);
  const lain = unik(S[s].ayat.map(x => teksAyat(s, x.n)).filter(t => t !== benar && t !== teksAyat(s, a)));
  tulis('pg', k, String(s), `Ayat sebelum ayat berikut adalah ….${blok(ayatNo(s, a))}`, [benar, ...pilih(lain, 3)].map(ar), bahas(s, a - 1, a));
}
function namaSurat(k, s, a, akhir) {
  const teks = teksAyat(s, a);
  const kandidat = DAFTAR.filter(x => x !== s && !S[x].ayat.some(y => teksAyat(x, y.n) === teks));
  const q = akhir ? `Ayat berikut adalah ayat terakhir dari surat ….` : `Potongan ayat berikut terdapat dalam surat ….`;
  tulis('pg', k, String(s), q + blok(ayatNo(s, a)), [s, ...pilih(kandidat, 3)].map(n => 'Surat ' + NAMA[n]), bahas(s, a) + `<div style="text-align:center">Ayat ini dari <b>Surat ${NAMA[s]}</b> (surat ke-${s}).</div>`);
}
function artiNama(k, s, gaya) {
  const artiLain = unik(DAFTAR.filter(x => x !== s).map(x => S[x].arti)).filter(t => t !== S[s].arti);
  const p = `Surat ${NAMA[s]} artinya <b>${S[s].arti}</b>.`;
  if (gaya === 0) tulis('pg', k, String(s), `Arti nama Surat ${NAMA[s]} adalah ….`, [S[s].arti, ...pilih(artiLain, 3)], p);
  if (gaya === 1) tulis('pg', k, String(s), `Surat ${NAMA[s]} (${ar(S[s].namaAr)}) memiliki arti ….`, [S[s].arti, ...pilih(artiLain, 3)], p);
  if (gaya === 2) {
    const nama = DAFTAR.filter(x => x !== s && S[x].arti !== S[s].arti);
    tulis('pg', k, String(s), `Surat yang namanya berarti “${S[s].arti}” adalah surat ….`, [NAMA[s], ...pilih(nama, 3).map(x => NAMA[x])], p);
  }
}

/* ---------- melengkapi ayat ---------- */
function lengkapi(k, s, a, opsi = {}) {
  const w = kata(s, a); const penuh = opsi.penuh;
  let tampil, benar, lain;
  if (penuh) { // ayat a ditampilkan utuh, lengkapi dengan ayat berikutnya
    tampil = (opsi.prev ? ayatNo(s, a - 1) + ' ' : '') + ayatNo(s, a) + ' ……';
    benar = teksAyat(s, a + 1);
    lain = unik(S[s].ayat.map(x => teksAyat(s, x.n)).filter(t => t !== benar && t !== teksAyat(s, a)));
  } else { // kata terakhir dikosongkan
    tampil = (opsi.prev ? ayatNo(s, a - 1) + ' ' : '') + w.slice(0, -1).join(' ') + ' …… ' + `﴿${angkaAr(a)}﴾`;
    benar = w[w.length - 1];
    lain = unik(S[s].ayat.map(x => { const kk = kata(s, x.n); return kk[kk.length - 1]; })).filter(t => t !== benar);
  }
  const pb = penuh ? bahas(s, ...(opsi.prev ? [a - 1] : []), a, a + 1) : bahas(s, ...(opsi.prev ? [a - 1] : []), a);
  tulis('pg', k, String(s), `Lengkapilah potongan ayat Surat ${NAMA[s]} berikut dengan lafaz yang tepat!${blok(tampil)}`, [benar, ...pilih(lain, 3)].map(ar), pb);
}

/* ---------- menyusun urutan ayat ---------- */
function susun(k, s, mulai) {
  const no = [mulai, mulai + 1, mulai + 2, mulai + 3];
  let acakNo; do { acakNo = pilih(no, 4); } while (acakNo.join() === no.join());
  const huruf = 'ABCD';
  const label = acakNo.map((n, i) => `<div class="row" style="justify-content:flex-end;gap:10px"><span class="ar qr">${teksAyat(s, n)}</span><b>(${huruf[i]})</b></div>`).join('');
  const urutan = no.map(n => huruf[acakNo.indexOf(n)]).join(' – ');
  tulis('ur', k, String(s), `Susunlah potongan ayat Surat ${NAMA[s]} berikut menjadi urutan yang benar! (tulis hurufnya, misalnya A – B – C – D)<div class="teks">${label}</div>`,
    `Urutan yang benar: <b>${urutan}</b>${bahas(s, ...no)}`, [`Urutan huruf: ${urutan}`, `Ayat ${no[0]} sampai ${no[3]} Surat ${NAMA[s]}`], '');
}

/* ---------- rangkuman per surah ---------- */
for (const s of DAFTAR) {
  const su = S[s];
  const isi = `<p><b>Surat ${NAMA[s]}</b> (${ar(su.namaAr)}) adalah surat ke-<b>${s}</b>, terdiri atas <b>${su.ayat.length} ayat</b>. Arti nama surat: <b>${su.arti}</b>.</p>
<table>${su.ayat.map(x => `<tr><td style="width:2.5em">${x.n}</td><td style="text-align:right">${ar(teksAyat(s, x.n))}</td><td>${x.arti}</td></tr>`).join('')}</table>`;
  out.unshift(`m.bab(${JSON.stringify(String(s))},${JSON.stringify(`Surat ${NAMA[s]} (${s})`)},${JSON.stringify(isi)});`);
}
out.reverse(); // bab disusun menurut nomor surah (out.unshift membalik urutan)
const babStart = out.length;

/* ---------- daftar soal sesuai kisi-kisi ---------- */
const lain = (s, n, kecuali, min = 1, maks) => pilih(S[s].ayat.map(x => x.n).filter(x => x >= min && x <= (maks ?? S[s].ayat.length)), n, kecuali);
const lanjut3 = (k, s, a) => { lanjut(k, s, a); for (const b of lain(s, 2, [a], 1, S[s].ayat.length - 1)) lanjut(k, s, b); };
const nama3 = (k, s, a, akhir) => { namaSurat(k, s, a, akhir); if (!akhir) for (const b of lain(s, 2, [a])) namaSurat(k, s, b); else for (const b of lain(s, 2, [a])) namaSurat(k, s, b); };
const arti3 = (k, s) => [0, 1, 2].forEach(g => artiNama(k, s, g));

lanjut3('A1', 83, 22); nama3('A2', 81, 7); lanjut3('A3', 82, 4); arti3('A4', 95); lanjut3('A5', 84, 3);
nama3('A6', 83, 25); lanjut3('A7', 81, 8); arti3('A8', 83); lanjut3('A9', 82, 9); nama3('A10', 84, 7);
nama3('A11', 111, 1); lanjut3('A12', 99, 6); arti3('A13', 99); lanjut3('A14', 83, 3); nama3('A15', 94, 1);
nama3('A16', 107, 1);
namaSurat('A17', 105, 5, true); for (const b of lain(105, 2, [5])) namaSurat('A17', 105, b);
arti3('A18', 84);
sebelum('A19', 95, 2); for (const b of lain(95, 2, [2], 2)) sebelum('A19', 95, b);
lanjut3('A20', 93, 5);

const satuKata = (s, kecuali) => lain(s, 2, kecuali).filter(Boolean);
lengkapi('B1', 83, 2); for (const b of satuKata(83, [2])) lengkapi('B1', 83, b);
lengkapi('B2', 82, 6); for (const b of satuKata(82, [6])) lengkapi('B2', 82, b);
lengkapi('B3', 81, 1, { penuh: true }); for (const b of lain(81, 2, [1], 1, 28)) lengkapi('B3', 81, b, { penuh: true });
lengkapi('B4', 83, 18); for (const b of satuKata(83, [18, 2])) lengkapi('B4', 83, b);
lengkapi('B5', 81, 15, { penuh: true }); for (const b of lain(81, 2, [15, 1], 1, 28)) lengkapi('B5', 81, b, { penuh: true });
lengkapi('B6', 82, 4, { prev: true }); for (const b of lain(82, 2, [4, 6], 2)) lengkapi('B6', 82, b, { prev: true });
lengkapi('B7', 84, 4, { penuh: true, prev: true }); for (const b of lain(84, 2, [4], 2, 24)) lengkapi('B7', 84, b, { penuh: true, prev: true });
lengkapi('B8', 83, 22, { penuh: true }); for (const b of lain(83, 2, [22], 1, 35)) lengkapi('B8', 83, b, { penuh: true });
lengkapi('B9', 96, 14); for (const b of satuKata(96, [14])) lengkapi('B9', 96, b);
lengkapi('B10', 81, 5, { penuh: true }); for (const b of lain(81, 2, [5, 1, 15], 1, 28)) lengkapi('B10', 81, b, { penuh: true });

const susun3 = (k, s) => { const n = S[s].ayat.length; [1, Math.floor((n - 3) / 2), n - 3].forEach(m0 => susun(k, s, m0)); };
susun3('C1', 86); susun3('C2', 85); susun3('C3', 90);

const isi = `/* Dibuat otomatis oleh tools/buat-tahfiz.mjs dari data Juz 30 (teks mushaf Madinah, terjemahan Kemenag). Jangan diedit manual. */
(() => {
const m = mapel("tahfiz", { nama: "Tahfidz", ikon: "🕌", warna: "#047857", jenis: { A: "Pilihan ganda", B: "Melengkapi ayat", C: "Menyusun urutan ayat" } });
${out.join('\n')}
})();
`;
writeFileSync(new URL('../data/tahfiz.js', import.meta.url), isi);
console.log('bab', babStart, 'soal', out.length - babStart);
