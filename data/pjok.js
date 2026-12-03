(() => {
const m = mapel("pjok", { nama: "PJOK", ikon: "⚽", warna: "#0891b2" });
const teks = t => `<div class="teks">${t}</div>`;

/* Gambar orang lidi sederhana untuk soal bergambar */
function orang(pose) {
  const s = 'stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"';
  const lantai = '<line x1="10" y1="100" x2="230" y2="100" stroke="#94a3b8" stroke-width="3"/>';
  const kepala = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#fcd9b6" stroke="#1e293b" stroke-width="3"/>`;
  const garis = pts => `<polyline points="${pts}" ${s}/>`;
  const P = {
    pushup: kepala(44, 50) + garis("58,58 130,72 196,92") + garis("62,60 64,98") + garis("70,62 74,98"),
    situp: kepala(62, 50) + garis("74,62 104,96 140,70 166,98") + garis("78,66 112,78"),
    lentuk: garis("66,95 192,95 194,82") + garis("66,94 138,80") + kepala(152, 74) + garis("134,82 190,86"),
    squat: kepala(100, 22) + garis("100,34 92,66") + garis("92,66 126,66 120,96 134,96") + garis("98,42 142,44"),
    lompat: kepala(110, 16) + garis("110,28 112,56 98,72") + garis("112,56 130,70") + garis("110,36 88,26") + garis("110,36 134,26") + '<rect x="80" y="84" width="70" height="14" fill="#a16207"/>',
  }[pose];
  return `<svg class="gbr" width="240" height="110" viewBox="0 0 240 110" role="img" aria-label="gambar gerakan ${pose}">${lantai}${P}</svg>`;
}

/* ================= RANGKUMAN ================= */
m.bab("bola", "Permainan Bola Besar dan Bola Kecil", `
<table><tr><th>Bola besar</th><th>Bola kecil</th></tr>
<tr><td>sepak bola, bola voli, bola basket, futsal</td><td><b>kasti</b>, tenis meja, rounders, bisbol</td></tr></table>
<h3>Sepak bola</h3><ul>
<li><b>Menendang</b> bola ke arah gawang untuk mencetak gol disebut <b>menembak (shooting)</b>. Tendangan keras memakai <b>punggung kaki</b>, operan pendek memakai <b>kaki bagian dalam</b>.</li>
<li><b>Menghentikan dan menguasai bola</b> disebut <b>menghentikan bola (stopping/mengontrol)</b>, bisa dengan telapak kaki, kaki bagian dalam, paha, atau dada.</li>
<li>Menggiring bola = <b>dribbling</b>.</li></ul>
<h3>Kasti</h3><p>Teknik dasar: melempar, menangkap, memukul, berlari. Melempar bola kepada teman satu regu (mengoper) bisa dengan <b>lemparan mendatar</b>, <b>lemparan melambung</b>, dan <b>lemparan menyusur tanah</b>.</p>
<h3>Bola voli dan bola voli mini</h3><ul>
<li>Teknik passing: <b>passing bawah</b> dan <b>passing atas</b>.</li>
<li><b>Servis</b> adalah pukulan pertama untuk <b>memulai/mengawali permainan</b>, dilakukan dari belakang garis lapangan agar bola melewati net. Pemula biasanya memakai <b>servis bawah</b>.</li>
<li>Pembatas kedua wilayah permainan adalah <b>net (jaring)</b>.</li>
<li>Bola voli mini dimainkan dua regu, setiap regu <b>4 orang</b>. Bola voli biasa 6 orang.</li></ul>
<h3>Bola basket</h3><p>Pemain harus <b>saling bekerja sama</b> (mengoper, menjaga, membantu teman) agar bisa mencetak angka dan menang.</p>`);

m.bab("gerak", "Gerak Lokomotor, Nonlokomotor, dan Melempar", `
<table><tr><th>Gerak lokomotor</th><th>Gerak nonlokomotor</th></tr>
<tr><td>Gerak yang membuat tubuh <b>berpindah tempat</b>: berjalan, berlari, melompat, meloncat, merangkak.</td>
<td>Gerak yang dilakukan <b>tanpa berpindah tempat</b>: memutar pinggang, mengayun lengan, membungkuk, menekuk lutut, melompat di tempat.</td></tr></table>
<p><b>Gerak manipulatif</b> = gerak memainkan benda, misalnya melempar, menangkap, menendang, memantulkan bola.</p>
<h3>Melempar jauh</h3><p>Agar lemparan mencapai jarak jauh, gunakan <b>satu tangan yang paling kuat</b> (biasanya tangan kanan). Lengan diayun <b>dari belakang kepala</b>, badan condong ke belakang, lalu bola dilepas ke depan atas sambil melangkahkan kaki.</p>`);

m.bab("atletik", "Atletik dan Lari Estafet", `
<p><b>Atletik</b> adalah cabang olahraga yang mencakup gerakan <b>jalan, lari, lompat, dan lempar</b>. Atletik disebut “ibu dari semua cabang olahraga”.</p>
<h3>Lari jarak pendek</h3><p>Lari jarak pendek disebut juga <b>sprint</b> (lari cepat), misalnya 60 m dan 100 m. Manfaatnya melatih <b>kecepatan</b>, kekuatan otot kaki, dan kesehatan jantung serta paru-paru.</p>
<h3>Lari estafet</h3><p>Lari sambung yang dilakukan <b>beregu</b> (biasanya 4 orang) dengan memberikan <b>tongkat estafet</b> kepada pelari berikutnya. Lari estafet membutuhkan <b>kerja sama dan kekompakan</b>: jika satu pelari lambat atau tongkat jatuh saat serah terima, seluruh regu bisa kalah.</p>`);

m.bab("senam", "Senam Irama", `
<p><b>Senam irama</b> adalah senam yang gerakannya mengikuti <b>irama/ketukan</b> dan diiringi <b>musik atau lagu</b>.</p>
<ul><li>Musik membuat gerakan lebih <b>teratur, indah, dan bersemangat</b>.</li><li>Unsur senam irama: <b>kelentukan, keluwesan, dan ketepatan dengan irama</b>.</li><li>Contoh gerakan: langkah biasa, langkah rapat, ayunan lengan, tepuk tangan.</li></ul>`);

m.bab("kebugaran", "Kebugaran Jasmani", `
<p><b>Kebugaran jasmani</b> adalah kemampuan tubuh melakukan kegiatan sehari-hari tanpa merasa lelah berlebihan.</p>
<table><tr><th>Unsur</th><th>Arti</th><th>Contoh latihan</th></tr>
<tr><td><b>Kekuatan otot</b></td><td>kemampuan otot menahan beban</td><td><b>Kaki</b>: squat (jongkok berdiri), lompat-lompat, naik turun tangga, melompati balok. <b>Tangan/lengan</b>: <b>push-up</b>, bergantung, mengangkat beban ringan. <b>Perut</b>: <b>sit-up</b>.</td></tr>
<tr><td><b>Daya tahan</b></td><td>kemampuan tubuh melakukan aktivitas <b>dalam waktu lama tanpa cepat lelah</b></td><td>lari jarak jauh, bersepeda, lompat tali lama</td></tr>
<tr><td><b>Kelincahan</b></td><td>kemampuan mengubah arah dengan cepat</td><td><b>lari zig-zag</b>, lari bolak-balik (shuttle run)</td></tr>
<tr><td><b>Kelentukan</b></td><td>kemampuan tubuh meregang dan melentur</td><td>duduk meraih ujung kaki (<b>sit and reach</b>), membungkuk menyentuh ujung kaki, kayang</td></tr></table>
<div class="gbr-row"><figure>${orang("pushup")}<figcaption>push-up → otot lengan</figcaption></figure><figure>${orang("situp")}<figcaption>sit-up → otot perut</figcaption></figure><figure>${orang("lentuk")}<figcaption>meraih ujung kaki → kelentukan</figcaption></figure><figure>${orang("squat")}<figcaption>squat → otot kaki</figcaption></figure></div>
<h3>Mengapa harus olahraga teratur?</h3><ul><li>Tubuh menjadi <b>sehat, kuat, dan bugar</b>, tidak mudah sakit.</li><li>Jantung dan paru-paru bekerja lebih baik.</li><li>Pikiran segar sehingga semangat belajar.</li></ul>`);

m.bab("pemanasan", "Pemanasan, Pendinginan, dan Hidup Sehat", `
<h3>Pemanasan</h3><p><b>Pemanasan</b> (warming up) adalah gerakan <b>persiapan sebelum berolahraga</b>.</p>
<ul><li>Manfaat: menyiapkan otot dan sendi, menaikkan suhu tubuh, dan <b>mencegah cedera</b>.</li>
<li>Cara yang benar: dimulai dari gerakan <b>ringan</b> lalu bertahap ke yang lebih berat, biasanya <b>dari kepala ke kaki</b> (kepala, bahu, lengan, pinggang, lutut, pergelangan kaki), lalu jalan atau lari kecil.</li></ul>
<h3>Pendinginan</h3><p><b>Pendinginan</b> (cooling down) dilakukan <b>setelah berolahraga</b>, berupa <b>peregangan ringan</b>, jalan santai, dan menarik napas dalam. Tujuannya agar tubuh <b>kembali rileks</b>, detak jantung kembali normal, dan otot tidak kaku atau pegal.</p>
<h3>Hidup sehat</h3><ul><li>Saat dan setelah olahraga, minumlah <b>air putih</b> agar tubuh tidak kekurangan cairan.</li><li>Hindari minuman bersoda atau terlalu manis saat berolahraga.</li></ul>`);

m.bab("tradisional", "Permainan Tradisional, Kerja Sama, dan Peraturan", `
<p><b>Bakiak</b> (terompah panjang) adalah permainan tradisional yang dimainkan beregu dengan memakai sepasang papan panjang bersama-sama. Agar bisa berjalan cepat, pemain harus <b>kompak, bekerja sama, dan saling berkomunikasi</b> (misalnya menghitung “kiri–kanan” bersama).</p>
<p>Permainan tradisional lain: egrang, gobak sodor, balap karung, tarik tambang, lompat tali.</p>
<h3>Menaati peraturan</h3><ul><li>Agar permainan berjalan <b>tertib, adil, dan aman</b>.</li><li>Mencegah pertengkaran dan cedera.</li><li>Melatih sikap <b>sportif dan jujur</b>: menerima kekalahan dan tidak curang.</li></ul>`);

/* ================= PILIHAN GANDA ================= */
m.pg("A1","bola","Permainan berikut yang termasuk permainan bola kecil adalah ….",["kasti","sepak bola","bola voli","bola basket"],"Kasti memakai bola kecil. Sepak bola, voli, dan basket memakai bola besar.");
m.pg("A1","bola","Permainan bola besar ditunjukkan oleh ….",["sepak bola","kasti","tenis meja","rounders"],"Sepak bola memakai bola besar.");
m.pg("A1","bola","Kasti dan tenis meja termasuk permainan ….",["bola kecil","bola besar","atletik","senam"],"Bola yang dipakai kecil.");
m.pg("A2","bola","Teknik menendang bola ke arah gawang untuk mencetak gol disebut ….",["menembak (shooting)","menggiring (dribbling)","menyundul","menghentikan bola"],"Shooting = menendang ke gawang.");
m.pg("A2","bola","Agar tendangan ke gawang keras dan jauh, bagian kaki yang digunakan adalah ….",["punggung kaki","tumit","ujung jari kaki","telapak kaki"],"Punggung kaki menghasilkan tendangan keras.");
m.pg("A2","bola","Dalam sepak bola, gol terjadi jika ….",["bola masuk ke gawang lawan","bola keluar lapangan","bola dipegang kiper","bola mengenai tiang"],"Gol = bola masuk gawang lawan.");
m.pg("A3","bola","Dalam permainan kasti, teknik melempar bola kepada teman satu regu yang benar adalah ….",["lemparan mendatar, melambung, atau menyusur tanah","menendang bola ke teman","memukul bola dengan tangan","menggiring bola"],"Kasti mengenal lemparan mendatar, melambung, dan menyusur tanah.");
m.pg("A3","bola","Lemparan dalam kasti yang arah bolanya lurus sejajar dengan tanah disebut lemparan ….",["mendatar","melambung","menyusur tanah","memantul"],"Lemparan mendatar.");
m.pg("A3","bola","Melempar bola kepada teman yang jaraknya jauh sebaiknya menggunakan lemparan ….",["melambung","menyusur tanah","pendek","ke bawah"],"Lemparan melambung untuk jarak jauh.");
m.pg("A4","bola","Dua jenis teknik dasar passing dalam permainan bola voli adalah ….",["passing atas dan passing bawah","servis dan smash","dribbling dan shooting","menendang dan menyundul"],"Passing atas dan passing bawah.");
m.pg("A4","bola","Passing bawah dalam bola voli dilakukan dengan ….",["kedua lengan yang dirapatkan","kaki","satu jari","kepala"],"Passing bawah memakai kedua lengan bawah yang dirapatkan.");
m.pg("A4","bola","Passing atas dalam bola voli dilakukan dengan ….",["jari-jari kedua tangan di atas dahi","kedua lengan bawah","telapak kaki","satu kepalan tangan"],"Passing atas memakai jari-jari tangan.");
m.pg("A5","bola","Jumlah pemain dalam satu regu bola voli mini adalah … orang.",["4","6","5","11"],"Bola voli mini: 4 pemain per regu.");
m.pg("A5","bola","Bola voli mini dimainkan oleh dua regu. Setiap regu terdiri atas … pemain.",["4","2","6","8"],"4 pemain.");
m.pg("A5","bola","Perbedaan jumlah pemain bola voli mini dan bola voli biasa adalah ….",["voli mini 4 orang, voli biasa 6 orang","voli mini 6 orang, voli biasa 4 orang","keduanya 6 orang","keduanya 11 orang"],"Voli mini 4, voli biasa 6.");
m.pg("A6","bola","Pukulan pertama untuk memulai permainan bola voli disebut ….",["servis","smash","passing","block"],"Servis mengawali permainan.");
m.pg("A6","bola","Servis dalam bola voli berfungsi untuk ….",["mengawali permainan","menghentikan permainan","mengganti pemain","membendung serangan"],"Servis = gerakan awal permainan.");
m.pg("A6","bola","Servis yang mudah dilakukan oleh pemula adalah servis ….",["bawah","atas","lompat","samping kiri"],"Servis bawah paling mudah.");
m.pg("A7","gerak","Agar lemparan mencapai jarak yang jauh, sebaiknya bola dilempar dengan ….",["satu tangan terkuat yang diayun dari belakang kepala","dua tangan dari depan dada","tangan yang lemah","tangan lurus ke bawah"],"Gunakan tangan terkuat dengan ayunan dari belakang.");
m.pg("A7","gerak","Saat melempar bola agar jauh, posisi tangan sebelum melempar sebaiknya ….",["di belakang kepala","di depan perut","di samping lutut","lurus ke depan"],"Ayunan dari belakang kepala menambah tenaga.");
m.pg("A7","gerak","Rafi biasa menulis dengan tangan kanan. Agar lemparannya jauh, ia sebaiknya melempar dengan ….",["tangan kanan","tangan kiri","kedua tangan dari bawah","kaki"],"Tangan terkuat (dominan) = tangan kanan.");
m.pg("A8","gerak","Gerakan berikut yang termasuk gerak lokomotor adalah ….",["berlari","memutar pinggang","membungkuk","mengayun lengan"],"Berlari membuat tubuh berpindah tempat.");
m.pg("A8","gerak","Berjalan, berlari, dan melompat termasuk gerak ….",["lokomotor","nonlokomotor","manipulatif","diam"],"Gerak berpindah tempat = lokomotor.");
m.pg("A8","gerak","Gerak lokomotor adalah gerak yang ….",["membuat tubuh berpindah tempat","dilakukan tanpa berpindah tempat","memainkan benda","dilakukan sambil tidur"],"Lokomotor = berpindah tempat.");
m.pg("A9","bola","Alat pembatas antara wilayah permainan kedua regu dalam bola voli adalah ….",["net","gawang","ring","garis tengah saja"],"Net (jaring).");
m.pg("A9","bola","Dalam bola voli, bola harus dipukul melewati … agar masuk ke daerah lawan.",["net","ring","gawang","tiang bendera"],"Bola harus melewati net.");
m.pg("A9","bola","Net pada bola voli berfungsi sebagai ….",["pembatas wilayah kedua regu","tempat memasukkan bola","alat memukul bola","tempat duduk wasit"],"Net = pembatas.");
m.pg("A10","gerak","Gerakan yang dilakukan tanpa berpindah tempat adalah ….",["memutar pinggang","berlari","berjalan","meloncat ke depan"],"Memutar pinggang = nonlokomotor.");
m.pg("A10","gerak","Gerak nonlokomotor ditunjukkan oleh ….",["mengayunkan lengan","lari zig-zag","berjalan ke kelas","lompat jauh"],"Mengayun lengan tidak berpindah tempat.");
m.pg("A10","gerak","Melompat di tempat, membungkuk, dan menekuk lutut termasuk gerak ….",["nonlokomotor","lokomotor","manipulatif","atletik"],"Tanpa berpindah tempat = nonlokomotor.");
m.pg("A11","atletik","Istilah lain dari lari jarak pendek adalah ….",["sprint","maraton","jogging","estafet"],"Lari jarak pendek = sprint.");
m.pg("A11","atletik","Lari 60 meter dan 100 meter termasuk lari ….",["jarak pendek (sprint)","jarak jauh","maraton","lintas alam"],"Sprint.");
m.pg("A11","atletik","Sprint adalah lari ….",["cepat jarak pendek","santai jarak jauh","sambung beregu","rintangan"],"Sprint = lari cepat jarak pendek.");
m.pg("A12","bola","Teknik menghentikan dan menguasai bola dalam sepak bola disebut ….",["menghentikan bola (stopping)","menembak","menyundul","melempar ke dalam"],"Stopping/mengontrol bola.");
m.pg("A12","bola","Bagian kaki yang sering digunakan untuk menghentikan bola adalah ….",["telapak kaki atau kaki bagian dalam","tumit","lutut","ujung jari kaki"],"Telapak kaki/kaki bagian dalam.");
m.pg("A12","bola","Menggiring bola dalam sepak bola disebut ….",["dribbling","stopping","shooting","heading"],"Dribbling = menggiring.");
m.pg("A13","senam","Iringan yang digunakan dalam senam irama adalah ….",["musik atau lagu","peluit wasit","suara bel sekolah","tepuk penonton"],"Senam irama diiringi musik/lagu.");
m.pg("A13","senam","Senam yang gerakannya mengikuti irama musik disebut senam ….",["irama","lantai","ketangkasan","pagi saja"],"Senam irama.");
m.pg("A13","senam","Musik dalam senam irama berguna agar gerakan ….",["teratur dan bersemangat","asal-asalan","lebih lambat","tidak perlu dihafal"],"Musik membuat gerak teratur dan semangat.");
m.pg("A14","kebugaran",`${orang("lompat")}Gerakan melompati balok seperti gambar di atas melatih kekuatan otot ….`,["kaki","leher","jari tangan","perut saja"],"Melompat melatih otot kaki (tungkai).");
m.pg("A14","kebugaran","Latihan melompati balok berulang-ulang terutama melatih ….",["kekuatan otot kaki","kelentukan leher","otot jari","daya ingat"],"Otot kaki.");
m.pg("A14","kebugaran","Bagian tubuh yang paling banyak bekerja saat melompati rintangan adalah ….",["otot kaki/tungkai","otot wajah","otot leher","otot jari tangan"],"Otot tungkai.");
m.pg("A15","kebugaran","Lari zig-zag adalah bentuk latihan untuk meningkatkan ….",["kelincahan","kelentukan","kekuatan otot lengan","daya ingat"],"Lari zig-zag melatih kelincahan.");
m.pg("A15","kebugaran","Agar tubuh lincah dan cepat mengubah arah, latihan yang tepat adalah ….",["lari zig-zag","push-up","sit-up","duduk meraih ujung kaki"],"Lari zig-zag.");
m.pg("A15","kebugaran","Lari berkelok-kelok melewati deretan kerucut (cone) disebut lari ….",["zig-zag","estafet","maraton","sprint lurus"],"Lari zig-zag.");
m.pg("A16","tradisional","Permainan tradisional yang paling mengutamakan kerja sama dan kekompakan adalah ….",["bakiak","kelereng sendirian","layang-layang sendirian","yoyo"],"Bakiak dimainkan bersama dalam satu papan.");
m.pg("A16","tradisional","Agar regu bakiak dapat berjalan cepat, pemain harus ….",["kompak dan bekerja sama","berjalan sendiri-sendiri","saling mendahului","diam saja"],"Kompak dan bekerja sama.");
m.pg("A16","tradisional","Saat bermain bakiak, pemain menghitung “kiri, kanan” bersama-sama agar ….",["langkah kakinya kompak","cepat lelah","bakiaknya patah","lawan bingung"],"Supaya langkah kompak.");
m.pg("A17","kebugaran","Daya tahan tubuh adalah kemampuan tubuh untuk ….",["melakukan aktivitas dalam waktu lama tanpa cepat lelah","mengubah arah dengan cepat","melenturkan tubuh","mengangkat beban berat sekali saja"],"Daya tahan = tahan lama, tidak cepat lelah.");
m.pg("A17","kebugaran","Latihan yang baik untuk meningkatkan daya tahan tubuh adalah ….",["lari jarak jauh secara teratur","tidur siang","duduk lama menonton TV","bermain gim"],"Lari jarak jauh melatih daya tahan.");
m.pg("A17","kebugaran","Andi bisa bermain sepak bola dari awal sampai akhir tanpa kelelahan. Andi memiliki … yang baik.",["daya tahan","kelentukan","kelincahan saja","kekuatan jari"],"Daya tahan.");
m.pg("A18","kebugaran",`${orang("lentuk")}Gerakan pada gambar dapat melatih ….`,["kelentukan tubuh","kekuatan otot lengan","kecepatan lari","daya tahan jantung"],"Duduk meraih ujung kaki (sit and reach) melatih kelentukan.");
m.pg("A18","kebugaran","Gerakan yang dapat melatih kelentukan tubuh adalah ….",["membungkuk menyentuh ujung kaki","lari zig-zag","push-up","melompati balok"],"Kelentukan dilatih dengan peregangan seperti membungkuk.");
m.pg("A18","kebugaran",`Perhatikan gambar-gambar berikut!<div class="gbr-row"><figure>${orang("pushup")}<figcaption>(1)</figcaption></figure><figure>${orang("lentuk")}<figcaption>(2)</figcaption></figure><figure>${orang("squat")}<figcaption>(3)</figcaption></figure></div>Gerakan yang melatih kelentukan tubuh ditunjukkan oleh gambar nomor ….`,["2","1","3","1 dan 3"],"Gambar 2 = duduk meraih ujung kaki (kelentukan).");
m.pg("A19","atletik","Cabang olahraga yang mencakup gerakan berjalan, berlari, melompat, dan melempar adalah ….",["atletik","senam","renang","bulu tangkis"],"Atletik.");
m.pg("A19","atletik","Lari, lompat jauh, dan lempar lembing termasuk cabang olahraga ….",["atletik","permainan bola","senam","bela diri"],"Atletik.");
m.pg("A19","atletik","Atletik sering disebut ibu dari semua cabang olahraga karena ….",["gerakan jalan, lari, lompat, dan lempar ada di banyak olahraga","dimainkan oleh ibu-ibu","paling mudah","tidak membutuhkan tenaga"],"Gerak dasarnya ada di semua olahraga.");
m.pg("A20","kebugaran",`${orang("pushup")}Gerakan pada gambar bermanfaat untuk melatih kekuatan otot ….`,["lengan/tangan","kaki","leher","jari kaki"],"Push-up melatih otot lengan dan dada.");
m.pg("A20","kebugaran",`${orang("situp")}Gerakan pada gambar bermanfaat untuk melatih kekuatan otot ….`,["perut","lengan","leher","betis saja"],"Sit-up melatih otot perut.");
m.pg("A20","kebugaran",`${orang("squat")}Gerakan jongkok-berdiri (squat) pada gambar bermanfaat untuk melatih kekuatan otot ….`,["kaki","lengan","perut","leher"],"Squat melatih otot kaki.");

/* ================= ISIAN ================= */
m.is("B1","pemanasan","Gerakan persiapan sebelum berolahraga untuk menghindari cedera disebut ….",["pemanasan","warming up"],"Pemanasan.");
m.is("B1","pemanasan","Pemanasan dalam bahasa Inggris disebut ….",["warming up","warm up","warmingup"],"Warming up.");
m.is("B1","pemanasan","Pemanasan dilakukan … berolahraga.",["sebelum"],"Sebelum.");
m.is("B2","kebugaran","Contoh latihan untuk meningkatkan kekuatan otot kaki adalah ….",["squat","jongkok berdiri","lompat","naik turun tangga","squat jump","melompat","lompat tali","melompati balok"],"Squat, lompat, naik turun tangga.");
m.is("B2","kebugaran","Gerakan jongkok lalu berdiri berulang-ulang untuk melatih otot kaki disebut ….",["squat","squat jump","jongkok berdiri"],"Squat.");
m.is("B2","kebugaran","Naik turun tangga berulang-ulang melatih kekuatan otot ….",["kaki","tungkai"],"Otot kaki.");
m.is("B3","kebugaran","Contoh latihan untuk meningkatkan kekuatan otot tangan/lengan adalah ….",["push up","push-up","pushup","bergantung","mengangkat beban"],"Push-up.");
m.is("B3","kebugaran","Push-up melatih kekuatan otot ….",["lengan","tangan","lengan dan dada"],"Otot lengan.");
m.is("B3","kebugaran","Sit-up melatih kekuatan otot ….",["perut"],"Otot perut.");
m.is("B4","pemanasan","Gerakan yang dilakukan setelah selesai berolahraga disebut ….",["pendinginan","cooling down","peregangan"],"Pendinginan.");
m.is("B4","pemanasan","Pendinginan dalam bahasa Inggris disebut ….",["cooling down","cool down","coolingdown"],"Cooling down.");
m.is("B4","pemanasan","Pendinginan dilakukan … berolahraga.",["setelah","sesudah"],"Setelah.");
m.is("B5","bola","Dalam permainan bola basket, pemain harus saling … agar dapat mencetak angka.",["bekerja sama","kerja sama","bekerjasama","kerjasama"],"Bekerja sama.");
m.is("B5","bola","Bola basket adalah permainan beregu, sehingga sikap yang paling penting adalah ….",["kerja sama","bekerja sama","kerjasama","kekompakan","kompak"],"Kerja sama.");
m.is("B5","bola","Dalam bola basket, bola dimasukkan ke dalam ….",["ring","keranjang","ring basket"],"Ring/keranjang.");
m.is("B6","kebugaran","Olahraga secara teratur membuat tubuh menjadi sehat dan ….",["bugar","kuat","segar","sehat"],"Bugar.");
m.is("B6","kebugaran","Agar tubuh tetap bugar, kita harus berolahraga secara ….",["teratur","rutin"],"Teratur.");
m.is("B6","kebugaran","Kemampuan tubuh melakukan kegiatan sehari-hari tanpa merasa lelah berlebihan disebut kebugaran ….",["jasmani"],"Kebugaran jasmani.");
m.is("B7","bola","Permainan bola voli diawali dengan gerakan ….",["servis","service"],"Servis.");
m.is("B7","bola","Servis bola voli dilakukan dari belakang garis … lapangan.",["belakang","akhir"],"Garis belakang/akhir.");
m.is("B7","bola","Servis yang bolanya dipukul dari bawah dengan ayunan tangan disebut servis ….",["bawah"],"Servis bawah.");
m.is("B8","pemanasan","Pemanasan yang benar dimulai dari gerakan yang … lalu bertahap ke yang lebih berat.",["ringan"],"Ringan.");
m.is("B8","pemanasan","Gerakan pemanasan biasanya dimulai dari bagian tubuh paling atas, yaitu ….",["kepala","leher"],"Dari kepala ke kaki.");
m.is("B8","pemanasan","Gerakan meregangkan otot saat pemanasan disebut ….",["peregangan","stretching"],"Peregangan.");
m.is("B9","atletik","Lari cepat jarak pendek bermanfaat untuk melatih ….",["kecepatan","kecepatan lari"],"Kecepatan.");
m.is("B9","atletik","Lari cepat jarak pendek disebut juga ….",["sprint"],"Sprint.");
m.is("B9","atletik","Selain kecepatan, sprint juga melatih kekuatan otot ….",["kaki","tungkai"],"Otot kaki.");
m.is("B10","pemanasan","Minuman yang paling baik dikonsumsi ketika berolahraga adalah ….",["air putih","air mineral","air"],"Air putih.");
m.is("B10","pemanasan","Saat berolahraga tubuh banyak berkeringat, maka kita perlu minum … agar tidak kekurangan cairan.",["air putih","air mineral","air"],"Air putih.");
m.is("B10","pemanasan","Kekurangan cairan tubuh disebut ….",["dehidrasi"],"Dehidrasi.");

/* ================= ESAI ================= */
m.ur("C1","atletik","Jelaskan pentingnya kerja sama dan kekompakan setiap anggota regu dalam perlombaan lari estafet!","Lari estafet dilakukan beregu dengan saling memberikan tongkat. Setiap pelari harus kompak saat serah terima tongkat agar tongkat tidak jatuh dan tidak kehilangan waktu. Jika satu anggota tidak bekerja sama, seluruh regu bisa kalah. Jadi kemenangan ditentukan oleh kerja sama semua anggota.",["Lari estafet = beregu dan serah terima tongkat","Kompak agar tongkat tidak jatuh/tidak lambat","Satu anggota memengaruhi hasil regu"]);
m.ur("C1","atletik","Mengapa lari estafet disebut lari beregu? Apa yang harus dilakukan agar regu menang?","Karena lari estafet dilakukan oleh satu regu (biasanya 4 orang) yang berlari bergantian sambil menyerahkan tongkat estafet. Agar menang, setiap anggota harus berlari sungguh-sungguh, kompak, dan berlatih serah terima tongkat dengan baik.",["Berlari bergantian dengan tongkat","Kompak dan latihan serah terima"]);
m.ur("C2","pemanasan","Jelaskan manfaat melakukan pemanasan sebelum memulai aktivitas olahraga!","Pemanasan menyiapkan otot dan sendi agar siap bergerak, menaikkan suhu tubuh dan detak jantung secara bertahap, serta mencegah cedera seperti keseleo atau kram.",["Menyiapkan otot dan sendi","Mencegah cedera"]);
m.ur("C2","pemanasan","Apa akibatnya jika kita langsung berolahraga berat tanpa pemanasan?","Otot dan sendi belum siap sehingga mudah terjadi cedera, misalnya kram, keseleo, atau otot tertarik. Tubuh juga cepat lelah.",["Mudah cedera (kram/keseleo)","Otot belum siap"]);
m.ur("C3","kebugaran","Jelaskan alasan pentingnya membiasakan diri berolahraga secara teratur!","Olahraga teratur membuat tubuh sehat, kuat, dan bugar sehingga tidak mudah sakit. Jantung dan paru-paru bekerja lebih baik, otot menjadi kuat, dan pikiran segar sehingga lebih semangat belajar.",["Tubuh sehat dan bugar","Tidak mudah sakit","Pikiran segar/semangat belajar"]);
m.ur("C3","kebugaran","Tuliskan tiga manfaat olahraga teratur bagi anak sekolah!","1) Tubuh sehat dan tidak mudah sakit.<br>2) Otot dan tulang menjadi kuat.<br>3) Pikiran segar sehingga semangat dan mudah konsentrasi saat belajar.",["Tiga manfaat yang tepat"]);
m.ur("C4","tradisional","Jelaskan pentingnya menaati peraturan dalam permainan olahraga!","Menaati peraturan membuat permainan berjalan tertib, adil, dan aman. Peraturan mencegah pertengkaran dan cedera, serta melatih kita bersikap jujur dan sportif, yaitu mau menerima kekalahan dan tidak curang.",["Tertib dan adil","Mencegah pertengkaran/cedera","Sportif dan jujur"]);
m.ur("C4","tradisional","Apa yang terjadi jika pemain tidak menaati peraturan dalam permainan? Bagaimana sikap pemain yang sportif?","Permainan menjadi kacau, tidak adil, dan bisa terjadi pertengkaran atau cedera. Pemain yang sportif menaati aturan, bermain jujur, menghormati lawan dan wasit, serta mau menerima kekalahan.",["Akibat tidak menaati aturan","Ciri sikap sportif"]);
m.ur("C5","pemanasan","Jelaskan kegiatan yang perlu dilakukan setelah berolahraga untuk membantu tubuh kembali rileks!","Setelah berolahraga kita melakukan pendinginan (cooling down), yaitu peregangan ringan, berjalan santai, dan menarik napas dalam-dalam secara perlahan. Lalu minum air putih secukupnya dan beristirahat. Pendinginan membuat detak jantung kembali normal dan otot tidak kaku.",["Pendinginan: peregangan ringan/jalan santai/tarik napas","Minum air putih dan istirahat","Tujuan: tubuh rileks, jantung normal"]);
m.ur("C5","pemanasan","Sebutkan contoh gerakan pendinginan dan apa manfaatnya!","Contoh: jalan santai, peregangan ringan pada kaki dan lengan, serta menarik napas dalam. Manfaatnya agar tubuh kembali rileks, detak jantung normal kembali, dan otot tidak pegal atau kaku.",["Contoh gerakan pendinginan","Manfaat: rileks, otot tidak kaku"]);
})();
