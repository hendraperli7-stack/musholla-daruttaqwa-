
// Musholla Daruttaqwa - Cloudflare Worker
const HTML = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Musholla Daruttaqwa</title>
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#0d4a33">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Daruttaqwa">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;700&family=Plus+Jakarta+Sans:wght@400;600;700&family=Amiri:wght@700&display=swap" rel="stylesheet">
<style>
/* VOICE: tenang, rapi, resmi seperti papan pengumuman musholla
   IDEA: papan struktur organisasi dan buku kas yang digantung di serambi musholla
   PICTURE: musholla berkubah di tepi sungai Basirih saat senja
   COLOUR and TYPE: hijau tua, pasir, aksen emas; Reem Kufi + Plus Jakarta Sans
   LAYOUT: kepala bergambar, tab, bagan bertingkat, buku kas dengan bukti foto */
:root{color-scheme:light dark;
--bg:light-dark(#f6f1e6,#0c1d17);--card:light-dark(#fffdf8,#13291f);--ink:light-dark(#1b2a22,#eef0e6);
--mut:light-dark(#5d6b62,#a9b8ad);--line:light-dark(#d9ceb6,#2a4636);--hj:#0d4a33;--hj2:#14694a;
--hjt:light-dark(#14694a,#7fd1a8);--em:#c99a2e;--em2:light-dark(#8a6514,#e2b955);
--in:light-dark(#11734b,#6fd6a2);--out:light-dark(#b23a2b,#f08f80)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Plus Jakarta Sans",system-ui,sans-serif;overflow-x:clip}
.band{padding:clamp(28px,4vw,64px) max(5vw,16px)}
.wrap{max-width:1240px;margin:0 auto}
.scroll{overflow-x:auto}.scroll a{flex:none}
h1,h2,h3{font-family:"Reem Kufi",sans-serif;line-height:1.05;text-wrap:balance;margin:0}
header{background:var(--hj);color:#f6f1e6}
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:32px;align-items:center}
.ar{font-family:Amiri,serif;font-size:28px;color:var(--em);margin:0 0 6px}
h1{font-size:clamp(34px,5vw,52px)}
.addr{margin:14px 0 18px;color:#cfe0d3;max-width:44ch}
.mail{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;background:#ffffff14;
 border:1px solid #ffffff30;border-radius:12px;padding:10px 14px}
.mail a{color:#fff;font-weight:600;overflow-wrap:anywhere}
.fig{position:relative;min-height:320px}.fig>svg{position:absolute;inset:0;width:100%;height:100%}
nav.tabs{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
nav .row{display:flex;gap:6px;padding:10px max(5vw,16px);max-width:1240px;margin:0 auto;align-items:center}
nav a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;
 color:var(--ink);text-decoration:none;font-weight:600;font-size:15px;white-space:nowrap}
nav a[aria-current=true]{background:var(--hj);color:#fff}
nav .login{margin-inline-start:auto;flex:none}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--em);outline-offset:2px}
.banner{background:light-dark(#fff4d6,#3a2f12);color:var(--ink);border:1px solid var(--em);border-radius:12px;padding:10px 14px;margin-bottom:20px;font-size:15px}
.adminbar{background:var(--hj2);color:#fff;border-radius:12px;padding:10px 14px;margin-bottom:20px;display:flex;
 gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:15px}
.adminbar button{min-height:36px;background:#ffffff22;color:#fff;border-color:#ffffff55}
.head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:end;margin-bottom:24px}
h2{font-size:clamp(28px,3.6vw,40px)}
.sub{color:var(--mut);margin:8px 0 0;max-width:62ch}
.tools{display:flex;gap:8px;flex-wrap:wrap}
button{font:600 15px "Plus Jakarta Sans",sans-serif;min-height:44px;padding:0 16px;border-radius:10px;
 border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
button.pri{background:var(--hj2);border-color:var(--hj2);color:#fff}
button.del{color:var(--out);min-height:36px;padding:0 12px;font-size:14px}
button:disabled{opacity:.6;cursor:wait}
.tree{display:grid;justify-items:center}
.lvl{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;width:100%}
.stem{width:2px;height:22px;background:var(--em)}
.box{background:var(--card);border:1px solid var(--line);border-top:4px solid var(--hj2);border-radius:12px;padding:12px 14px;width:min(100%,300px)}
.box.top{border-top-color:var(--em)}
.box h3{font-size:18px;color:var(--hjt)}
.box p{margin:2px 0 8px;font-size:13px;color:var(--mut)}
.box ol{margin:0;padding-left:20px;font-weight:600}
.box .kosong{color:var(--mut);font-style:italic;font-size:14px;margin:0}
.box input{width:100%;font:16px "Plus Jakarta Sans",sans-serif;color:var(--ink);background:transparent;border:0;
 border-bottom:1px dashed var(--line);padding:6px 2px;min-height:40px}
.seksi{margin-top:30px;width:100%}
.seksi h4{font:700 15px "Plus Jakarta Sans",sans-serif;color:var(--em2);margin:0 0 12px;text-align:center}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:14px}
.grid .box{width:auto;border-top-color:var(--em2)}
.add{min-height:32px;padding:0 10px;font-size:13px;margin-top:6px;border-style:dashed}
.tugas{margin-top:34px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 20px}
.tugas h4{margin:0 0 8px;font:700 16px "Plus Jakarta Sans",sans-serif}
.tugas ul{margin:0;padding-left:20px;color:var(--mut)}
/* keuangan */
.sum{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr);gap:14px;margin-bottom:22px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px}
.stat.big{background:var(--hj);color:#fff;border-color:var(--hj)}
.stat small{display:block;font-size:14px;color:var(--mut)}
.stat.big small{color:#cfe0d3}
.kasrow{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,180px),1fr));gap:10px;margin-bottom:26px}
.kas{display:grid;gap:2px;text-decoration:none;color:var(--ink);background:var(--card);
 border:1px solid var(--line);border-top:4px solid var(--em2);border-radius:12px;padding:12px 14px}
.kas small{font-size:14px;color:var(--mut);font-weight:600}
.kas b{font:700 20px "Reem Kufi",sans-serif;white-space:nowrap}
.kas span{font-size:13px;color:var(--mut)}
.kas[aria-current=true]{background:var(--hj);border-color:var(--hj);border-top-color:var(--em);color:#fff}
.kas[aria-current=true] small,.kas[aria-current=true] span{color:#cfe0d3}
a.btn{display:inline-flex;align-items:center;font:600 15px "Plus Jakarta Sans",sans-serif;min-height:44px;padding:0 16px;
 border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);text-decoration:none}
.stat b{display:block;font:700 clamp(22px,3vw,30px)/1.15 "Reem Kufi",sans-serif;margin-top:4px;white-space:nowrap}
.stat.big b{font-size:clamp(28px,4.4vw,44px);color:#f6e3a8}
.v-in{color:var(--in)}.v-out{color:var(--out)}
.filt{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;align-items:end}
.filt label{display:grid;gap:4px;font-size:14px;color:var(--mut)}
select,input.f,textarea{font:16px "Plus Jakarta Sans",sans-serif;color:var(--ink);background:var(--card);
 border:1px solid var(--line);border-radius:10px;padding:10px 12px;min-height:44px}
.form{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;margin-bottom:22px;max-width:720px}
.form h3{font-size:22px;margin-bottom:14px}
.form .row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.form label{display:grid;gap:4px;font-size:14px;color:var(--mut);margin-bottom:12px}
.form input[type=file]{width:100%}
.seg{display:flex;gap:0;margin-bottom:12px;border:1px solid var(--line);border-radius:12px;overflow:hidden;width:max-content}
.seg button{border:0;border-radius:0;min-width:130px}
.seg button[aria-pressed=true].m{background:var(--in);color:#fff}
.seg button[aria-pressed=true].k{background:var(--out);color:#fff}
.prev{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.prev img{width:72px;height:72px;object-fit:cover;border-radius:8px;border:1px solid var(--line)}
.list{display:grid;gap:12px}
.item{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--in);border-radius:12px;
 padding:14px 16px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 16px}
.item.keluar{border-left-color:var(--out)}
.item .tgl{font-size:14px;color:var(--mut)}
.item .ur{font-weight:700;font-size:17px}
.item .kat{display:inline-block;font-size:13px;padding:2px 10px;border-radius:999px;background:light-dark(#eee6d2,#20392d);margin-top:4px}
.item .amt{font:700 20px "Reem Kufi",sans-serif;white-space:nowrap;text-align:right}
.item .cat{grid-column:1/-1;color:var(--mut);font-size:15px;margin:4px 0 0}
.item .fotos{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.item .fotos button{padding:0;border:0;min-height:0;background:none;border-radius:8px;overflow:hidden}
.item .fotos img{width:84px;height:84px;object-fit:cover;display:block;border-radius:8px;border:1px solid var(--line)}
.item .act{grid-column:1/-1;display:flex;justify-content:flex-end}
.tbl{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.tbl th,.tbl td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.tbl th{font-size:14px;color:var(--mut);background:light-dark(#efe7d3,#18301f)}
.tbl .r{text-align:right;white-space:nowrap}
.tbl small{color:var(--mut)}
.tbl .kosong{color:var(--mut);font-style:italic;font-size:14px}
button.mini{min-height:36px;padding:0 12px;font-size:14px}
.acts{display:flex;gap:6px;flex-wrap:wrap}
.lock{max-width:560px;margin:0 auto}
@media(max-width:600px){.stack thead{display:none}.stack tr{display:grid;padding:10px 12px;border-bottom:1px solid var(--line)}
 .stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8.5em;text-align:start}
 .stack td::before{content:attr(data-l);float:inline-start;width:8em;margin-inline-start:-8.5em;color:var(--mut);font-size:14px}
 .stack td.r{text-align:start}}
.empty{text-align:center;color:var(--mut);padding:40px 16px;border:1px dashed var(--line);border-radius:14px}
.note{font-size:13px;color:var(--mut);margin-top:14px}
.ov{position:fixed;inset:0;background:#000c;z-index:20;display:none;align-items:center;justify-content:center;padding:16px}
.ov.on{display:flex}
.ov img{max-width:100%;max-height:88vh;border-radius:10px;background:#fff}
.ov .x{position:absolute;top:12px;right:12px;background:#fff;color:#111}
.dlg{background:var(--card);color:var(--ink);border-radius:16px;padding:22px;width:min(100%,380px)}
.dlg h3{font-size:24px;margin-bottom:8px}
.dlg input{width:100%;margin:10px 0}
.dlg .err{color:var(--out);font-size:14px;min-height:20px;margin:0 0 8px}
.pasang{margin-top:14px}
.pasang .pri{background:var(--em);border-color:var(--em);color:#1b2a22}
.langkah{margin:0 0 16px;padding-left:20px;display:grid;gap:10px}
.standalone .pasang{display:none}
footer{background:var(--hj);color:#cfe0d3;text-align:center}
.toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:var(--hj);color:#fff;
 padding:10px 16px;border-radius:10px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:30}
.toast.on{opacity:1}
@media(max-width:700px){.sum{grid-template-columns:1fr 1fr}.sum .big{grid-column:1/-1}}
@media(max-width:600px){.hero{grid-template-columns:1fr}.fig{min-height:230px}.form .row2{grid-template-columns:1fr}
 .seg{width:100%}.seg button{flex:1;min-width:0}}
@media(prefers-reduced-motion:reduce){.toast{transition:none}}
</style>
</head>
<body>
<header class="band">
 <div class="wrap hero">
  <div>
   <p class="ar">مصلى دار التقوى</p>
   <h1>Musholla Daruttaqwa</h1>
   <p class="addr">Basirih Hilir — struktur pengurus, kepanitiaan, dan laporan keuangan musholla yang terbuka untuk seluruh jamaah.</p>
   <div class="mail"><span>Email:</span><a href="mailto:musholladaruttaqwabasirihhilir@gmail.com">musholladaruttaqwabasirihhilir@gmail.com</a></div>
   <div class="pasang" id="pasangBox"><button class="pri" id="pasang">Pasang aplikasi di HP</button></div>
  </div>
  <div class="fig" aria-hidden="true">
   <svg viewBox="0 0 520 330" preserveAspectRatio="xMidYMid meet">
    <defs>
     <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d4a33"/><stop offset="1" stop-color="#e3b25a"/></linearGradient>
     <linearGradient id="dm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1d8a60"/>
      <stop offset=".6" stop-color="#14694a"/><stop offset="1" stop-color="#0b3d2a"/></linearGradient>
     <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf5e6"/><stop offset="1" stop-color="#d8cbab"/></linearGradient>
     <g id="win"><path d="M0 34V12a10 10 0 0 1 20 0v22z" fill="#0d4a33"/>
      <path d="M3 34V13a7 7 0 0 1 14 0v21z" fill="#f3c766" opacity=".85"/></g>
    </defs>
    <rect width="520" height="330" rx="22" fill="url(#sky)"/>
    <circle cx="420" cy="78" r="26" fill="#f6e3a8"/><circle cx="432" cy="70" r="24" fill="#16573c"/>
    <g fill="#f6f1e6" opacity=".8"><circle cx="80" cy="50" r="2"/><circle cx="150" cy="90" r="1.5"/>
     <circle cx="330" cy="40" r="1.8"/><circle cx="470" cy="140" r="1.4"/></g>
    <path d="M0 230 C90 215 160 225 260 220 S430 212 520 226 V330 H0z" fill="#0b3d2a"/>
    <rect x="120" y="150" width="280" height="96" fill="url(#wl)"/>
    <rect x="120" y="150" width="280" height="12" fill="#0d4a33"/>
    <use href="#win" x="150" y="190"/><use href="#win" x="200" y="190"/>
    <use href="#win" x="300" y="190"/><use href="#win" x="350" y="190"/>
    <path d="M240 246v-44a20 20 0 0 1 40 0v44z" fill="#0d4a33"/>
    <path d="M180 152c0-52 36-84 80-84s80 32 80 84z" fill="url(#dm)"/>
    <path d="M198 152c2-40 28-66 62-70" stroke="#ffffff55" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="257" y="44" width="6" height="26" fill="#c99a2e"/>
    <circle cx="260" cy="38" r="9" fill="#c99a2e"/><circle cx="264" cy="35" r="8" fill="#14694a"/>
    <rect x="418" y="96" width="26" height="150" fill="url(#wl)"/><rect x="414" y="130" width="34" height="8" fill="#0d4a33"/>
    <path d="M414 96c0-20 17-34 17-34s17 14 17 34z" fill="url(#dm)"/>
    <rect x="96" y="244" width="328" height="10" rx="3" fill="#c99a2e"/>
    <g stroke="#f6e3a8" stroke-width="3" opacity=".35" stroke-linecap="round">
     <path d="M40 288h80M180 300h120M340 284h90M90 314h60"/></g>
   </svg>
  </div>
 </div>
</header>

<nav class="tabs"><div class="row scroll" id="tabs"></div></nav>

<main class="band"><div class="wrap">
 <div id="msg"></div>
 <div id="view"></div>
</div></main>

<footer class="band">
 <div class="wrap">
  <p style="margin:0"><b style="color:#fff">Musholla Daruttaqwa</b> · Basirih Hilir</p>
  <p style="margin:6px 0 0">musholladaruttaqwabasirihhilir@gmail.com</p>
 </div>
</footer>

<div class="ov" id="lb"><button class="x" id="lbx">Tutup</button><img id="lbimg" alt="Foto bukti laporan"></div>
<div class="ov" id="lg">
 <form class="dlg" id="lgf">
  <h3>Masuk pengurus</h3>
  <p class="sub" style="margin:0">Khusus pengurus untuk mengisi laporan keuangan dan mengubah nama di struktur.</p>
  <input class="f" type="password" id="pw" placeholder="Kata sandi" autocomplete="current-password">
  <p class="err" id="pwerr"></p>
  <div class="tools"><button class="pri" type="submit">Masuk</button><button type="button" id="lgx">Batal</button></div>
 </form>
</div>
<div class="ov" id="ph">
 <div class="dlg">
  <h3>Pasang di layar depan</h3>
  <p class="sub" style="margin:0 0 10px">Supaya website ini muncul sebagai ikon aplikasi di HP:</p>
  <ol class="langkah">
   <li><b>Android (Chrome):</b> ketuk menu <b>⋮</b> di kanan atas, lalu pilih <b>Tambahkan ke layar utama</b> atau <b>Instal aplikasi</b>.</li>
   <li><b>iPhone (Safari):</b> ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas), lalu pilih <b>Tambahkan ke Layar Utama</b>.</li>
  </ol>
  <div class="tools"><button class="pri" type="button" id="phx">Mengerti</button></div>
 </div>
</div>
<div class="toast" id="toast" role="status"></div>

<script>
{
const D=[
{id:'pengurus',tab:'Pengurus Musholla',judul:'Struktur Pengurus Musholla',sub:'Pengurus tetap yang mengelola kegiatan ibadah, kebersihan, dan administrasi musholla sehari-hari.',
 atas:[['Pelindung','Ketua RT / Tokoh masyarakat'],['Penasehat','Alim ulama / sesepuh']],
 inti:[['Ketua','Memimpin dan mengkoordinasi seluruh pengurus',1,['H. Gusti Thambrin']],['Wakil Ketua','Membantu dan mewakili ketua',1,['Muhazirin']]],
 adm:[['Sekretaris','Surat-menyurat, notulen, arsip',1,['Hendra Perli']],['Bendahara','Kas, infaq, laporan keuangan',1,['H. Abdul Wahab HD']]],
 seksi:[['Seksi Peribadatan','Imam rawatib, muadzin, jadwal khatib',3],
  ['Seksi Pendidikan & Dakwah','Pengajian, TPA, ceramah',2],
  ['Seksi Kebersihan & Pemeliharaan','Marbot, perawatan bangunan',2],
  ['Seksi Perlengkapan','Sound system, karpet, inventaris',2],
  ['Seksi Humas','Pengumuman dan hubungan warga',2],
  ['Seksi Remaja Musholla','Kegiatan pemuda dan remaja',2]],
 tugas:['Menjaga kemakmuran musholla dan jadwal shalat berjamaah',
  'Mengelola infaq dan menyampaikan laporan keuangan secara terbuka',
  'Merawat bangunan, kebersihan dan inventaris',
  'Menyusun program dakwah dan pendidikan']},
{id:'pembangunan',tab:'Panitia Pembangunan',judul:'Struktur Panitia Pembangunan',sub:'Panitia khusus untuk pembangunan atau renovasi musholla, dari penggalangan dana sampai pelaksanaan di lapangan.',
 atas:[['Pelindung','Lurah / Ketua RT'],['Penasehat','Tokoh agama & masyarakat'],['Penanggung Jawab','Ketua Pengurus Musholla']],
 inti:[['Ketua Panitia','Memimpin seluruh kegiatan pembangunan'],['Wakil Ketua','Membantu ketua panitia']],
 adm:[['Sekretaris','Proposal, surat, dokumentasi administrasi'],['Bendahara','Penerimaan dana, belanja, laporan']],
 seksi:[['Seksi Dana & Usaha','Proposal donatur, kotak amal, galang dana',3],
  ['Seksi Perencanaan & Teknik','Gambar, RAB, pengawasan mutu',2],
  ['Seksi Pelaksana & Logistik','Tukang, material, gotong royong',3],
  ['Seksi Humas & Dokumentasi','Publikasi progres dan foto',2],
  ['Seksi Konsumsi','Konsumsi gotong royong',2],
  ['Seksi Keamanan','Menjaga material dan lokasi',2]],
 tugas:['Menyusun rencana dan anggaran biaya (RAB)',
  'Menggalang dana dan mencatat setiap donasi',
  'Melaporkan progres dan keuangan kepada jamaah secara berkala']},
{id:'phbi',tab:'Panitia PHBI',judul:'Struktur Panitia PHBI',sub:'Panitia Peringatan Hari Besar Islam: Maulid Nabi, Isra Mi\\'raj, Tahun Baru Hijriah, Ramadhan, Idul Fitri dan Idul Adha.',
 atas:[['Pelindung','Ketua RT'],['Penanggung Jawab','Ketua Pengurus Musholla']],
 inti:[['Ketua Panitia','Memimpin pelaksanaan acara'],['Wakil Ketua','Membantu ketua panitia']],
 adm:[['Sekretaris','Undangan, susunan acara, laporan'],['Bendahara','Dana acara dan pertanggungjawaban']],
 seksi:[['Seksi Acara','Susunan acara, MC, penceramah, qori',3],
  ['Seksi Dana','Iuran dan sumbangan warga',2],
  ['Seksi Konsumsi','Hidangan tamu dan jamaah',3],
  ['Seksi Perlengkapan & Dekorasi','Tenda, panggung, sound, hiasan',3],
  ['Seksi Lomba','Lomba anak dan remaja',2],
  ['Seksi Humas & Dokumentasi','Pengumuman, spanduk, foto',2],
  ['Seksi Keamanan & Parkir','Ketertiban dan parkir',2]],
 tugas:['Menyusun kalender PHBI selama satu tahun',
  'Menyiapkan acara, penceramah dan undangan',
  'Melaporkan keuangan setelah acara selesai']},
{id:'pengajian',tab:'Majelis Pengajian',judul:'Struktur Majelis Pengajian',sub:'Pengelola kegiatan pengajian rutin bapak-bapak, ibu-ibu (majelis taklim), remaja dan TPA anak.',
 atas:[['Penasehat','Guru / ustadz pembina']],
 inti:[['Ketua Majelis','Mengatur jalannya pengajian'],['Wakil Ketua','Membantu ketua majelis']],
 adm:[['Sekretaris','Daftar hadir, jadwal, arsip'],['Bendahara','Kas majelis dan honor guru']],
 seksi:[['Seksi Pendidikan & Jadwal','Kitab, guru, jadwal pengajian',2],
  ['Koordinator Pengajian Bapak','Pengajian rutin bapak-bapak',1],
  ['Koordinator Majelis Taklim Ibu','Pengajian rutin ibu-ibu',1],
  ['Koordinator Remaja','Kajian remaja',1],
  ['Koordinator TPA / TPQ','Guru mengaji anak-anak',3],
  ['Seksi Konsumsi','Jamuan setelah pengajian',2],
  ['Seksi Perlengkapan','Kitab, Al-Qur\\'an, pengeras suara',2]],
 tugas:['Menyusun jadwal pengajian mingguan dan bulanan',
  'Mengundang dan mengatur guru / ustadz',
  'Mencatat kehadiran jamaah dan perkembangan santri TPA']},
{id:'tpa',tab:'TPA Daruttaqwa',judul:'Struktur TPA Daruttaqwa',sub:'Taman Pendidikan Al-Qur\\'an Daruttaqwa: tempat anak-anak belajar mengaji, dari Iqro sampai Al-Qur\\'an, beserta doa harian dan praktik ibadah.',
 atas:[['Pelindung','Ketua Pengurus Musholla'],['Penasehat','Guru / ustadz pembina']],
 inti:[['Kepala TPA','Memimpin dan mengatur seluruh kegiatan belajar mengajar TPA'],['Wakil Kepala TPA','Membantu dan mewakili kepala TPA']],
 adm:[['Sekretaris','Pendaftaran santri, absensi, rapor, dan arsip'],['Bendahara','Infaq santri, honor ustadz/ustadzah, dan laporan keuangan TPA']],
 seksi:[['Ustadz / Ustadzah Kelas Iqro','Mengajar santri tingkat Iqro jilid 1 sampai 6',3],
  ['Ustadz / Ustadzah Kelas Al-Qur\\'an','Mengajar santri yang sudah membaca Al-Qur\\'an, tajwid dan tahsin',2],
  ['Ustadz / Ustadzah Tahfidz','Bimbingan hafalan juz amma dan surat pendek',2],
  ['Seksi Kurikulum & Evaluasi','Jadwal pelajaran, materi doa harian, ujian kenaikan jilid',2],
  ['Seksi Kesantrian','Data santri, kedisiplinan, dan kegiatan santri',2],
  ['Seksi Humas & Wali Santri','Komunikasi dengan orang tua / wali santri',2],
  ['Seksi Perlengkapan','Buku Iqro, Al-Qur\\'an, meja belajar, papan tulis',2]],
 tugas:['Menyelenggarakan belajar mengaji anak-anak secara rutin dan terjadwal',
  'Mencatat perkembangan bacaan setiap santri dan melaporkannya kepada wali santri',
  'Mengadakan ujian kenaikan jilid dan wisuda / khataman santri',
  'Mengelola infaq santri dan honor pengajar secara terbuka']},
{id:'fardu-kifayah',tab:'Fardu Kifayah',judul:'Susunan Pengurus Fardu Kifayah',sub:'Kerukunan Warga RT 12 RW 03, Kelurahan Basirih Hilir. Ditetapkan di Basirih Hilir, 1 September 2026, oleh Ketua RT (H. Madin) dan Ketua Fardu Kifayah (Kusnadi).',
 atas:[['Pelindung / Pembina','Ketua RT / Lurah / Tokoh Masyarakat',4,['H. Madin (Ketua RT 12)','H. Wahab HD','H. Ahmad Sarkawi (Kai Ete)','Gusti Ardiansyah']]],
 inti:[['Ketua Fardu Kifayah','Bertanggung jawab mengkoordinasikan seluruh kegiatan pengurusan jenazah',1,['Kusnadi']],
  ['Wakil Ketua','Membantu Ketua dan menggantikan Ketua apabila berhalangan',1,['Abdul Haris']]],
 adm:[['Sekretaris','Mengurus administrasi, pendataan anggota, dan pencatatan seluruh kegiatan Fardu Kifayah',3,['Hendra Perli (pendataan anggota)','Nurul (administrasi / penagihan)','Muhazirin (pendataan peralatan)']],
  ['Bendahara','Mengelola dan mencatat dana operasional',2,['Gusti Helmi (bendahara fardu kifayah)','H. Aulia (bendahara kerukunan)']]],
 seksi:[['Tim Memandikan Jenazah Laki-laki','Memandikan, mengkafani, dan membantu pemulasaraan jenazah laki-laki',3,['Guru Pondok Darul Falah','Gusti Didi','Gusti Helmi']],
  ['Tim Memandikan Jenazah Perempuan','Memandikan, mengkafani, dan membantu pemulasaraan jenazah perempuan',3,['Tengku Sri Yunani','Siti Khairunisa','Nisa']],
  ['Koordinator Shalat Jenazah & Talqin','Guru / ustadz yang memimpin shalat jenazah dan talqin',4,['Guru Pondok Darul Falah','','','']],
  ['Koordinator Pemakaman','Menyiapkan liang lahat, mengatur proses pemakaman, membantu keluarga / ahli waris',1,['Amang Edi (khusus kuburan muslimin)']],
  ['Koordinator Perlengkapan','Keranda, alat pemandian, papan, peralatan tukang, dan perlengkapan lainnya',4,['Tajuddin','Uli','Amang Aulia','Arbani']],
  ['Informasi & Koordinasi','Menerima berita duka, menghubungi pengurus, menginformasikan kepada warga, dan mengkoordinasikan kebutuhan pengurusan jenazah',2,['Heri','']]],
 tugas:['Pengurus jenazah bertugas memandikan, mengkafani, dan membantu proses pemulasaraan jenazah',
  'Petugas laki-laki menangani jenazah laki-laki, petugas perempuan menangani jenazah perempuan',
  'Fardu Kifayah merupakan tanggung jawab bersama dalam membantu pengurusan jenazah warga, mulai dari pemulasaraan sampai pemakaman']}
];

const KAT={
 pengurus:{masuk:['Infaq Jumat / kotak amal','Donatur','Iuran warga','Lainnya'],
  keluar:['Listrik & air','Kebersihan & perawatan','Perlengkapan','Honor imam / marbot','Lainnya']},
 pembangunan:{masuk:['Donatur','Proposal / bantuan','Kotak amal pembangunan','Iuran warga','Lainnya'],
  keluar:['Material bangunan','Upah tukang','Konsumsi gotong royong','Peralatan','Lainnya']},
 phbi:{masuk:['Iuran warga','Donatur','Sumbangan acara','Lainnya'],
  keluar:['Konsumsi','Penceramah / qori','Dekorasi & perlengkapan','Hadiah lomba','Lainnya']},
 pengajian:{masuk:['Kas majelis','Infaq jamaah','Donatur','Lainnya'],
  keluar:['Honor guru / ustadz','Konsumsi pengajian','Kitab & perlengkapan','TPA / TPQ','Lainnya']},
 tpa:{masuk:['Infaq / SPP santri','Pendaftaran santri baru','Donatur','Lainnya'],
  keluar:['Honor ustadz / ustadzah','Buku Iqro & Al-Qur\\'an','Wisuda / khataman santri','Hadiah & kegiatan santri','Perlengkapan belajar','Lainnya']},
 'fardu-kifayah':{masuk:['Iuran anggota','Sumbangan duka','Kas kerukunan','Lainnya'],
  keluar:['Kain kafan & perlengkapan jenazah','Pemakaman / liang lahat','Santunan keluarga duka','Peralatan (keranda, papan)','Lainnya']}};
const KAS={pengurus:'Kas Pengurus Musholla',pembangunan:'Kas Panitia Pembangunan',phbi:'Kas Panitia PHBI',
 pengajian:'Kas Majelis Pengajian',tpa:'Kas TPA Daruttaqwa','fardu-kifayah':'Kas Fardu Kifayah'};
const TABS=[...D.map(d=>({id:d.id,tab:d.tab})),{id:'anggota',tab:'Daftar Anggota'},{id:'keuangan',tab:'Laporan Keuangan'}];
const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const rp=n=>(n<0?'−':'')+'Rp '+Math.abs(Math.round(n||0)).toLocaleString('id-ID');
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const tglID=s=>{const [y,m,d]=String(s).split('-');return y&&m&&d?\`\${+d} \${BULAN[m-1]} \${y}\`:s};
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
let SRV={},LAP=[],W={},online=false,err='';
let PW='';try{PW=sessionStorage.getItem('mdt-admin')||''}catch(e){}
let F={bulan:'semua',jenis:'semua',q:''},JNS='masuk',FOTO=[],U='pengurus';
const unitOf=x=>x.unit||'pengurus';
const L=(u=U)=>LAP.filter(x=>unitOf(x)===u);
const isAdm=()=>!!PW;

async function api(path,opt={}){
 const h={'content-type':'application/json'};if(PW)h['x-admin']=PW;
 const r=await fetch(path,{...opt,headers:{...h,...(opt.headers||{})}});
 let j={};try{j=await r.json()}catch(e){}
 if(!r.ok)throw Object.assign(new Error(j.error||('Gagal ('+r.status+')')),{status:r.status});
 return j;
}
async function load(){
 try{const j=await api('/api/data');SRV=j.struktur||{};LAP=j.laporan||[];online=true;err=''}
 catch(e){online=false;err=e.message}
 render();
 if(isAdm())loadAnggota();
}
const say=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>t.classList.remove('on'),2200)};

/* ---------- struktur ---------- */
const key=(d,j)=>d+'|'+j;
const names=(d,j,n,def=[])=>{const k=key(d,j);
 let v=W[k]??SRV[k]??def;v=[...v];if(isAdm())while(v.length<n)v.push('');return v};
const box=(d,[j,ket,n=1,def],cls='')=>{
 const k=key(d,j),v=names(d,j,n,def);
 const body=isAdm()
  ?v.map((x,i)=>\`<input aria-label="Nama \${esc(j)} \${i+1}" data-k="\${esc(k)}" data-i="\${i}" value="\${esc(x)}" placeholder="Tulis nama…">\`).join('')
   +\`<button class="add" data-add="\${esc(k)}">+ Tambah anggota</button>\`
  :(v.filter(Boolean).length?\`<ol>\${v.filter(Boolean).map(x=>\`<li>\${esc(x)}</li>\`).join('')}</ol>\`:\`<p class="kosong">Belum diisi</p>\`);
 return \`<div class="box \${cls}"><h3>\${esc(j)}</h3><p>\${esc(ket)}</p>\${body}</div>\`};
const allPos=d=>[...d.atas,...d.inti,...d.adm,...d.seksi];
function viewStruktur(d){
 return \`<div class="head"><div><h2>\${esc(d.judul)}</h2><p class="sub">\${esc(d.sub)}</p></div>
 <div class="tools"><button class="pri" id="copy">Salin struktur</button><a class="btn" href="#keuangan-\${d.id}">Lihat \${esc(KAS[d.id].toLowerCase())}</a>
 \${isAdm()?\`<button id="savS">Simpan perubahan</button><button id="rstS">Kembalikan nama awal</button>\`:''}</div></div>
 <div class="tree">
  <div class="lvl">\${d.atas.map(x=>box(d.id,x,'top')).join('')}</div><div class="stem"></div>
  <div class="lvl">\${box(d.id,d.inti[0],'top')}</div><div class="stem"></div>
  <div class="lvl">\${box(d.id,d.inti[1])}</div><div class="stem"></div>
  <div class="lvl">\${d.adm.map(x=>box(d.id,x)).join('')}</div><div class="stem"></div>
  <div class="seksi"><h4>Seksi-seksi</h4><div class="grid">\${d.seksi.map(x=>box(d.id,x,'s')).join('')}</div></div>
 </div>
 <div class="tugas"><h4>Tugas & ketentuan</h4><ul>\${d.tugas.map(t=>\`<li>\${esc(t)}</li>\`).join('')}</ul></div>\`;
}
function teksStruktur(d){
 let t=\`*\${d.judul.toUpperCase()}*\\nMusholla Daruttaqwa Basirih Hilir\\n\\n\`;
 for(const [j,,n=1,def] of allPos(d)){const v=names(d.id,j,n,def).filter(Boolean);t+=\`\${j}: \${v.length?v.join(', '):'-'}\\n\`}
 return t+\`\\nmusholladaruttaqwa.hendraperli7.workers.dev\`;
}

/* ---------- keuangan ---------- */
const bulanKey=s=>String(s).slice(0,7);
const bulanLabel=k=>{const [y,m]=k.split('-');return \`\${BULAN[m-1]} \${y}\`};
function filtered(){
 const q=F.q.trim().toLowerCase();
 return L().filter(x=>(F.bulan==='semua'||bulanKey(x.tanggal)===F.bulan)&&(F.jenis==='semua'||x.jenis===F.jenis)
  &&(!q||(x.uraian+' '+x.kategori+' '+(x.catatan||'')).toLowerCase().includes(q)))
  .sort((a,b)=>b.tanggal.localeCompare(a.tanggal)||String(b.dibuat).localeCompare(String(a.dibuat)));
}
const total=(arr,j)=>arr.filter(x=>x.jenis===j).reduce((s,x)=>s+(+x.jumlah||0),0);
function viewKeuangan(){
 const LU=L();
 const saldo=total(LU,'masuk')-total(LU,'keluar');
 const per=LU.filter(x=>F.bulan==='semua'||bulanKey(x.tanggal)===F.bulan);
 const months=[...new Set(LU.map(x=>bulanKey(x.tanggal)))].sort().reverse();
 const kas=D.map(d=>{const a=L(d.id),s=total(a,'masuk')-total(a,'keluar');
  return \`<a class="kas" href="#keuangan-\${d.id}" aria-current="\${d.id===U}"><small>\${esc(KAS[d.id])}</small>
   <b>\${rp(s)}</b><span>\${a.length} laporan</span></a>\`}).join('');
 const list=filtered();
 const per_l=F.bulan==='semua'?'semua waktu':bulanLabel(F.bulan);
 return \`<div class="kasrow" role="navigation" aria-label="Pilih kas">\${kas}</div>
 <div class="head"><div><h2>\${esc(KAS[U])}</h2>
 <p class="sub">Setiap struktur memiliki kas sendiri. Dana masuk dan dana keluar di sini hanya milik \${esc(D.find(d=>d.id===U).tab)}, lengkap dengan foto bukti di setiap laporan.</p></div>
 <div class="tools"><button class="pri" id="copyK">Salin laporan</button><button id="csv">Unduh CSV</button></div></div>
 <div class="sum">
  <div class="stat big"><small>Saldo saat ini</small><b>\${rp(saldo)}</b></div>
  <div class="stat"><small>Dana masuk · \${esc(per_l)}</small><b class="v-in">\${rp(total(per,'masuk'))}</b></div>
  <div class="stat"><small>Dana keluar · \${esc(per_l)}</small><b class="v-out">\${rp(total(per,'keluar'))}</b></div>
 </div>
 \${isAdm()?formLaporan():''}
 <div class="filt">
  <label>Bulan<select id="fb"><option value="semua">Semua bulan</option>
   \${months.map(m=>\`<option value="\${esc(m)}" \${F.bulan===m?'selected':''}>\${esc(bulanLabel(m))}</option>\`).join('')}</select></label>
  <label>Jenis<select id="fj">\${[['semua','Semua'],['masuk','Dana masuk'],['keluar','Dana keluar']]
   .map(([v,l])=>\`<option value="\${v}" \${F.jenis===v?'selected':''}>\${l}</option>\`).join('')}</select></label>
  <label style="flex:1 1 200px">Cari<input class="f" id="fq" value="\${esc(F.q)}" placeholder="Uraian, kategori, catatan…"></label>
 </div>
 <div class="list">\${list.length?list.map(item).join(''):\`<div class="empty">\${LU.length?'Tidak ada laporan yang cocok dengan filter.':
  'Belum ada laporan keuangan.'+(isAdm()?' Isi formulir di atas untuk menambah laporan pertama.':' Pengurus dapat menambah laporan setelah masuk.')}</div>\`}</div>\`;
}
function item(x){
 return \`<article class="item \${x.jenis==='keluar'?'keluar':''}">
  <div><div class="tgl">\${esc(tglID(x.tanggal))} · \${x.jenis==='masuk'?'Dana masuk':'Dana keluar'}</div>
   <div class="ur">\${esc(x.uraian)}</div><span class="kat">\${esc(x.kategori)}</span></div>
  <div class="amt \${x.jenis==='masuk'?'v-in':'v-out'}">\${x.jenis==='masuk'?'+':'−'} \${rp(x.jumlah)}</div>
  \${x.catatan?\`<p class="cat">\${esc(x.catatan)}</p>\`:''}
  \${(x.fotos||[]).length?\`<div class="fotos">\${x.fotos.map((f,i)=>\`<button data-foto="\${esc(f)}" aria-label="Lihat foto bukti \${i+1}">
   <img loading="lazy" src="/api/foto/\${encodeURIComponent(f)}" alt="Foto bukti \${i+1}"></button>\`).join('')}</div>\`:''}
  \${isAdm()?\`<div class="act"><button class="del" data-del="\${esc(x.id)}">Hapus laporan</button></div>\`:''}
 </article>\`;
}
function formLaporan(){
 return \`<form class="form" id="lf"><h3>Tambah laporan</h3>
  <div class="seg" role="group" aria-label="Jenis laporan">
   <button type="button" class="m" data-j="masuk" aria-pressed="\${JNS==='masuk'}">Dana masuk</button>
   <button type="button" class="k" data-j="keluar" aria-pressed="\${JNS==='keluar'}">Dana keluar</button></div>
  <div class="row2">
   <label><span>Tanggal</span><input class="f" type="date" id="ftg" value="\${today()}" required></label>
   <label><span>Jumlah (Rp)</span><input class="f" id="fjm" inputmode="numeric" placeholder="contoh: 250.000" required></label>
  </div>
  <label><span>Kategori</span><select id="fkt">\${KAT[U][JNS].map(k=>\`<option>\${esc(k)}</option>\`).join('')}</select></label>
  <label><span>Uraian</span><input class="f" id="fur" maxlength="140" placeholder="\${JNS==='masuk'?'contoh: Infaq Jumat 5 Desember':'contoh: Bayar token listrik'}" required></label>
  <label><span>Catatan</span><textarea id="fct" rows="2" maxlength="600" placeholder="Keterangan tambahan (opsional)"></textarea></label>
  <label><span>Foto bukti (nota, kuitansi, dokumentasi) — bisa lebih dari satu</span>
   <input class="f" type="file" id="ffo" accept="image/*" multiple></label>
  <div class="prev" id="fprev"></div>
  <div class="tools" style="margin-top:14px"><button class="pri" type="submit" id="fsub">Simpan laporan</button></div>
 </form>\`;
}
function teksKeuangan(){
 const LU=L();
 const per=LU.filter(x=>F.bulan==='semua'||bulanKey(x.tanggal)===F.bulan).sort((a,b)=>a.tanggal.localeCompare(b.tanggal));
 const saldo=total(LU,'masuk')-total(LU,'keluar');
 let t=\`*LAPORAN \${KAS[U].toUpperCase()}*\\nMusholla Daruttaqwa Basirih Hilir\\nPeriode: \${F.bulan==='semua'?'Semua waktu':bulanLabel(F.bulan)}\\n\\n*Dana masuk*\\n\`;
 const ln=j=>{const a=per.filter(x=>x.jenis===j);return a.length?a.map(x=>\`- \${tglID(x.tanggal)}: \${x.uraian} = \${rp(x.jumlah)}\`).join('\\n'):'- (tidak ada)'};
 t+=ln('masuk')+\`\\nTotal masuk: \${rp(total(per,'masuk'))}\\n\\n*Dana keluar*\\n\`+ln('keluar')+\`\\nTotal keluar: \${rp(total(per,'keluar'))}\\n\\n\`;
 return t+\`*Saldo \${KAS[U].toLowerCase()}: \${rp(saldo)}*\\n\\nFoto bukti: musholladaruttaqwa.hendraperli7.workers.dev/#keuangan-\${U}\`;
}
function csv(){
 const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 const rows=[['Tanggal','Jenis','Kategori','Uraian','Masuk','Keluar','Catatan','Jumlah foto']];
 for(const x of filtered().reverse())rows.push([x.tanggal,x.jenis,x.kategori,x.uraian,x.jenis==='masuk'?x.jumlah:'',x.jenis==='keluar'?x.jumlah:'',x.catatan||'',(x.fotos||[]).length]);
 const b=new Blob(['﻿'+rows.map(r=>r.map(q).join(';')).join('\\r\\n')],{type:'text/csv'});
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='laporan-'+U+'-musholla-daruttaqwa.csv';
 document.body.appendChild(a);a.click();a.remove();
}
function kecilkan(file){return new Promise((ok,no)=>{
 const img=new Image();const u=URL.createObjectURL(file);
 img.onload=()=>{const M=1600,s=Math.min(1,M/Math.max(img.width,img.height));
  const c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
  ok(c.toDataURL('image/jpeg',.8))};
 img.onerror=()=>{URL.revokeObjectURL(u);no(new Error('Foto tidak bisa dibaca'))};img.src=u})}

/* ---------- daftar anggota (khusus pengurus) ---------- */
let ANG=null,angErr='',AQ='',AEDIT=null,AFOTO=null;
const tglNum=s=>{const [y,m,d]=String(s).split('-');return d?\`\${d}/\${m}/\${y}\`:s};
async function loadAnggota(){if(!isAdm())return;
 try{const j=await api('/api/anggota');ANG=j.anggota||[];angErr=''}
 catch(e){angErr=e.message;if(e.status===401){logout();return}}
 if($('view').dataset.id==='anggota')render()}
const angAll=()=>(ANG||[]).slice().sort((a,b)=>a.tanggal.localeCompare(b.tanggal)||String(a.dibuat).localeCompare(String(b.dibuat)));
function angList(){
 const all=angAll(),no=new Map(all.map((x,i)=>[x.id,i+1]));
 const q=AQ.trim().toLowerCase();const list=q?all.filter(x=>(x.nama+' '+(x.keterangan||'')).toLowerCase().includes(q)):all;
 if(!list.length)return \`<div class="empty">\${all.length?'Tidak ada nama yang cocok.':'Belum ada anggota. Isi formulir di atas untuk menambah anggota pertama.'}</div>\`;
 return \`<table class="tbl stack"><thead><tr><th>No</th><th>Tgl/bulan/tahun</th><th>Nama kepala keluarga</th><th class="r">Iuran</th><th>Kartu Keluarga</th><th>Aksi</th></tr></thead><tbody>
 \${list.map(x=>\`<tr><td data-l="No">\${no.get(x.id)}</td><td data-l="Tgl/bulan/tahun">\${esc(tglNum(x.tanggal))}</td>
  <td data-l="Kepala keluarga"><b>\${esc(x.nama)}</b>\${x.keterangan?\`<br><small>\${esc(x.keterangan)}</small>\`:''}</td>
  <td data-l="Iuran" class="r">\${x.iuran?rp(x.iuran):'-'}</td>
  <td data-l="Kartu Keluarga">\${x.kk?\`<button class="mini" data-akk="\${esc(x.id)}">Lihat foto KK</button>\`:'<span class="kosong">Belum ada foto</span>'}</td>
  <td data-l="Aksi"><div class="acts"><button class="mini" data-aedit="\${esc(x.id)}">Ubah</button><button class="mini del" data-adel="\${esc(x.id)}">Hapus</button></div></td></tr>\`).join('')}
 </tbody></table>\`;
}
function viewAnggota(){
 const ok=isAdm()&&ANG;
 const head=\`<div class="head"><div><h2>Daftar Anggota</h2><p class="sub">Data kepala keluarga anggota, tanggal daftar, iuran, dan foto Kartu Keluarga. Hanya bisa dibuka oleh pengurus karena berisi data pribadi warga.</p></div>
 \${ok?'<div class="tools"><button class="pri" id="acopy">Salin daftar</button><button id="acsv">Unduh CSV</button></div>':''}</div>\`;
 if(!isAdm())return head+\`<div class="empty lock">Daftar anggota berisi data pribadi warga dan foto Kartu Keluarga, jadi hanya pengurus yang bisa membukanya.<br><br><button class="pri" id="alogin">Masuk pengurus</button></div>\`;
 if(!ANG)return head+\`<div class="empty">\${angErr?esc(angErr):'Memuat daftar anggota…'}</div>\`;
 const all=angAll(),tot=all.reduce((s,x)=>s+(+x.iuran||0),0),e=AEDIT&&all.find(x=>x.id===AEDIT);
 return head+\`<div class="sum"><div class="stat big"><small>Jumlah kepala keluarga</small><b>\${all.length} KK</b></div>
  <div class="stat"><small>Total iuran tercatat</small><b class="v-in">\${rp(tot)}</b></div>
  <div class="stat"><small>Sudah ada foto KK</small><b>\${all.filter(x=>x.kk).length} / \${all.length}</b></div></div>
 <form class="form" id="af"><h3>\${e?'Ubah data anggota':'Tambah anggota'}</h3>
  <div class="row2">
   <label><span>Tanggal daftar</span><input class="f" type="date" id="atg" value="\${esc(e?e.tanggal:today())}" required></label>
   <label><span>Iuran (Rp)</span><input class="f" id="aiu" inputmode="numeric" value="\${e&&e.iuran?(+e.iuran).toLocaleString('id-ID'):''}" placeholder="contoh: 10.000"></label>
  </div>
  <label><span>Nama kepala keluarga</span><input class="f" id="anm" maxlength="100" value="\${esc(e?e.nama:'')}" required></label>
  <label><span>Keterangan (opsional)</span><input class="f" id="akt" maxlength="200" value="\${esc(e?e.keterangan||'':'')}" placeholder="contoh: RT 12, 4 jiwa, no. HP"></label>
  <label><span>Foto Kartu Keluarga\${e&&e.kk?' (kosongkan kalau tidak diganti)':''}</span><input class="f" type="file" id="akkf" accept="image/*"></label>
  <div class="prev" id="aprev"></div>
  <div class="tools" style="margin-top:14px"><button class="pri" type="submit" id="asub">\${e?'Simpan perubahan':'Simpan anggota'}</button>\${e?'<button type="button" id="abatal">Batal</button>':''}</div>
 </form>
 <div class="filt"><label style="flex:1 1 220px">Cari nama<input class="f" id="aq" value="\${esc(AQ)}" placeholder="Nama kepala keluarga…"></label></div>
 <div id="alist">\${angList()}</div>\`;
}
$('view').addEventListener('input',e=>{const i=e.target;
 if(i.id==='aiu'){const n=i.value.replace(/\\D/g,'');i.value=n?(+n).toLocaleString('id-ID'):''}
 if(i.id==='aq'){AQ=i.value;$('alist').innerHTML=angList()}});
$('view').addEventListener('change',async e=>{if(e.target.id!=='akkf')return;const f=e.target.files[0];
 if(!f){AFOTO=null;$('aprev').innerHTML='';return}
 $('aprev').textContent='Memproses foto…';
 try{AFOTO=await kecilkan(f);$('aprev').innerHTML=\`<img src="\${AFOTO}" alt="Pratinjau foto KK">\`}catch(er){AFOTO=null;$('aprev').textContent=er.message}});
$('view').addEventListener('submit',async e=>{if(e.target.id!=='af')return;e.preventDefault();
 const b=$('asub');b.disabled=true;b.textContent='Menyimpan…';
 const body={tanggal:$('atg').value,nama:$('anm').value.trim(),iuran:+$('aiu').value.replace(/\\D/g,''),keterangan:$('akt').value.trim(),
  foto:AFOTO?AFOTO.split(',')[1]:null};
 try{const j=await api('/api/anggota'+(AEDIT?'/'+encodeURIComponent(AEDIT):''),{method:AEDIT?'PUT':'POST',body:JSON.stringify(body)});
  ANG=j.anggota;say(AEDIT?'Data anggota diperbarui':'Anggota tersimpan');AEDIT=null;AFOTO=null;render()}
 catch(er){say(er.message);b.disabled=false;b.textContent=AEDIT?'Simpan perubahan':'Simpan anggota';if(er.status===401)logout()}});
$('view').addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
 if(t.id==='alogin'){$('lgbtn').click();return}
 if(t.dataset.aedit){AEDIT=t.dataset.aedit;AFOTO=null;render();$('af').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.id==='abatal'){AEDIT=null;AFOTO=null;render();return}
 if(t.dataset.akk){t.disabled=true;
  try{const r=await fetch('/api/kk/'+encodeURIComponent(t.dataset.akk),{headers:{'x-admin':PW}});
   if(!r.ok)throw new Error('Foto KK tidak bisa dibuka');
   $('lbimg').src=URL.createObjectURL(await r.blob());$('lb').classList.add('on');$('lbx').focus()}
  catch(er){say(er.message)}t.disabled=false;return}
 if(t.dataset.adel){if(!t.dataset.c){t.dataset.c=1;t.textContent='Yakin? Tekan lagi';
   setTimeout(()=>{if(t.isConnected){delete t.dataset.c;t.textContent='Hapus'}},3000);return}
  t.disabled=true;try{const j=await api('/api/anggota/'+encodeURIComponent(t.dataset.adel),{method:'DELETE'});ANG=j.anggota;
   if(AEDIT===t.dataset.adel)AEDIT=null;say('Anggota dihapus');render()}catch(er){say(er.message);t.disabled=false}return}
 if(t.id==='acopy'){const all=angAll();
  const txt=\`*DAFTAR ANGGOTA*\\nMusholla Daruttaqwa / Fardu Kifayah RT 12 Basirih Hilir\\n\\n\`+all.map((x,i)=>\`\${i+1}. \${tglNum(x.tanggal)} - \${x.nama}\${x.iuran?' - '+rp(x.iuran):''}\`).join('\\n')
   +\`\\n\\nJumlah: \${all.length} KK\\nTotal iuran: \${rp(all.reduce((s,x)=>s+(+x.iuran||0),0))}\`;
  try{await navigator.clipboard.writeText(txt);say('Daftar disalin (tanpa foto KK)')}catch(_){say('Gagal menyalin')}return}
 if(t.id==='acsv'){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const rows=[['No','Tanggal daftar','Nama kepala keluarga','Iuran','Keterangan','Foto KK']].concat(angAll().map((x,i)=>[i+1,tglNum(x.tanggal),x.nama,x.iuran||'',x.keterangan||'',x.kk?'Ada':'Belum']));
  const bl=new Blob(['﻿'+rows.map(r=>r.map(q).join(';')).join('\\r\\n')],{type:'text/csv'});
  const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='daftar-anggota-musholla-daruttaqwa.csv';
  document.body.appendChild(a);a.click();a.remove();return}
});

/* ---------- tampilan ---------- */
const tabs=$('tabs'),view=$('view');
function render(){
 const h=(location.hash||'').slice(1);let id=h;
 if(h.startsWith('keuangan')){id='keuangan';const u=h.slice(9);if(KAS[u]&&u!==U){U=u;F={bulan:'semua',jenis:'semua',q:''};JNS='masuk'}}
 const t=TABS.find(x=>x.id===id)||TABS[0];
 tabs.innerHTML=TABS.map(x=>\`<a href="#\${x.id}" aria-current="\${x.id===t.id}">\${esc(x.tab)}</a>\`).join('')
  +\`<button class="login" id="lgbtn">\${isAdm()?'Keluar':'Masuk pengurus'}</button>\`;
 $('msg').innerHTML=(!online&&err?\`<div class="banner">Data online belum tersambung: \${esc(err)}. Struktur di bawah memakai data awal.</div>\`:'')
  +(isAdm()?\`<div class="adminbar"><span>Anda masuk sebagai pengurus. Perubahan yang disimpan langsung terlihat oleh semua orang.</span></div>\`:'');
 view.dataset.id=t.id;
 view.innerHTML=t.id==='keuangan'?viewKeuangan():t.id==='anggota'?viewAnggota():viewStruktur(D.find(d=>d.id===t.id));
 FOTO=[];
}
view.addEventListener('input',e=>{const i=e.target;
 if(i.dataset.k){const d=D.find(x=>x.id===view.dataset.id),[,j]=i.dataset.k.split('|'),p=allPos(d).find(p=>p[0]===j);
  if(!W[i.dataset.k])W[i.dataset.k]=names(d.id,j,p[2]||1,p[3]);W[i.dataset.k][+i.dataset.i]=i.value}
 if(i.id==='fq'){F.q=i.value;const l=view.querySelector('.list');const tmp=document.createElement('div');tmp.innerHTML=viewKeuangan();
  l.replaceWith(tmp.querySelector('.list'))}
 if(i.id==='fjm'){const n=i.value.replace(/\\D/g,'');i.value=n?(+n).toLocaleString('id-ID'):''}
});
view.addEventListener('change',async e=>{const i=e.target;
 if(i.id==='fb'){F.bulan=i.value;render()}
 if(i.id==='fj'){F.jenis=i.value;render()}
 if(i.id==='ffo'){const fs=[...i.files].slice(0,6);$('fprev').textContent='Memproses foto…';
  try{FOTO=await Promise.all(fs.map(kecilkan));$('fprev').innerHTML=FOTO.map((u,k)=>\`<img src="\${u}" alt="Pratinjau foto \${k+1}">\`).join('')}
  catch(er){FOTO=[];$('fprev').textContent=er.message}}
});
view.addEventListener('submit',async e=>{if(e.target.id!=='lf')return;e.preventDefault();
 const jumlah=+$('fjm').value.replace(/\\D/g,'');
 if(!jumlah){say('Isi jumlah uang');return}
 const b=$('fsub');b.disabled=true;b.textContent='Menyimpan…';
 try{const j=await api('/api/laporan',{method:'POST',body:JSON.stringify({tanggal:$('ftg').value,jenis:JNS,kategori:$('fkt').value,
   uraian:$('fur').value.trim(),catatan:$('fct').value.trim(),jumlah,unit:U,fotos:FOTO.map(u=>u.split(',')[1])})});
  LAP=j.laporan;say('Laporan tersimpan');render()}
 catch(er){say(er.message);b.disabled=false;b.textContent='Simpan laporan';if(er.status===401)logout()}
});
view.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
 const d=D.find(x=>x.id===view.dataset.id);
 if(t.dataset.j){JNS=t.dataset.j;const keep={tg:$('ftg').value,jm:$('fjm').value,ur:$('fur').value,ct:$('fct').value},f=FOTO;
  render();$('ftg').value=keep.tg;$('fjm').value=keep.jm;$('fur').value=keep.ur;$('fct').value=keep.ct;FOTO=f;
  $('fprev').innerHTML=FOTO.map((u,k)=>\`<img src="\${u}" alt="Pratinjau foto \${k+1}">\`).join('');return}
 if(t.dataset.foto){$('lbimg').src='/api/foto/'+encodeURIComponent(t.dataset.foto);$('lb').classList.add('on');$('lbx').focus();return}
 if(t.dataset.add){const [,j]=t.dataset.add.split('|'),p=allPos(d).find(p=>p[0]===j);
  W[t.dataset.add]=[...names(d.id,j,p[2]||1,p[3]),''];render();
  const ins=view.querySelectorAll(\`input[data-k="\${CSS.escape(t.dataset.add)}"]\`);ins[ins.length-1]?.focus();return}
 if(t.dataset.del){if(!t.dataset.c){t.dataset.c=1;t.textContent='Yakin hapus? Tekan lagi';
   setTimeout(()=>{if(t.isConnected){delete t.dataset.c;t.textContent='Hapus laporan'}},3000);return}
  t.disabled=true;try{const j=await api('/api/laporan/'+encodeURIComponent(t.dataset.del),{method:'DELETE'});LAP=j.laporan;say('Laporan dihapus');render()}
  catch(er){say(er.message);t.disabled=false}return}
 if(t.id==='copy'||t.id==='copyK'){try{await navigator.clipboard.writeText(t.id==='copy'?teksStruktur(d):teksKeuangan());say('Disalin, siap ditempel ke WhatsApp')}
  catch(_){say('Gagal menyalin')}return}
 if(t.id==='csv'){csv();return}
 if(t.id==='savS'||t.id==='rstS'){
  if(t.id==='rstS'&&!t.dataset.c){t.dataset.c=1;t.textContent='Yakin? Tekan lagi';
   setTimeout(()=>{if(t.isConnected){delete t.dataset.c;t.textContent='Kembalikan nama awal'}},3000);return}
  const body={};for(const [j,,n=1,def] of allPos(d)){const k=key(d.id,j);
   body[k]=t.id==='rstS'?null:names(d.id,j,n,def).map(s=>s.trim()).filter(Boolean)}
  t.disabled=true;try{const j=await api('/api/struktur',{method:'PUT',body:JSON.stringify(body)});SRV=j.struktur;
   for(const k of Object.keys(body))delete W[k];say(t.id==='rstS'?'Nama awal dikembalikan':'Struktur tersimpan');render()}
  catch(er){say(er.message);t.disabled=false;if(er.status===401)logout()}}
});
function logout(){PW='';try{sessionStorage.removeItem('mdt-admin')}catch(e){}W={};ANG=null;AEDIT=null;render()}
tabs.addEventListener('click',e=>{if(e.target.id!=='lgbtn')return;
 if(isAdm()){logout();say('Anda sudah keluar');return}
 $('pwerr').textContent='';$('pw').value='';$('lg').classList.add('on');$('pw').focus()});
$('lgx').onclick=()=>$('lg').classList.remove('on');
$('lgf').addEventListener('submit',async e=>{e.preventDefault();const old=PW;PW=$('pw').value;
 try{await api('/api/cek',{method:'POST'});try{sessionStorage.setItem('mdt-admin',PW)}catch(_){}
  $('lg').classList.remove('on');say('Berhasil masuk');render();loadAnggota()}
 catch(er){PW=old;$('pwerr').textContent=er.status===401?'Kata sandi salah':er.message}});
const tutup=()=>{$('lb').classList.remove('on');$('lbimg').removeAttribute('src')};
$('lb').addEventListener('click',e=>{if(e.target.id!=='lbimg')tutup()});
addEventListener('keydown',e=>{if(e.key==='Escape'){tutup();$('lg').classList.remove('on');$('ph').classList.remove('on')}});
addEventListener('hashchange',render);
/* ---------- pasang sebagai aplikasi ---------- */
let ajak=null;
const mandiri=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(mandiri())document.documentElement.classList.add('standalone');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ajak=e});
addEventListener('appinstalled',()=>{ajak=null;document.documentElement.classList.add('standalone');say('Aplikasi terpasang di layar depan')});
$('pasang').onclick=async()=>{
 if(ajak){ajak.prompt();try{await ajak.userChoice}catch(_){}ajak=null;return}
 $('ph').classList.add('on');$('phx').focus()};
$('phx').onclick=()=>$('ph').classList.remove('on');
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
render();load();
}
</script>
</body>
</html>
`;


const IKON = {
  "/icon-192.png": [
  "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAVm0lEQVR42u2deYxk1XXGf+e+pbq6qrp7unumZ4GBYWZgMNhsY8AJ",
  "EMdrYuNFtkRAIqsty46UzXHk2A6xkyhSFEWKlTh2TOQF5NgOkgk4gwiGgAHZYCfGDJsxMDALYGaf6b3qvXdP/njVy8xUL7N1V1Wf",
  "Tyo09Lyuufe+853tnnuuVN51mWIwLFE4WwKDEcBgMAIYDEYAg8EIYDAYAQwGI4DBYAQwGIwABoMRwGAwAhgMRgCDwQhgMBgBDAYj",
  "gMFgBDAYjAAGgxHAMCMEcGLrYARYiostkHgYrOVEMBgBlgwCgdEUKjH86SUZr+tVqpm9ACPAEhH+wzU4f5lyx7sTLlmuPL5X6AjA",
  "2/IYAdrd7RlN4aJ+5Z+uSVlRhK88E1D1FgsYAZYAvEJHAH/5xoz+Iuwcgu2Dde1vDWmMAO2u/UcSuGKlsrFHGUkgUxhOTPsbAVga",
  "KU+AX1ntEck1fjmC3g5ITfsbAdodWg+ABzoV1Vz7dxfgon5PLTMrYARYahZBoJrCdRs8HUFuBYwERoC2doFSD88fEgLJ/388g3N7",
  "lD+/LGM0gVoGocuJ4CS3GGKkMAK0jQvk4PuvOhKdCoyHE7huo+evr8yoxHBwHIZqecB8qArjqZFgoRAUNq7+nC3D6SNAHMDLw8IF",
  "vcrrenPhDx2M1fcG3rHWs6qUB8fLCvC2tcqGbuWZA0JoJDj9Vtraoy+AG1TP/vzj1SmXLVcOVHNLoJoTpBjmrlBPAbbuE/744YDd",
  "ozkB7OWYC9TyViBycLgKf/JwyP0vC+Uo/5lILvjDtfzZLS8Jv3dfyK4hIXIm/GYB2rASNPFw5UAeBA905ku/e1T4u58EPLo7F/zI",
  "2S6xWQDaryQilNwVevhlYfsgxC7/bB/Mf1aO8mdM+BcOoS3BwrpDXqFQd4Em5Dxy+c+8mttjFmCJWANtQAyDEcBgMAIYDEYAg8EI",
  "YDAYAQwGI4DBYAQwGLCNMFr2NMzkOUmd/RnIK+UMRoC2EHrv0TQDBQ0EdOLUi049p4qmHs0UBCRw4JyRwQjQooKvWhd6xRUiouXd",
  "BF2dROUOwjAm6N5J5g8DEHRXqFyxlo60RjI8TjY4SnpwGF9NQCQnQ/07DUaApm8DoUmKBAFRfxfxQA9RbwVXjMEJTpXEOwrO0yl5",
  "X7iC8wQ9JWJXJBzoAa/4sRrJgSFquw+RHhhG0xSJgqnaCYOVQzeb1tcsAw/x6mV0nD1AWC6CEzTz9WKffKk9wvpwlIpkAAxpwLa0",
  "Ezcp2fkBYQnyuuh0eIzx7bupvXoQHEgQmDUwAjQXNMkIe8sU168i6qvkP0t9LvQNDvhW1ZHVTUaAUpAGXUJVAUHCPBZI9g8xtu0X",
  "pAeGp6yBwVygRfX1vUe9Uty4io51K5HAoUmaa3GZ3h7rSBTFT/NlpHGT3DpxJogU9XcRLisz/tJrjG17DXGSB8pmDYwAi+LypBku",
  "CilfchbR8m40yXLhn0dLB8/M5GgcW8jkdxc3ribsKTHyxA58kiKhuUTYRtjCC39QKVLZvIGovxutpcfm8o/8FS9ykt3QJyxCLSXq",
  "76ayeQNBpZhnm6yPihFgwYQ/SQm7S3Rt3pgL4CxaXwQvoAnqqqJOT+EYgkqRrs0bCbtL87Y8BiPASWv+sKdM5dJzkNDNqH3r211a",
  "E3WpqJxZ6Xvx/Rs2/1cpjAe9nIJkZn0sEjoql55D2FM2S2AxwGkOeDOPK0SUL16HhGGe9mwk/ILPUOeB9d0Dz/7OJW+798OXvf05",
  "4PC7b/nsqsf27dgcIKp6kleFSZ5ilTCkfPE6Bh/9ee6KBRYYGwFONVTBOcoXr8MVopk1v+Croq6vUNr7B1dee9tHN//6U4BkWRYH",
  "QcDVZ1/w5GP7dmw+1fsPE8Qc+r9tJvxGgNPj95cuPItwWQWtJTMKf03UXdh7xuPfvu4T/95f6hkCCsDYjsG93f/2k3t+7b7nt/5S",
  "6AU9le7nhGu2rELnpjWMPLUDiUIjghHg1Al/4Yx+Cmf0zyL8klXFB5cPrH/kuzfe9DWgCLgDY8PRJ+756jse3v70NUNZteIUwtNx",
  "SaoIWksonNFPemiE6sv7jATzIYDFTLM08RFBfUZYLtJ53pp8Q2pGt8cHVwysf+TOG2/6+nBSLZejwshtTz187l898O3f2lcbWR6r",
  "UEA8iujpuiZYBE09neetITs0QjY2jrj6HoG95xkIYGsw8+aT5KUIxU1rkDBo6PdPuD2XTwl/qRwVBj/9vVvfeusT91+vIEV1mUed",
  "LkTWTT0SBhQ3rWHkpy8iYhZgVgLYDSWzuRS56xMtr290zSD8Fyxb88R3b7zpa3XNP/ipe25529efeuD6SEVF8B4NFjpVGy3vpmN1",
  "L7WX9yGxuUJmAU5Ak7pCRHzWiryaU47N86eoWxZ17r/thk/dChTLUWHk09+79a1ff/KB6yPEC4jqIuy1CGjmic9aQbb3MOozzAey",
  "GOD4cv61jHjDSlyl2Ej7qwrqcP6zb77+lt5ieQSQ/3jiofNueeKBGyLNfafF87zrexaVIvHa5dReeBXMCpgFmDe8R4oxweq+hoGv",
  "CDou6t659vX3/sYbrnkGKO08vKf4mf/5xkfqO8AsethZD4iD1X24V/ZZqcTMMYBphUbaPzh7ACnG0ED7ZyD9UWnfF977sf/Osqwc",
  "BMH4h27/598d8bVyjHhtlhKTOpHDNX1k28wKmAWYp+9PISJc1Zdf8dhA+6ei7gPnv+merkJxCAi/+KO7Lnpq/66LY8Qvis8/G5lT",
  "T7iqD//yXrBY4FgCBFYOd6TAJBmyYhl0FCA9SvsLPgO3PC7v+Zu33/jj+mYXX/rx3R9s2huNvIeOAmF/F/rafrDNMawadLbdLyfI",
  "QG/DYk0BUlHev+nKe4EqUL3p3m9cvrc2vCLMi9tcs85LBnrrt3Kb8Ns+wEyZE59BpRPpKUPmG/n+biAu765r/wLAHc8++vZQpXnF",
  "ql7FKj1lXKUThkfBBUYEswAN1LvX3P1p0HWh7vtz9boLHwHGgOpn7rvlir214RUBeLSJ11IVgiCfm7eyiCNjAMsCTbk/kcP3dNWF",
  "5Ejt7xVXlLD6kTe+8yd17e+/99zjVwXaKof3FXq6CCKXn0g2ElgW6Ajtn3m0VIRiIQ8cj9X+sr67f9sbBtbtA+SbWx/c+OrIwTND",
  "RLUVLKn3+dyKBWRkrH5oxl697QRPtjL0aG83hCEkx5Y8e+Cqtec/PnGn3ZZnf3RR5pBQ8WgL6FNViCLo7UaGR0AsDjALcET2x6Hd",
  "lUYpQvWKK0k0fv0lv/oMEFSTJH5yz84Lmzr4nYEE2l1BnDPhtyzQUdqxEOUukD8y+zPh/gyUe16+cPnaAwDffe7Haw6MDy9vGfdn",
  "ehOvUhFXiMBKI8wFmp7+9MWO3EVoUPmpwObVG54EMsA9sO3xc1vK/Zl+QXEUocUOXG0QXLjkLYHVAglI5vGlDtQ5JDuqXEBzPbm+",
  "b+We+hHS0a2vbT/ftairp85BqYPg8KH8iM4S3xWWTdddrEs9AJY0ZXzDOpKBFUjS+Mxv4Fy1Uug8eGZX366f733l9VWfdkj94GRL",
  "xQBRRLR7Dx0vvISGVhZhLhAKYYAvFo9Jf05H6n1h//jwyr3VoZWhF4Tjae7ZXOlQXyxCGCDYptjSDoIVFIUgRAtxHtLO1OIQCBWl",
  "lQLfRtZONZ9rEECWIpNdrC0NylIsBHGZksVR7hvPzRdpqaB3pnk4B3FEMJrU7ywzAixd/18VjUM0CBDvWQopXw0CNA6REV3yd48t",
  "+RhA0NwnnhCEdl+Q+hx9sYgcPNSqkYylQU9VCtSJomGIiiwZOVARNAwJRPGiS3ovYMmXQggsDdfn6Hl7n88dywK1n0TPW6EpEghZ",
  "ZzHP7SwV4VfN5xxIfjOlnI61tRhg8V6wA5nXxBQRV98QYmmlf8OQIHCom18QoKqotp/JaC8CKDgnjIxlvPrqOHNnNgXSjMKqFNe1",
  "RMoCVBFRxkdTtm0bgXDusmjvYfXqDkrFAN9mJ8pCab+GzvhMGRpKcHP5d/X+n704wjjMxWAJZIEkDklwDA4mSDw38b1XfFaYXBqx",
  "I5HNS4BQIBAlCGRuAgBaCBh57AVGn96xNM7LKvnt9dWEoBDUhVrmrKQORAlFQbStdETYzunu+Xk0QrJvMBf+pQQn+aXeOr+1xLJA",
  "LaPcEMA5Ny8LAOTnY5dcQlCPL1tWX1snmAWg6S9z9IyNjIAd/TtFB4Y8mY/bMjwKA2mn9KdjfHyMS8/bxBc+/hGqaRWx/h8ne4SG",
  "Qljgq3fdzHM7n6WjUETVmwVoXu2f0tfTw5uvugZqI/mmgOHkmgXHJe78wW1k29O2q50LA9c+s3FOCRz4LCEdGWK0OoozAnByx4g9",
  "nQWPzxICB4FTpI3cyrbaB5iobXEiBM4ROGcEOOmyCerrKJPrK7YT3LwukLRZlqIZ11ZsJ7i5LYC0QLo2r63RiUu280+LrK3YPkDT",
  "7u0QNLGG8nWhj4KAQhxDUM9BZCnVJCHJMkQE14QTkPraujZjQPtZgCY94515T6mjAwkjDg0e5me7drL70EEABnqWcfbKVfR0daNp",
  "wsj4OIFzTbu2FgNYDHAcJRm5m1MuV9j6wnN8acud3L/1p+w+dJDhsbH874pFBnqW8ZaLLuFj176Pizacy+jI8KR7ZDGAuUDzdoFc",
  "E1kAr0roHHFc4M9u/he+tOVORsZGKRQ6iMOQSmdnvdrSs3PvHr5815184/57+di17+PvP/RRarUqqfdN4RJNL4VoMxdI2+qA+8Sn",
  "GYQ/CkPGazU++Lef465Hf0i5XGZZVzeZ96gqftpRzEIU0VkokGQZ/3Dbt/jZzh1885N/QUcck6TpopNg+tq2k8y4o01bu3zmLgTz",
  "Ux+O4/njePkuCPj4zV/krh88RG9PDw5Is2zSLTraVUqzDAf09vRw1w8e4uM3fxEXBLOMW0/LuOfjArXLpz1dIJmrvVUAQZzbcvXg",
  "q8zc5lPBFeoXSgA+AU1m9QPSLKPS1c0td2/hK1vuoK+vn1qazjtFmqQpfX39fGXLHVx9wev57Xddy9DhQ4RhPDVuFHwtv7pvPuPW",
  "rD5POWECOMsCtfo+gIKLIRlGhx6D2iEorkYq54KEoOlRvy3gQnTkJRh+EVyEVM6DjoEZhUmBKAwYGhri83d+h7izRHoCXSdS74k7",
  "S3z+zu/wgauuJoo68ckgDD0GtYMQL0Mq50NUzonQcNwvwsj2/Eels5HS2fXLstX2Ado9C6QzCL+O7sLv/BbUDkxqUilvwK29AYKO",
  "IzWqBPhXt6D7H6lXgCnsvg+3+j1I7+Xgx48RB+89neUy9zz8EFu3PU93pYssy06gh62ns6ODx7c9xwNPPM17L13H4ee/TJAennoo",
  "7sWtvQHpPPNIEhwz7noXvL434VZdWyf68R81bdMsUDsFNIqTRkFa3e1JhnPhTw5DWJ50e3ToOfwrt+PO+s2cAOoh7ET33I/ufRCi",
  "7iNuC/av3I6Le5Hy+mMsgaqCOB58aiuqJ9dIVFQRddz7v9/nPcsfhdogxFPjJjmM3/ktgvW/D2Exd8/CUuNxA7r3QTTqQla8BdLR",
  "46qUFXRyfWkrmWlg3trh01D7D/0sdx+C4pSgawZhGR3eBmO/ABfl35CN4g89Xn92WjAp+R3Ceuixhn01nQikKc/s2gEuaBjwHtce",
  "QlBgdP9WqO7PhXz6uIMi1A7m83Lx7ONWhaCY/102OhUbnKAL1C6fpbERpkxqzHolTgOfI0WTIaS4OteM2ShkY8feJT7RPzQZrBOi",
  "8QIGp2Bhc34p6/vLiAtRrR3179XnkhyuX3Xj8jE3GvdEO+xsDLIqhKV6dkisGK7dguCZHwjm7qg132+b47tOpZNQS+dIYx4xlrlW",
  "4cTDWCuGa5E0qJuxf82pFEtdUMu2WGORRmtrFsDKoVmKTYTb0QK025HI0Cl29/Hpsa6h07Y7Euns1Rqw9uhLqRTCYKUQZgEMhvZr",
  "jOWmH9sznJa1DWwfwLJAlgWyYjg7EmltUcwCtKYFaPTUbL91PM8u9OwWbtxt3BZlKVSDMu2EVDZVUDb99WqDOvmJorMjdlulwe+f",
  "ftGfGrccO58FGHe7VoO2lwvEbCZaQSIIO/PP0QTw4bE1NUFxWq3NNEHyLj87sEBIVOrjTo6M8MVNzWv6+GYa90QF6Qno8En3B+sK",
  "0RL7AHp0kVtWRXrfSNBzySxfENcPlgBBTHDOh5mxFbK4vP7+NDoE+WmChK0HemDdHxKNjeIa9QtyYV7hOa9xSz7P46gE1aP3Aeyi",
  "7CYO1GZ8rRMWIJ7jLqAGmnS21uELagGg4dWXCzBumW5h1bJALegCTeuSMGft43RB0fk9u2AxgC7KuM0FYnEvvJtPy0MnuUlzKOr9",
  "Cdxkoif9rGr+7zp00mXQE1zjyRJkdLKZbuMTZnrayrhVPerz+YQTG2Hzav7bGkRpicZYE8Jf83nDqdmaHFUzT6qOMC6TIshxHv07",
  "6bH6DIlLjPkQX4PhGLIT9JQCl4ckYz5E4jJBJjgXLLDyyQjjEqk6qpnHZYqfRbGICLFrHSvRGjGAQOphQ5ejtyCkM1znK+JIagVW",
  "Fkc4uOuHpGl1wd+EeiUpFNhUOsTgGUKpw89K2tktgGdkXPLv2vVDxqtVZKFNtipjYYH1xRFKAwWiOEC18VGjQGAwUV447KeKEptc",
  "v8offXKTNrtfX/NwwbKAqwaCeayn4H1GNakt6rg74pjAuZN+/0LeWXq8trjzKURx3frorK5PIPDkAc+je9KWyBg1vQWQesnqurKQ",
  "KYxnc/mgiogjiDoXTfkIUPV+ai/qpF3AxZ9PTT2a6jwOJcE5FccT++vvqskFLCyELUAAP3WR+3y7Py/mVZ7Kqc+WtMp8BEgUoiAP",
  "/pueALdvlabf3BpL4cKrhbUVqGZW7EYTX/0UCKQZbHlaGKrmgXwz+9jh9gPNT4BqAmOJCX6rwHvYeVA4NA6RA28u0MkRIPW5SYX8",
  "z4ERoTkFv/6+oiD/dIQtYAGa/dZvrf/nP5/1/PIZAf2dJmjNvGFZCOFfn/HsG4XOaCp2a1oCNP9N5VCM4e4XlEwzzu8TiwOaVPgj",
  "B7sG4e4XPIWg+YUfQEpXv05pkUrP4dqCluEbTjBtV4pbZ7hhqwzUK5Rj0/ytkArK1Ahw2kjQRk3JDNYXyGAwAhgMRgCDwQhgMBgB",
  "DAYjgMFgBDAYjAAGgxHAYDACGAxGAIPBCGAwGAEMBiOAwWAEMBiMAAaDEcBgMAIYDEYAg8EIYDAYAQwGI4DBYAQwGIwABoMRwGAw",
  "AhgMRgCDEcBgMAIYDEYAg8EIYDAYAQwGI4DBYAQwGIwABoMRwGAwAhgMRgCDwQhgMBgBDAYjgMFgBDAYjAAGgxHAYDACGAxGAIPB",
  "CGAwGAEMBiOAwWAEMBiaCP8PIhS5L2OjggsAAAAASUVORK5CYII="
].join(""),
  "/icon-512.png": [
  "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAzr0lEQVR42u3deZScV33m8efe931rr960WbIl2/K+4BUbQ4AwIWDG",
  "JITthDNDGDIhZA6ThCxnZkhmBkjInCTDmSwTAhmCw0ByEpZJDIQ4YJyY3cYEgy3vq2wtlrWr1WvV+773N3+81ZIsJKslV1d3VX8/",
  "5/QxRku3613uc+/93Xtd84arTQAAYFnxfAQAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAA",
  "AAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAg",
  "AAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAQAAAAAAEAAAAQAAAAAAEAAAAQAAAAAAEAAAAQAAAAAAEAAAAQAAAAAAEAAAA",
  "QAAAAAAEAAAAQAAAAAAEAAAAQAAAAAAEAAAAQAAAlgknKXKSd1IwPg8ABABgsB9uVzT8mUkHWtJUKlViiQwAgAAADHCPfzYrGv7R",
  "svTT5wX9wUszraqYslD8HgDLW8xHAAxWrz90evwXj5l++rygF68NunjU9Pt3xXrkgFOzxFQAAAIAMDAiJ81kUuylX7ws6O0X5arF",
  "RSj4wmavP7vXq5HQ+AMgAAAD1fhPptKZTdP7r8117RrTeFs62JKckz68KVbsi/9tBAAABABgMBr/8bZ0+UrTn7w802hZ2jtbNPZD",
  "Zemftjg9vF8aKkk5jT8AUQQIDETjP5UVjf+HXp6pmUgTaTEN4FRU/N/8VFT0/Pm4ABAAgMF4eFu5tKoq/cFLMzVL0kxehAKTVIqk",
  "bRPS3budKhFD/wAIAMBAsM4a//dek2lNrRgJiFzn10wqR9J9e732zUqJZwQAAAEA0CAM/U+0pbecF/SK000H21LsjggHnd/z5IRj",
  "3h8AAQDQgGz00w7Surr0cxfnmkqLpX5H/540SE8cdPL0/gEQAIDB2OxnOpWu3xC0tia1jrOzn0k62GbXPwAEAGAg5CY1kiIAtPIf",
  "7v3rqKkCACAAAAPQ+5/JpEtXms4fNc1mz/0QM/8PgAAAaDDm/7MgXbPaVImkcJzfZyoq/zcOmYIxDQCAAAD0NVNR7X/BSDjhqX5O",
  "0ul1owIQAAEA6PsAYMUGP8MnONHPSWrnxYmAlfj4IwUACAAA1AfD/yaNlKXTm6Y0FPv9H69WYDaXzh81nTlU7BjINAAAAgDQ59MA",
  "8znSN7fiAKBXnhHUzp57tQAAAgCAPhgJmM/yPu+kVia9an2uesKKAAAEAKB/G39X7AI4mZ64R+9UHA507oj0+nOCJtrFKYEAQAAA",
  "1H8rAMZb0o5JVxzwY/PbN+Bdl+Y6d0SaZioAAAEA6M/h/2DS7lk3r4Z87kyAZkl63zWZnBVTAWQAAAQAoM8ESXft9odGBTSPkwMn",
  "U+nq1abffGGumaz4c4wEAAQAAP3S+JtUiaW7djntnZUSN/8QMN45Pvi91+Sazop9AjgrACAAAFB/1AGUvbR1Qvr2Dq9aMr8lgXMh",
  "YF9LevO5QR/+0UxjFelAuxgJiNzJTQs4MY0AEAAA9DwEOCf941P+pOfzI1ccEfzSdaZP/niqnzgraDItRgdyK349ckUocHr211xQ",
  "iFxRV8DmQkB/i8rnrfstPgagz0YBImnzuNMlY6bzR4td/+Y7pz+3S2CjJL16g+nyFSbvpB3TTvtbRcOehSM2HVIRDmbzYlnhbCat",
  "qUlnDpn2zLrj7kYIYGmL+QiA/uS99Ed3x7piVarESbnm3yOPnJTmRR3AS9aaXrou15aJoO/tcvrBbqenp5y2TbpDmwdFTlrfMJ1W",
  "N71wtemKlUG/eUeszIopiRMtRwSw9LjmDVfz6AJ9aK6w703nBP3Odbn2t06tqC/Y4VGFalw05mmQ9s0eLjB0kkYrxd8/Wjb9l2/H",
  "+tQjXiNldhgEGAEA0FNze/3f9LjXRWOmn7kgaM/Mye/2Nzd1kAap1TpcHDRU0rOmHaZSaawi/dm9kT79qNcwjT9AAACgRTseuJFI",
  "v/e9SN5Jbz0/aO/ssxt2neIZA5kd/h4maXVV+utHvD74/UjNhGF/gAAAYHFXBKgYuv/df4k0k0pvuzCoHYpiveez979TUQxYiaWS",
  "l2683+uP7o5UjTXvTYgAiGWAABY+BHzw+5Hec3uk/a1iuF4qhulPprdudnhof6wi7W9J77k90ge/XzT+jsYfEEWAALQUCwNPr0v/",
  "4dJcr9oQNFQqlvbNZ93+XDFgOSr2C7h1i9dH74u0fUoaLjHnDxAAACzpENDKi3X754+YXrXe9GPrgzY07IQNeOSkLZNOt231unWr",
  "0yMHnCqdQEDjDxAAAPTBqYFzRwG3g5R46U3nBv3G1bmm0x8uEAwm1RLp9++K9HePeaWhmPevxoeXCQIQRYAAtOTrAnKTyrFUd8We",
  "/0+MuxP+uSfGnTKTRsvFKgB6/QABAECfLhPMO9W+5Xk87eW4+L0nWzgIQKwCALA0RwTm06Abw/0AAQAAABAAAAAAAQAAABAAAAAA",
  "AQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAA",
  "AAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAADokpiPABgwzh3xL9b5hxVfJ2LW+SNOcp1/HvlrAAgAAJZCY39EI20mBZOF",
  "vGjEXScMJF6uFMvFQVL+3H9dHMmVvORyWRoOBwInOe8l744IGHYoXwAgAADoVaNvJsuDFOxQ4+2rJUX1iqJGRb5Wka8kikqR4lJF",
  "tWRcyh+VnD/235kH1S5ar+Fzh1Vtzypv5wqzqcL0rPLJWeVTswqtVJZmxZ/xrggFzhEGAAIAgAUd2jeTZUXP3HmvqFFVPFRTPFJX",
  "PFSTr5TkkqjoqVvRS/fB5EIkF0cn/hZxJGex4lJV3rvDUwHBZGmuMNtWdnBa2YEpZQenFSZnixEH5+Qif+hnBEAAANCF+XzLg5Tn",
  "ckmkeLSh0qphxSN1Rc3q4YY9mMxCERCO6I7bXL3vvGsAipEFy48aIoicokZV0VBN5TNWyrJc+cSMsgNTau8eV35wWtbOpMgXYYC6",
  "AYAAAOAUe/tpJjmnqFFRac2oSmuGFdUrUuSLBj8Ph4fk53rrRxfvHTE8HzpfR/uh//+H/o7OXxOClNuhnzEeqSsea6hy5irlU7Nq",
  "7xxXe+d+5ZOzxShFHDEqABAAAMy74W9ncqWoaPTXjSoZa8qVYim3TiOcHdHgO81vza+p5sIx1/8GSTUX5E80kX9UMDg02uCconpV",
  "1fNqqpy5Sum+CbWf3q9038HivyUhCABL7nXTvOFqnkhgyfT4i2H+0mmjqmxYpWio1mlo807j6X6oYz6fmsFcTk2X6Zxo+pgjAHOh",
  "4PG8pgmLFclOvqavU3Mg5w5NS+QHpzW7Zbfaz+w/9N9GEAAIAAAOFfblcvFRDX8wWZ4fY23/qQlymjV/3PxgkirzGQWYVxjorEyI",
  "ioLEZwWBzn8rQQAgAADLtvG3rKigL68bO0bDf/K9/RONBLgTNO52wt9xaqMCRweB1tP7DtcIEAIAUQMALJdefygK/OLRhqrnrVWy",
  "YujQ/1c0/K7r39Y6Dfxi7FlQrGIwRY2q6peeqdLaUc08ukPZ/skiBHhGAwACADDovf40k0ti1S5er/IZK+W8W9CGfyltXjQXBJKx",
  "puJrGmpt26OZx3Yc+kwIAQABABjYXn+yeli1C05X1KzK0ryopB/Uhv94QaAz9VE5a7WSFU1NP7xd6a5xRgMAcRogMHhz/d6pdvF6",
  "Na86R1GtXGya06UCv77d4KidKaqV1bzqHNUuXi/5w+EAACMAQF/3eK2dKR5rqn7JBkXNiqydL9+G/1jhKC+qE4rRgCFN3b9F2b4J",
  "uVLE+QIAIwBAPy7vKzbKqZy9Rs0Xnnu4139otz4csTzh8GjAC89V5ew1nTMPCEoAAQDoq15tMa9fv/RM1S5af/jkPhqzE39uZqpd",
  "tF71S8981mcJQEwBAEt9vt+XEzWuOFvxaEPWTosGjDZsnkWCkrVTlc9Yoahe1uTdmxVaKXsGAIwAAEu48W9niofrGrruAsXD9c6Q",
  "Py0/nyVAAAAGen1/smpYjSs3ypcSqtm7NZpSStS4cqOSVcOHTkcEQAAAlkxvtbx+lZovPEcujoqtfGmoulQXUJwd0HzhOSqvX8VI",
  "ACBqAICl0/hvWKX6JesXvXLdHXEm38BtomSm+iXrJUmtLbuL45GpCQAIAMCSaPy1KEv8zDmZTC53xXf3NqDFgVkgBAAEAGAJNv69",
  "7u07WZB825lzThqLa3vlpPH2zApvxVjEoH30hABA1AAAy7Hxd07BSZY5cy1nvhKXJq5dc84d/+nFr//Y/b/ykfdef+5VX82cybnB",
  "3UdvLgSUN1ATADACAPSw2r+8fmXPG/+5+f22M+8lra4ObX/NBVd//Z1XX3/vxtHT9kiKJOn686549G8fuD03s2iQL8WhkQAztbbt",
  "4TRBgAAALGzjH482Vb+4p42/OSfLZF6Szhle89DPXvnjt/781a96VNKMpEorTRuSVE6ScP15L9wxWqnv2TM7uSaSgmxwR/osC6pf",
  "vF75VEvZ/glCAEAAABZmTXo8UlfjyrOLNsZswYeenVPIJZ87c6sqzR3vuuZff+5d196wqfPL5VaaNmLvrZwkQZJaaerLSTJx4crT",
  "H/r69ofWxOYG+zwdM5k5Na48W5Pff1zZ+DQ7BgIEAKCby9CCXBKr/oKz5JO4F5v8mFMx3F+LSpOvv/BFX/qD17zjm5JaaZ5XQwiu",
  "nCRhruE/SvTi9Rc9/M1tD/2obMA3IO5cG9+5NgfvfETKc8l7QgAgigCB5ycEyXk1r9pYnOi3wI2/cwrm5Nre3GWrzrzrlrf91u/+",
  "wWve8RVJrpWmtSSK7DgNv2LvTVL5dRe/aHPNJbOhWAVgy2F0JqqV1bxqo+R8cc0AEACA51V5F0y1i84oDvbpQeOfOvOlKJ5+9zWv",
  "/fgt/+63P3ruinUHp1utpjpz/Mf7s6009VkITpJtHD3t6fUjqx7P/WCvBvihKZrRhmoXnSELxuFLgJgCAJ7Xcr/K2WtUPmPl4VP9",
  "tHCFfi1nfn19bPNHXvsfPnnN+gu2t9K04b23WrmcP1fD35kOmJZk92zffNrXt95/yUzWqjqTBn4a4OjlmWesVD4xo9nNO9kjACAA",
  "AKfYoxxrqnreugU9hMZJFiRlMv+K9Rd99dM//Z6bJOXTrVZzng3/ZCtNG//nX7501S2P/+DKh3ZvvWzGsoo3KSqKAN1yW6lRPW+d",
  "svFpZQcmKQoECACATmre3yWx6pdukOtMAyxEAHCSBSdnzsLPvuDHPv27r/53t0pqttI0Pl7jf2TDL6n2vtv++kc//+B3Xrl7dmKt",
  "JMXBqeRckMkty4FwMznvVL90w+GiQDYKAggAwLxa5dzUeMF6RfXKgvX+iyV+5ktRMvN7r3zbn73lspc/ON1qjZTj+JjV/Xmeu6yo",
  "/p+WVJlr+HfNTqyNTCrJhbmDgMyWcX2Pc7I8KKpXVL94vSbv2SwXO4lBAIAAAJxw3v+s1SqtHV2wbWYPN/7xzB+95h0f+qmLrnt0",
  "stVqNp67159FUTTzf777pSs/8i//+MbdsxNrvUllHertU9R71FRAae2oKvsnNfvkLuoBAAIA8Nxnz0eNqqrnrpWleQ8a/5//0E9d",
  "dN1jz9X4T7daUa1cnnz6wJ7RX7j5I2/9wY7N10lW9Php+E8QAnJVz12rdM+E8plZuYh6AOBQAGBqDJhjct4X8/5xtCBL/o7T+DeO",
  "1finee4kqVYuH/zYv3z5ij++84tv2duaWlW2Ymqfhn+e9QBxpPqlGzR512OdCRI+FqAIAHwGwKEh48q56xSPNRZk6N9JNt/GvzPk",
  "n0rKfu5zf/LGWx7//g2SVJELgYb/FFZzNFQ5e41mH3ua8wIApgCAo4b+mzWVz1q9IEP/TrLcyc2n8e8M+c/umzlYe8tnPvjWTXu3",
  "XVkxZ5JE43/qUwHls1Yr3XlA+dQMUwGAeJkAKsrDnSrnr5NbmD3kLTgpci79w1f/3J92Cv6eq/Gf3jN1sP7jn3jfr2zau+3Kqvnc",
  "tEyX9HV1aaBX5fx1Wg67IwMEAGCevcPSujElq4YXat7fcpl7+2U/9tnXX/KSh45X8DfZKfb7woPf2fjyj//Ge56ZOrC+ai4Es4gL",
  "1Z2pgGTVsErrxhaswBMQNQBAn3QMQ5Avl1TZeJosC11vFLxz+YwL0WvPuuLLH3jVz/zzZKs1cryef6No/M/9tS/f+MuzeVZN5EIw",
  "Qnp3Q0BQZeNpynYflGWZHCEAyzkAeO5/LOs1/7kq56+Rr5a7vuGPdwqzLkQvGD1908ff9KufT/N86LmG/eca/3an8Tcafy3EDo++",
  "WlZ14xrNPriVvQEgpgCA5VodPtpQfPqKrg/9O8lSmV9Tbu646a3//ZOSYn+cDX5q5fL0XdsfXTPX+Ec0/gt/3U9f0ZPTHQECAKAl",
  "uOZfUrJx7UIU/pk5Weyj1gev//efGCpXJ1tpmkRRZEev8y8nSbZvZrLxzr//8M/P0vj3tCAw2bi2U1XJCAAIAMCymguOVg4rWtHs",
  "+ty/d7K2M/+mC1/8xevPu+qxyVarfvTe/nmeuySKgqT8+k+895d3TB9Yz7B/j6//iqailcMLUvsBiCJAYIn2ACOv0rlr5UyyzjLA",
  "bu3013LmLx07454/vOHnb22l6THn/YOkSGr/5F994Ge3Te8/s2wU/PV8BMik0rlrFfZPUAcAtgIGlkPvT2mm+PSVipq1bhf+WZBc",
  "3ZcmP/7Gd39KUhJ7b8da7tcolw+++4sffe13dz1xXYXGf1E3f0pOG1W2fY/EDoEQUwDAQPf+FUeK16+She5ureOcLHPmfu6KV/7t",
  "huHVe6dbrdLR8/6tNPWNcnnqM5u+cfFND3/np8rmghkb/Czasc/BFK9fJcXsDAgCADDYvf8sV7xmVK5Zk/K8q0P/7c7Q/3/9V2/5",
  "ditNG7Wjhv7zTtHfnqkDQ7/9tU+/3WTeFY0/AWCxEkCeyzVriteMSqwIAAEAGPzev7rb+7dgchUXz/6PH3/b5yQl/hhD/1kITlLr",
  "33z2f/3MvnR6RSwX2N538TOAGAUAAQCg93/Kuwl7c68++7J/ftH6C7ZOt1qV5Kih/+lWKyonyeTvfvUzL7lv37bLO0P/PH+MAgCL",
  "Jo4ciRfL5MCfxHe99++cQibzq0qNXR99w7tvkXTMof9audx+cv8zKz9+9z+/OTZnzPsvzVEA27WvWKPB1QEjAMDg9P79qpGu9/47",
  "q8n0rmv/9d9JarXS1B9n6D995+c//Jap0G54dXHdIbo6CuBXjTAKAAIAMFC9f+fkTxvr6hyvcwqpN3dmY+Xj//FFr707zfPq0Rv+",
  "tNLUl5Nk+iN33nzFfXu3XlFi6H9J14j408Y6jb/xeYAAAPR/7z/Ijw3Jjw1J3dv1zczkIvnsP73sDZ+T5EPR09dRVf9BUvnPvvul",
  "N3laleV4nwAEAGCQenZzhX+Xr9zwgzdd8iMPttK0cnTvvzP0P/XOz/3Ja3a3J1fHckbvf/mNFAFaskWAvI4wyHO7IUhD1W7P7ZqZ",
  "XOJ89usvfcNXJJWP3vGv0/tPH9v79OrbNt/7iiQ4Y8lf/9SKRENVabolec90ABgBAPqzujvIrxrt6hrvud7/Zas2/ODHzrn8yVaa",
  "lo/e8W9uzf+v/ePHXj9lac07Cv/6aa8Iv2q0CI9cMRAAgD4UglRK5E5bIeXdnftP5LNf/5E3fEXH2O+/0/tv3fb4PWfds+upq0qB",
  "ZX99NQqQh+KeKSXFPQQQAIA+e5EHk1sxLFVKXXuRz/X+L1lxxqYT9P7TP/z2516dKsSO3n//BcdKqbh3glEMCAIAoH4r6DKTWznc",
  "9VNknUlvvOQlt0uKjv7lI3v/m3ZvuTKh99+/GXLlcGfaiBoAiOOAgf7pxZnUrMmNNKW8O7045xRSmd84tOrRd17zmvvSPD9m5X8U",
  "RYd6/yXHuv/+nAYwuZFmsXHU9KzkeVFiEAMAnwEGcvg/lxsbKs54T7PuDOOanHnpzZe89KuSQgjB6Yjh/7ne/z8d2ftn6L8/WZCS",
  "WH5sSDY5LUUxSwMhpgCAPqnk1qrRbu77b7mTW11q7PzFH/mJByRVjy7+68z9tz90+9+/ss3c/0CcD6AuryABCADAAldxq1mTGrXi",
  "f6srw/+WOdPLzr70jkTRRCtNffTDvf90y/iulffv2fqCJDgx99/v5wOE4h5q1rq5igQgAAALOQLgxoY787bWraV/vqq4/QvXXH/X",
  "c/T+Z3/rn/7mFZOhXfdOgd7/ABSSelfcS4wAYADFnuOAMYDH/troUNeG/52TtZ25S1aefu9la87e2UrT+pHFf53ef54qb3x32yPX",
  "xEbvf6CmAUaH5BPPMcGgCBBY2lu5ZrLhplSvdG/YttOYX3/uVXcd65c7lf+zf/KtL1yzN51eUTKK/wZqGqBekRo1ufEJKaYYEGIK",
  "AFiyBYBjI5KPujb8nzu5leX67nddd8ODkipHD//P+YeHv/cS5yQ5Fo4P1jRAVNxTNPwgAABLufo/lkaHuraP+1zx32Wrz7q3HCUT",
  "rTSNjlH81/r6k/etf2L/M+fHFP8N5HkSGh2i9w8CALCUT/6zallWLXe2/u3O8H9kstdeeO09kmIdY/hfUvszm75+ecuFxFH8x30F",
  "iJ0Agd721PIgGx0uempp+vzn/51CLvmxcmPXv738R5+UVD565z9fTAeUvrf9scsjOoca2JGlJJFGh+Ump4opAa41KAIEltJcrZdG",
  "mt079ldSMfx/5n2Splpp2jwyALTS1JeTZOZv7vn6Bdun9m+Ii+I/RtUGNQSMNOW2e84GgJgCALTE9v6vlGX1Wmf+f+GH/zuyf3jo",
  "zstzJ0fxnwZ4a+lQ3FuVcnGvAQQAYAm9oBu1zhnu1o3uf8id3Fi5vud4w/+df6/du2vLpbHR+g98wCwlxT0W2BUQBABAS2mI1pqN",
  "zovZujf8v+bsTSqG/5/1rHT+vfVXP7ht477W5KrIZOLUv8GeYnKuuMdYCQANzE6AfAjo7/eyVCz/y0aaXR3+95JecfalD0qKjvO7",
  "sq8+senC3MnFUhDL/zToo0xhpKk4jg+HTK44KAIEtHhjWHmQ1aqd+dnQtc1/hqLKwZ+8+NotkkpHb/4zV/1//66tF1L9v0yEUNxj",
  "1bLc9IwUeeoBwRQAsJjr/1wICs26LOrOsa3OyXJnOmN45ZOn1ccOpHn+rM1/0jT1SRS1v/rEvet2TO1fHxV7//MsaRlMM0WRQrMu",
  "x34AIAAAS0St2tXCLJN08ar1j0sKodjs53BHsJMDbn3srnNSF6LO5j9YLlMBtSqfAwgAwFLpleWNWqdX1pW/0pfM5z9x4TUPSiod",
  "/ZB0hv/dnVsfvZQLsMza/xCUN2pdG20CxE6AgE55XtbK5aIGwOx5jwK4zu5/o+Xa3lefd9VOSUly1NG/SRSFg62Z5tMT+zZEwYmT",
  "/5ZR79+suNfKJblWq9h8CujfVQCkWPTvC9mFoKxWlqKoWwWAyp1pw9CKLZJmp9O0VjsiAHSO/k1veez7GybSmaFIHP2r5bYjYBRJ",
  "tbKi1ozMe0YCIKYAgEV6IYd6resv4n+18bK7JU3VkiSXinX/rTT1aVEPkH3zifvOyTy7/y3LKSfvFeo1Gn70/wgAHwH6+mXsnKzW",
  "xZexyUfm9LUn7780ipL8FWdfsv3KteeMl5NkSpKVpUSSPbB76zl0+5fxfVeryTpTAgABAFiETYAsihSqlc5AvOtK9b+XdNeuJ667",
  "a9cT1/3vO77QHirX9p01unrzxpHTnn75WZc8ceHqM8a3je85q7P8jxygZTbtZKZQrciiSM5YDYg+vp0v/OkriLDoz+N/Q1AolzXz",
  "gouLYqwu9sbmlvYFkw/OFFwRDpLgVPbxTDtkrAVb5rsCVu99QH6uEJC3KFgFACxSTyyEbo/y+k7OsNjckZsO+1bIqjw2WvZLT1Wt",
  "yM/OFlMBJACIIkCgpy/ivFbteu//6KhhkjOTPzIU8OEv85UA3hf3HjUAIAAAizMKECqVxZqAwDIXKhWOBQYBAFisXphVKvTCsDjT",
  "AJXKQo8+AQQA4LgHs5RLxfw/PTGotxtQhXKJLYHR1+KI9yb6cQmABeXlkiyOeQFjcQJoHEvlkqLpacl5CgHBCADQi/bfmcmSuNgB",
  "EFiMDOC9LInZDBoEAKDnWwBXq4cOaAF6XoPiXHEPcv+BAAD0+B0cRcz9Q4tZC2BRxOcAAgDQ83XY9L6w2PtQVKusBID6+DhgPgT0",
  "6dHs9L6wBEahvJOM9ygYAQB6NP8fxwrlctcOAQJOaSvqclmBlSggAAC9nn9l6BWLvReFJ4CCAACwBBAsBQQIAMACbgJkCqWEXdiw",
  "NHajLCWd+5AEAPVbESAvUPTZCIAzOV62WDK3pJN3JnPGboDorwDAaxT9xpspq9Vk3svlOXOwWLwRAO+V1Wqq7N+nwCcCpgCAHq0D",
  "BLgXAQIAluFmQAD3IkAAwDIadnVOWa1aVF4Di9n5N1NWq8o4kwJiJ0Bg4V+6kescA8xngcUOpJLFsXzk2A0QfVgEyE2Lvut1id4/",
  "ltQogBOrACGmAAAAQB+MAPARQP1Y+8TQFZbSttSL+DzwKIAAgJ6LItf7l4+ZLC4prVTkLPD2wyIfCBSUVirylZJclvX8fjSTQmA6",
  "DNQAoKfvPqf9+9tqtYKcd70ryLMgKyWyc7lxoSUyEub0zK6WXDuVnO/djtjBVC57jY6WZNTEgJ0A0SveSfv2tTV+MFMUud4Nf5rJ",
  "lYNWBaPmCksjAATTrp0tWSvt2QiAc1Kem4aHYq0YK4lBADAFAPV6CiCOXY8DgOSIrVhqL9LYyXLX0wDgXPEMAgQALEoR4JFfvQoA",
  "hyquevqNgeeoS1mEW5HbHwQALEsuieVKMW9ALP45AIy/g50AoWVWA7Bogqm9Y59cQgDAElgCmGaLGgK8YxMinHIRIC9QnFIRsqRF",
  "2I3XOVmWa/yrm7gIWDrPQxz1fgngoWfRxHscTAFgWU0BAGJXLIAAAF64AABxFgAAAGAjIGhhagAALP6zyPMItgJGT1c/ce8AS+M5",
  "5FmEmAIAAAAUAWLBDwSa+wKwGD1/nj0QALAIsjxXmmUycxTlAz0OAFluynICACgCRM+Zhut1RU6KPKvygF4HgDxIjVrxLPIeB1sB",
  "Q73ZetRrpj2jP/9vH9DVF71Q0zNT8p5yEqBXQgiqVeu668Hv6b999H2qlqoKFvhgwBQAerEPj2moXtfIyIiqpZgAAPQ4AJRrDQ3V",
  "6zKG30AAgBahBsCyTGmWEQCAHgeAUpYpy3M+DBAAoEVdBUA1MsAKHIh9AAAAwBIfAYg880c42SJAU+SN3ceAJbAaIPKd55FaADAC",
  "AAAACAAAAIAAAAAACAAAAIidAIF5FQEWXwB4HsEIAAAAIAAAAAACAAAAIAAAAAAt8k6AFI/gFIqOIifOIAcWmVPxLPI8ghEAAABA",
  "AAAAAOI4YGA5MpnMJDOTmXWOkZVkh8eR53798DGzkmNQGSAAAOi3Rl8KIUiSkihSqZTIxYkUeSnPi6+54xzNpCgqvvIgy1K101Rp",
  "nkuSvPdEAWAQAwBHukKncATpofuGE0iXVsNvpjwEJXGsWqMhyWn/+AE98vR2PfjUk3p4x3Zt27VLT+7coTgq8n+WZzprzVqdsXq1",
  "Llh7ui468yydsXKVRodHJJlmZ2aUZpki7+V4YSytlHfE88iVwckHAD4DnELlMffN0mz4K6WSatWaJg6O68vf+oZu/u539I37NumZ",
  "/ft0cGqq6Pl7L+f9kTMAshCkEKQo0lC9rtNGx/TySy/Ta6+9Tq+84io1h0eUzkxrtt0mCCzR55ErAqYAgGUmD7mSOFGtOaSnd+7Q",
  "xz77Kf3tN7+m+5/aLAumcrmsJI410mjIOSezYw3dFPP+ZqYsBD21a6du/NI/6C9uuVmXnHm23vyyV+idr7lB69asVWt6SmmWKvIR",
  "Hz5AAACwGLI8V7PZ1L4DB/Q/P/spfeyWf9S2nTtUKlc0XC+mAIKFQyME8+1RlpNE1VJZkumR7dv0W5+8UTd++Wa98/ob9Euve4PG",
  "RkY0MTGhOCIEAAQAAD0Tim68msMjuuXO2/Xrf/4RPfD4Y6o26hodHlEIYd4Nvo43pWBFEWC1VFK9UtHeiXG9/xM36jPf/Jr+8Bf+",
  "o65/0Us0NXFQkuSZEgD68Thgqrigk9wJ0OSdiXf+IjX+IaiUJEqSRB/45I36nb/5KznnNDY2pizPlXWq97sZNkKeK4liVcfG9Oj2",
  "bfqJ9/2m3vtv36b3vfXtStNi1YD3bCuiRSjInXseqcgFRYCgCHCA5XmuSqWiA1NT+uX/9Xv69G23anhoWHJOaZZpoQsN0yxTrVKR",
  "zPT+T9yoB7c8pQ/94q9qpF7X7OysIqYEKAIEUwAAut/zr1QqGp+a1uve/5u6495NGhsbKxp+s57+HJI0NjqmT//zrXpq10598bd/",
  "X8P1mlqtFiMBgNgKGEAXh+HjJNH41JRe9/7f0B0P3q8Vc43/IkmzTCvGxnTHg/frde//DY1PTSlOkkP1CQAIAAD0vPd7UZIk+qUP",
  "/7Fuv3eTVgwNq72Ijf+cdpZpxdCwbr93k37pw3+sJEnYHwpQ3xQB8iHg5I8D9uw8pl7O+zeHR/Q7n/wLffq2WzU2NrYkGv8jQ8DY",
  "2Jg+fdutunjDWXrv29+hifEDLBFUb+b/555HgK2A0dutgLHwjX+zqVvvvEMf+NRfanhoeFGH/fUc0wHDQ8P6wKf+UtddeLFedc21",
  "mpyYoCiwh88jjySYAgA0ONv7xnGsfQfG9Wt//mE5uSW9Ba9zTk5Ov/bnH9a+A+OK41hGPQBAAABOeubbwrO/ejKzbIv4vY/e4jeo",
  "Um/oT//+Jt3/+GNq1mrPa3OfXvy8zVpN9z/+mP70729Spd6Y58/LtQYIAKDRt1DMbPqyFNeP+KpJLun8trBA39skFx3je1clFx/x",
  "8/Wm918ulbRj5zO68ZabVW00ur7BjxZoa+Jqo6Ebb7lZO3Y+o3KpdJxRAK41IGoAoL7cfazb7+Qg+ViKSlI2KZt+WpreIuWt4mWc",
  "DMvV1kulFUUDkc92emquO987Khd5OB2XzT4jzWyXFIqGorxarnq6VBqVfCSF2SNKsBauN12r1nTjZz+lrTuf0ejwSF8EADNTJUm0",
  "deczuvHLN+u9b3+HWkcXBHKtu16USw0A2AkQfboTYJCiqpQdlO36msKBu6V0XArtZ3/XqCJXXim34jq54cuLnlpoS84/vwV2UVWa",
  "3aGw59uyiYelbEqyIwrtnJeiqlx1vdzKl8o1zyt+3fIFaRhMUhLHmhgf12e/9TUl5cqhzXfUJxsWJeWKPvutr+lXX/9mJXGsYNb5",
  "pLjW7AQIdgIE5l7MUVV28GGF7Z+X2nuKYVkXS3HyQ703m3lGtvWzcvu/L3/6G6XyyqKHeNINQ6dH6UuyPd9SeOYrUmhJvlR8ufJR",
  "Q8a5bPJR2cTDciuulV/72uJntKz7cSgE1RoNfeVb39QDT27W0Lzn0pfOpkX1clkPPLlZX73nB3rdS1+myclJRd5xrQFqAIBOb9BX",
  "ZHu/q/Dk/5WyCSluPHsO9lnFWZJ8IsVN2dRm5U98VDa9VYoqxd91sv0mlyhs/3zRGDnXmXv2x/jedqhXqqgm2/sdhc0f7zRGUfeL",
  "xjrf74vfvUMh2JKu/H+uFQEhmL743TuKz86CFHGtAQIAoCD5qmziYYXtNx3uCdqJqrCLHpqimpRNK2z562II2SXzfzlbMQxtu2+T",
  "7fmWlAwdbqRO9OcUDjVKYdv/6zxCrqtz6Ekca3z8gL5x3z0qlcp91fvXETUMpVJZ37jvHo2P71NSbigc5FoDS61+RHzxdSpfz2vY",
  "38VSerDTI4s7f+NJ9K4sL4q52gcUnv7CSQwLd6YcJh5W2HmbFDc787sn+b3jpuzgA7I9Xy/mlbtUMW4qtvzdsnu3ntm/X6WkP9fS",
  "m5lKSaxn9u/Xlr37ldiM8m03ca0XuAaAL75O5isuzpEGTiY1FuePn/LItJkUlWT7via19xbLr07lpTrXuzv4kGziEbnmBcXc7oni",
  "ieWyPd/sDCW7UxvWtWL6Iuy9U9HIlcVwdhcKxcxMPo71wJYnNTE9peFGU3kfVP8fSxxFOjAxrge2Pq0XNLfJWnuk0hDXuusrcorn",
  "kekJMAWApV/05yMpmywqwH2pC0fZBtn+783jhWySL8umt8omH5f8qcwnH/l3xVJ7v2z8vmJYuws9dbPi83l8x9OyPO/rAWcnk4L0",
  "2NZHpIl7ZY5rDRAAsLy5RDa7R0oPdqewyiXFeu586nBh1/FGHlwkzWyTQvb8DzQwk5yTzWwpGpcuFOs556Q811O7dkre9/VWumYm",
  "F5X0xFObZLP75XzCtQYIAFjGG9x3Xsxbnue67iPrCSKpfUA2u+vwDnLHGy+1XDb9ZGc02LoTZmZ2SOnkczdIJzGfqxC0eeeOLnw2",
  "iz83bS5S3XZLlnZhyHywrjUgNgLCstwIKMx28QXaqeoObc1raHg+c8cn871Du7NGvNy1zziJ44EJfGuaNTnnZF3ZzW/wrjUbAYGt",
  "gLHMjh9diBvPLdL37v7rd5BO0UsXZBnj4Fzr5/3TsBUwxBQAgCU6YgSAAAAAAAgAAACAAAAAANSbzbqYoINOvgiQ+wZYGiJX7OnO",
  "IwlGAAAAAAEAAAAQAAAAAAEAAAAt0yJAz37W0EkWAZoib3LO2A0d0KKdq3noWYy8DdTukWAEAAAAEAAAAAABAAAAEAAAAIA4Dhha",
  "4scBA+jmccDAyQcAPgP09YnoAM8jzyPEFAAAACAAAAAAAgAAACjEnskj6OSLADl+FFga8/++8zyyDyAoAgRFRwDPIyCmAAAAAAEA",
  "AAAQAAAAEDsBApr/ToAAeB5BESAoOgLA8wgxBQAAAAgAAACAAAAAAMROgFBf7gTIvQMsiWeRnQBxikWA3DY42aIjE/cNsNSeR55J",
  "iCkAAABwghEAPgIs/gImtwgLoRbr+3KtudYAAQDLmkmWd77C8385Wz7/IVALh7/38xo2dV36+Qe/6T98rR3XGmAnQCzfncdMcokU",
  "14qvbgSAEEsumt9vjyrF9/WV7jQKUZXe4XNIzXWudVpUq3Gt2QkQrAJA/waAyB3xGjyZe8h5KW/JjV2jaOTK7v5gviSF1nP8QE4K",
  "qfy6n+puT8654ntbIAg8K+Y5Sanu2Tcinf1uJTPT8t5zrbs2rFL8I2IVAJgCQF8N/7tEiktd/mvnWQkdVRbgP4mh4ROPAEjqVgDg",
  "WgMEAPRzDUBYmG7RvF7g1vvvK2oAioabaw0QAEDTsCy/N6sAuNYApwGC08cA8DyCVQDg/HEAPI8QOwECAAACAAAAIAAAAAACAAAA",
  "mKc4cuwfBZ1k0ZEp8ibH7mOAFnEnjWJXTm+KnMl4GsEIAAAAIAAAAACxE6AGfF89pwUflz+08Yh1tvNlb3R1c595syCn4oAX77pw",
  "gu5i9S46P7+TZHP3CaPU3TuPwIJk1vONgLiEBAAswc1AsiDloXPi6gI+pc5LaTApKssnNfk8yDsGk7oiBLmkplbwCqk0nRbXtB9F",
  "Xgqp1ApeLqnJZ+reaYAEAPmkJkVlpcHkbYFzuJOCFUGj5AkBA9Nu/Mp7LuRaDkDPvx2kFWWn84a9Rsuue2euHOc7Bst1xmnnq1Yb",
  "Ugi5HJuRdql3ZYp8pHs2P669Bw8qiSKZWZ+GUqc0z7ViaEiXn32Ocu6Trt4n3keanj6obc88Iu+iBUv9pqJTMZ1Jjx8M2j4VFJPj",
  "CABYGo1/K5cuHPF6yZpYsZd60144tdPZIxp/bqNufa4mU61cVhxFMhuAkak813SrxX2yAPeJ95FKSaUnn+vcFOP9+4Pu2JkRAsQU",
  "AJZAz/+cIa+Xr43VzqXZrFf7gptcXOUGWiAzwaR8QBpLFysuJVzUBeqdt0Po3QneTrpszCu3SHfuypkOIABgMR/+xEmXr4gU7PBQ",
  "XU8L1rgMWrDlOW6ABqyNO6XvDzvuFHTOZNJFI5EeHQ860DZFzOqwDBC9f+jTIK2oOo2UnNLAkaAAFl6wohDwjLpXFnrc6UB3RwC4",
  "eP0bALyTSt7Ju8EZLQbQHyMOJX94qSf6NABw7fr3IeTaAVgKYYB3kZgCAAAAfTICQG1O/zKjAhfAIr+DOl/owwBQYh2A+nboLYi1",
  "uAC0WFs9l+LiiwDQpwHgpnuYvenXh286la46zenV66S29Wr9P4Dl3utPIunBnU7/716nZqV/t6te9gHgyX20Gv0aAFpt6fQ6DT+A",
  "3u4/4p10YEbavtepWi3OIUEfBoAyUwB9GwDSUCRxAOj9GnLJdaYAIgIARYDobQqn+AbAUngH8R5iGSAAYBkFABAAAADLDGcAEADA",
  "XgAAtPzOA5hs8zkQALBoDX8llh7eZ9o5WRQDEgQAqAebkORB2rTTFEXM/4vjgLEoRwFH0p4p6e8eCvrPL/Z6ZqoYlmNZIICF6HTk",
  "QVrTkD73kGnTTlMtKUYDQABAj+VBapSkj98dtKYuve0yr+lUSnNO5wDQ3R5HEhejjt/eavrg7bliz6hjv3P1l13MNezzLYGDFRtx",
  "/OT5Xq+/wOn0IadgZAAA3RltdJJ2TZm+/pTpk5uCgkmliN4/AQBL5kjOybZUjqXRKvNyALr7jjkwK81mUq1UbETGO0ZMAWDprMcd",
  "KheJfP8MvX8A3RX5w+8YGn8CAJaYvPNQJqztALAAHY2chp8AAHboAgCIfQAAAAABAAAAEAAAAAABAAAAEAAAAAABAAAAEAAAAAAB",
  "AAAAEAAAAAABAAAAEAAAAAABAAAAEAAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAA",
  "AgAAACAAAAAAAgAAACAAAAAAAgAAACAAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAA",
  "AAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAA",
  "AAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAEAAAAAABAAAAEAAAAAABAAAAEAAAAAABAAAAEAAAAAABAAAAEAAAAAAB",
  "AAAAEAAAAAABAAAAEAAAAAABAAAAEAAAAAABAAAAEAAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAA",
  "AgAAACAAAAAAAgAAACAAAAAAAgAAACAAAAAAAgAAACAAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAA",
  "AAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAAAQAAABAAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAA",
  "AAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAgAAAAAAIAAAAEAAAAAABAAAAEAAAAAABAAAAEAAAAEC/+P8hhCKrsmr+",
  "/QAAAABJRU5ErkJggg=="
].join(""),
  "/apple-touch-icon.png": [
  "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"
].join("")
};

const MANIFEST = {
  name: "Musholla Daruttaqwa",
  short_name: "Daruttaqwa",
  description: "Struktur pengurus dan laporan keuangan Musholla Daruttaqwa Basirih Hilir",
  lang: "id",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#0d4a33",
  theme_color: "#0d4a33",
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
  ]
};

const SW = `
const C = "mdt-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(C).then((c) => c.addAll(["/", "/icon-192.png"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(
    fetch(e.request)
      .then((r) => { const k = r.clone(); caches.open(C).then((c) => c.put("/", k)); return r; })
      .catch(() => caches.match("/"))
  );
});
`;

function aset(path) {
  if (IKON[path]) {
    const bytes = Uint8Array.from(atob(IKON[path]), (c) => c.charCodeAt(0));
    return new Response(bytes, { headers: { "content-type": "image/png", "cache-control": "public, max-age=604800" } });
  }
  if (path === "/manifest.webmanifest") {
    return new Response(JSON.stringify(MANIFEST), { headers: { "content-type": "application/manifest+json" } });
  }
  if (path === "/sw.js") {
    return new Response(SW, { headers: { "content-type": "text/javascript", "cache-control": "no-cache" } });
  }
  return null;
}

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });

async function ambil(env, kunci, awal) {
  const v = await env.DATA.get(kunci, "json");
  return v ?? awal;
}

function sandi(env) {
  return String(env.ADMIN_PASSWORD || env.ADMIN || "").trim();
}

function pengurus(request, env) {
  const pw = (request.headers.get("x-admin") || "").trim();
  return Boolean(sandi(env)) && pw === sandi(env);
}

function tglValid(t) {
  return /^\d{4}-\d{2}-\d{2}$/.test(t || "") ? t : new Date().toISOString().slice(0, 10);
}

async function simpanFoto(env, kunci, b64) {
  const bytes = Uint8Array.from(atob(String(b64)), (c) => c.charCodeAt(0));
  if (bytes.length > 5000000) throw new Error("Ukuran foto terlalu besar");
  await env.DATA.put(kunci, bytes, { metadata: { type: "image/jpeg" } });
}

function teks(v, max) {
  return String(v ?? "").trim().slice(0, max);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    const fileAset = aset(path);
    if (fileAset) return fileAset;

    if (!path.startsWith("/api/")) {
      return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (!env.DATA) {
      return json({ error: "Penyimpanan KV belum dihubungkan (binding DATA)" }, 500);
    }

    try {
      // ---- terbuka untuk semua ----
      if (path === "/api/data" && method === "GET") {
        return json({
          struktur: await ambil(env, "struktur", {}),
          laporan: await ambil(env, "laporan", [])
        });
      }

      if (path.startsWith("/api/foto/") && method === "GET") {
        const id = decodeURIComponent(path.slice(10));
        const r = await env.DATA.getWithMetadata("foto:" + id, "arrayBuffer");
        if (!r.value) return new Response("Foto tidak ditemukan", { status: 404 });
        return new Response(r.value, {
          headers: {
            "content-type": (r.metadata && r.metadata.type) || "image/jpeg",
            "cache-control": "public, max-age=31536000, immutable"
          }
        });
      }

      // ---- khusus pengurus ----
      if (!sandi(env)) {
        return json({ error: "Kata sandi pengurus (ADMIN_PASSWORD) belum diatur" }, 500);
      }
      if (!pengurus(request, env)) {
        return json({ error: "Kata sandi salah" }, 401);
      }

      if (path === "/api/cek" && method === "POST") {
        return json({ ok: true });
      }

      if (path === "/api/struktur" && method === "PUT") {
        const body = await request.json();
        const s = await ambil(env, "struktur", {});
        for (const [k, v] of Object.entries(body || {})) {
          if (v === null) delete s[k];
          else if (Array.isArray(v)) s[teks(k, 120)] = v.map((x) => teks(x, 120)).filter(Boolean).slice(0, 40);
        }
        await env.DATA.put("struktur", JSON.stringify(s));
        return json({ ok: true, struktur: s });
      }

      if (path === "/api/laporan" && method === "POST") {
        const b = await request.json();
        const jenis = b.jenis === "keluar" ? "keluar" : "masuk";
        const jumlah = Math.round(Number(b.jumlah));
        const tanggal = /^\d{4}-\d{2}-\d{2}$/.test(b.tanggal || "") ? b.tanggal : new Date().toISOString().slice(0, 10);
        const unit = /^[a-z-]{1,30}$/.test(b.unit || "") ? b.unit : "pengurus";
        const uraian = teks(b.uraian, 140);
        if (!uraian) return json({ error: "Uraian wajib diisi" }, 400);
        if (!(jumlah > 0)) return json({ error: "Jumlah harus lebih dari 0" }, 400);

        const fotos = [];
        for (const b64 of (Array.isArray(b.fotos) ? b.fotos : []).slice(0, 6)) {
          const bytes = Uint8Array.from(atob(String(b64)), (c) => c.charCodeAt(0));
          if (bytes.length > 5000000) return json({ error: "Ukuran foto terlalu besar" }, 400);
          const id = crypto.randomUUID();
          await env.DATA.put("foto:" + id, bytes, { metadata: { type: "image/jpeg" } });
          fotos.push(id);
        }

        const laporan = await ambil(env, "laporan", []);
        laporan.push({
          id: crypto.randomUUID(),
          unit,
          tanggal,
          jenis,
          kategori: teks(b.kategori, 60) || "Lainnya",
          uraian,
          jumlah,
          catatan: teks(b.catatan, 600),
          fotos,
          dibuat: new Date().toISOString()
        });
        await env.DATA.put("laporan", JSON.stringify(laporan));
        return json({ ok: true, laporan });
      }

      if (path.startsWith("/api/laporan/") && method === "DELETE") {
        const id = decodeURIComponent(path.slice(13));
        const laporan = await ambil(env, "laporan", []);
        const item = laporan.find((x) => x.id === id);
        if (!item) return json({ error: "Laporan tidak ditemukan" }, 404);
        for (const f of item.fotos || []) await env.DATA.delete("foto:" + f);
        const sisa = laporan.filter((x) => x.id !== id);
        await env.DATA.put("laporan", JSON.stringify(sisa));
        return json({ ok: true, laporan: sisa });
      }

      // ---- daftar anggota (khusus pengurus, berisi foto KK) ----
      if (path === "/api/anggota" && method === "GET") {
        return json({ anggota: await ambil(env, "anggota", []) });
      }

      if (path === "/api/anggota" && method === "POST") {
        const b = await request.json();
        const nama = teks(b.nama, 100);
        if (!nama) return json({ error: "Nama kepala keluarga wajib diisi" }, 400);
        const id = crypto.randomUUID();
        let kk = false;
        if (b.foto) {
          await simpanFoto(env, "kk:" + id, b.foto);
          kk = true;
        }
        const anggota = await ambil(env, "anggota", []);
        anggota.push({
          id,
          tanggal: tglValid(b.tanggal),
          nama,
          iuran: Math.max(0, Math.round(Number(b.iuran) || 0)),
          keterangan: teks(b.keterangan, 200),
          kk,
          dibuat: new Date().toISOString()
        });
        await env.DATA.put("anggota", JSON.stringify(anggota));
        return json({ ok: true, anggota });
      }

      if (path.startsWith("/api/anggota/") && method === "PUT") {
        const id = decodeURIComponent(path.slice(13));
        const b = await request.json();
        const anggota = await ambil(env, "anggota", []);
        const x = anggota.find((a) => a.id === id);
        if (!x) return json({ error: "Anggota tidak ditemukan" }, 404);
        const nama = teks(b.nama, 100);
        if (!nama) return json({ error: "Nama kepala keluarga wajib diisi" }, 400);
        x.nama = nama;
        x.tanggal = tglValid(b.tanggal);
        x.iuran = Math.max(0, Math.round(Number(b.iuran) || 0));
        x.keterangan = teks(b.keterangan, 200);
        if (b.foto) {
          await simpanFoto(env, "kk:" + id, b.foto);
          x.kk = true;
        }
        await env.DATA.put("anggota", JSON.stringify(anggota));
        return json({ ok: true, anggota });
      }

      if (path.startsWith("/api/anggota/") && method === "DELETE") {
        const id = decodeURIComponent(path.slice(13));
        const anggota = await ambil(env, "anggota", []);
        if (!anggota.some((a) => a.id === id)) return json({ error: "Anggota tidak ditemukan" }, 404);
        await env.DATA.delete("kk:" + id);
        const sisa = anggota.filter((a) => a.id !== id);
        await env.DATA.put("anggota", JSON.stringify(sisa));
        return json({ ok: true, anggota: sisa });
      }

      if (path.startsWith("/api/kk/") && method === "GET") {
        const id = decodeURIComponent(path.slice(8));
        const r = await env.DATA.getWithMetadata("kk:" + id, "arrayBuffer");
        if (!r.value) return new Response("Foto KK tidak ditemukan", { status: 404 });
        return new Response(r.value, {
          headers: { "content-type": "image/jpeg", "cache-control": "private, no-store" }
        });
      }

      return json({ error: "Alamat tidak ditemukan" }, 404);
    } catch (e) {
      return json({ error: String((e && e.message) || e) }, 500);
    }
  }
};
