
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
<link href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Amiri:wght@700&display=swap" rel="stylesheet">

<style>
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

/* ===== tata letak dasbor ===== */
:root{color-scheme:light dark;
--bg:light-dark(#eef3f0,#0b1812);--card:light-dark(#ffffff,#13291f);--ink:light-dark(#14231b,#eef3ec);
--mut:light-dark(#5a6b61,#a6b8ac);--line:light-dark(#dbe4de,#27402f);--hj:#0d4a33;--hj2:#14694a;--side:#0a3b29;
--hjt:light-dark(#14694a,#7fd1a8);--em:#c99a2e;--em2:light-dark(#8a6514,#e2b955);
--in:light-dark(#11734b,#6fd6a2);--out:light-dark(#b23a2b,#f08f80)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 "Plus Jakarta Sans",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,h4{font-family:"Plus Jakarta Sans",system-ui,sans-serif;line-height:1.15;margin:0;text-wrap:balance}
.ic{width:22px;height:22px;flex:none}
.app{display:grid;grid-template-columns:252px minmax(0,1fr);min-height:100vh}
.side{background:var(--side);color:#fff;position:sticky;top:0;height:100vh;overflow-y:auto;padding:16px 12px;
 display:flex;flex-direction:column;z-index:40}
.brand{display:grid;justify-items:center;gap:8px;text-decoration:none;color:#fff;text-align:center;padding:6px 0 18px}
.brand b{font:800 20px/1.1 "Plus Jakarta Sans",sans-serif}
.brand svg{width:78px;height:70px}
.side nav{display:grid;gap:3px}
.nv{display:flex;align-items:center;gap:13px;width:100%;min-height:46px;padding:0 14px;border-radius:10px;border:0;
 background:none;color:#e4eee8;font:700 16px "Plus Jakarta Sans",sans-serif;text-decoration:none;cursor:pointer;text-align:left}
.nv span{flex:1}
.nv:hover{background:#ffffff14}
.nv.on{background:#1f9a68;color:#fff}
.nv .chev{width:18px;height:18px;transition:transform .2s}
.nv[aria-expanded=true] .chev{transform:rotate(180deg)}
.subnv{display:grid;gap:1px;margin:2px 0 6px}
.subnv[hidden]{display:none}
.subnv a{display:block;padding:7px 12px 7px 50px;border-radius:8px;color:#d3e3d9;text-decoration:none;font-size:14.5px;position:relative}
.subnv a::before{content:"";position:absolute;left:30px;top:50%;width:5px;height:5px;border-radius:50%;background:#9fc3af;transform:translateY(-50%)}
.subnv a:hover{background:#ffffff12}
.subnv a.on{color:#fff;font-weight:700;background:#ffffff1c}
.side .bawah{margin-top:auto;padding-top:14px;border-top:1px solid #ffffff22}
.col{min-width:0;display:flex;flex-direction:column}
.top{background:var(--hj);color:#fff;padding:12px 24px;display:flex;align-items:center;gap:14px;position:sticky;top:0;z-index:30;flex-wrap:wrap}
.top h1{font-size:clamp(18px,2.2vw,28px);font-weight:800;color:#fff}
.top h1 em{font-style:normal;color:#f2cf73}
.top p{margin:2px 0 0;font-size:13.5px;color:#d3e3d9}
.ttl{flex:1 1 260px}
#burger{display:none;min-height:44px;width:44px;padding:0;background:#ffffff1a;border-color:#ffffff40;color:#fff;align-items:center;justify-content:center}
.sbox{position:relative;flex:0 1 380px;min-width:180px}
.sbox .ic{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#5a6b61;width:20px;height:20px;pointer-events:none}
.sbox input{width:100%;min-height:44px;border:0;border-radius:12px;padding:0 14px 0 42px;font:15px "Plus Jakarta Sans",sans-serif;background:#fff;color:#14231b}
.pop{position:absolute;right:0;top:calc(100% + 8px);background:var(--card);color:var(--ink);border:1px solid var(--line);
 border-radius:14px;box-shadow:0 14px 40px #0004;z-index:50;display:none;width:min(360px,92vw);max-height:70vh;overflow:auto;padding:8px}
.pop.on{display:block}
.sbox .pop{left:0;right:auto;width:min(440px,92vw)}
.pop a,.pop .it{display:grid;gap:1px;padding:9px 12px;border-radius:9px;color:var(--ink);text-decoration:none;background:none;border:0;
 text-align:left;font:600 14.5px "Plus Jakarta Sans",sans-serif;min-height:0;width:100%;cursor:pointer}
.pop a:hover,.pop .it:hover{background:light-dark(#eef3f0,#1b3528)}
.pop small{color:var(--mut);font-weight:500;font-size:13px}
.pop h4{padding:6px 12px;font-size:13px;color:var(--mut)}
.pop .nol{padding:14px 12px;color:var(--mut);font-size:14px}
.rel{position:relative}
.ibtn{min-height:44px;width:44px;padding:0;border-radius:50%;background:#ffffff1a;border:1px solid #ffffff30;color:#fff;
 display:inline-flex;align-items:center;justify-content:center;position:relative}
.badge{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:#e0382b;color:#fff;
 font:700 12px/20px "Plus Jakarta Sans",sans-serif;text-align:center;padding:0 5px}
.usr{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 6px 0 4px;background:none;border:0;color:#fff;font:700 16px "Plus Jakarta Sans",sans-serif}
.usr .av{width:42px;height:42px;border-radius:50%;background:#fff;color:#0d4a33;display:grid;place-items:center}
.content{padding:20px 24px 48px;width:100%;max-width:1400px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;box-shadow:0 1px 3px #0b1f1511}
.card h3{font-size:19px;font-weight:800;display:flex;align-items:center;gap:10px}
.card h3 .ic{color:var(--hjt)}
.crow{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
.crow a{font-size:14px;font-weight:600;color:var(--hjt)}
/* beranda */
.hello{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);padding:0;overflow:hidden;margin-bottom:14px;min-height:170px}
.hello .tx{padding:20px 22px;align-self:center}
.hello h2{font-size:clamp(24px,3vw,34px);font-weight:800}
.hello p{margin:6px 0 12px;color:var(--ink);font-size:17px}
.jam{display:inline-flex;align-items:center;gap:10px;background:light-dark(#f1f5f2,#1b3528);border:1px solid var(--line);
 border-radius:999px;padding:7px 16px;font-size:14.5px;font-weight:600}
.jam .ic{width:18px;height:18px}
.fig2{position:relative;min-height:170px}
.fig2 svg{position:absolute;inset:0;width:100%;height:100%}
.fig2::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,var(--card),transparent 28%)}
.stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-bottom:14px}
.sc{display:flex;gap:13px;align-items:center;text-decoration:none;color:var(--ink);padding:14px 16px}
.sc:hover{border-color:var(--hjt)}
.sc .bx{width:58px;height:58px;border-radius:15px;display:grid;place-items:center;color:#fff;flex:none}
.sc .bx .ic{width:30px;height:30px}
.sc small{display:block;font-size:14px;color:var(--ink);font-weight:500}
.sc b{display:block;font:800 clamp(18px,1.9vw,25px)/1.15 "Plus Jakarta Sans",sans-serif;white-space:nowrap}
.bar{height:8px;border-radius:99px;background:light-dark(#e3ebe6,#27402f);margin-top:6px;overflow:hidden}
.bar i{display:block;height:100%;background:#16a374;border-radius:99px}
.hgrid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1.1fr) minmax(0,.9fr);gap:14px;margin-bottom:14px}
.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.tile{display:grid;justify-items:center;align-content:center;gap:6px;text-align:center;text-decoration:none;color:var(--ink);
 background:light-dark(#f7faf8,#182f23);border:1px solid var(--line);border-radius:12px;padding:12px 6px;min-height:96px;font-weight:700;font-size:14px;line-height:1.2}
.tile:hover{border-color:var(--hjt);transform:translateY(-1px)}
.tile .ic{width:34px;height:34px;color:var(--hjt)}
.jd{display:grid;grid-template-columns:62px minmax(0,1fr);gap:12px;align-items:center;border-radius:12px;padding:8px 10px;margin-bottom:9px}
.jd .dt{border-radius:10px;background:#fff9;border:1px solid #0002;text-align:center;padding:4px 0;line-height:1.1;color:#14231b}
.jd .dt small{display:block;font-size:12px}.jd .dt b{display:block;font:800 24px/1.1 "Plus Jakarta Sans",sans-serif}
.jd h4{font-size:16px;font-weight:800;color:#14231b}
.jd p{margin:1px 0 0;font-size:13.5px;color:#33463b}
.jd.c0{background:light-dark(#e1f5d9,#1c3a22)}.jd.c1{background:light-dark(#dcecfb,#1b3046)}.jd.c2{background:light-dark(#ece1fa,#2d2442)}
:root[data-theme=dark] .jd h4,:root[data-theme=dark] .jd p,:root[data-theme=dark] .jd .dt{color:#eef3ec}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .jd h4,:root:not([data-theme=light]) .jd p,:root:not([data-theme=light]) .jd .dt{color:#eef3ec}}
.sk{display:flex;justify-content:space-between;align-items:center;padding:13px 4px;border-bottom:1px solid var(--line);gap:10px}
.sk .l{display:flex;align-items:center;gap:12px;font-weight:600}
.sk .l .ic{width:30px;height:30px}
.sk b{font-weight:800;font-size:17px;white-space:nowrap}
.sk.tot{background:light-dark(#e1f5d9,#1c3a22);border:0;border-radius:12px;padding:15px 14px;margin-top:12px}
.tbl.hj th{background:var(--hj);color:#fff;font-size:14.5px}
.tbl td{font-size:14.5px}
.page-h{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:flex-end;margin-bottom:18px}
.head h2,.page-h h2{font-size:clamp(22px,2.6vw,30px);font-weight:800}
.sub{max-width:70ch}
.kg{display:grid;grid-template-columns:70px minmax(0,1fr) auto;gap:4px 14px;padding:12px 14px;align-items:start;margin-bottom:10px}
.kg .dt{border-radius:12px;background:var(--hj);color:#fff;text-align:center;padding:6px 0;line-height:1.1}
.kg .dt small{display:block;font-size:12px;color:#cfe0d3}.kg .dt b{display:block;font:800 26px/1.1 "Plus Jakarta Sans",sans-serif}
.kg.lalu .dt{background:#7a8a80}
.kg h4{font-size:17px;font-weight:800}
.kg p{margin:2px 0 0;color:var(--mut);font-size:14px}
.kg .act{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.chip{display:inline-block;font-size:12.5px;font-weight:700;padding:2px 10px;border-radius:99px;background:light-dark(#e1f5d9,#1c3a22);color:var(--hjt);margin-top:4px}
.sec{font-size:16px;font-weight:800;margin:20px 0 10px;color:var(--hjt)}
.bars{display:grid;gap:12px}
.bars .r{display:grid;grid-template-columns:110px minmax(0,1fr);gap:10px;align-items:center;font-size:14px}
.bars .t{display:grid;gap:4px}
.bars .t i{display:block;height:12px;border-radius:99px;min-width:2px}
.bars .t .a{background:#16a374}.bars .t .b{background:#d9594a}
.leg{display:flex;gap:16px;font-size:13.5px;color:var(--mut);margin-bottom:10px;flex-wrap:wrap}
.leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.seg2{display:flex;border:1px solid var(--line);border-radius:12px;overflow:hidden;width:max-content;max-width:100%}
.seg2 button{border:0;border-radius:0;min-width:92px}
.seg2 button[aria-pressed=true]{background:var(--hj2);color:#fff}
.srow{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;padding:14px 0;border-bottom:1px solid var(--line)}
.srow:last-child{border:0}
.srow b{display:block}.srow small{color:var(--mut)}
.yprof dl{display:grid;grid-template-columns:130px minmax(0,1fr);gap:10px 14px;margin:12px 0 0}
.yprof dt{color:var(--mut);font-weight:600}.yprof dd{margin:0;font-weight:600;overflow-wrap:anywhere}
.onlyprint{display:none}
#scrim{position:fixed;inset:0;background:#0007;z-index:35;display:none}
@media(max-width:1180px){.stats{grid-template-columns:repeat(3,minmax(0,1fr))}.hgrid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.hgrid>:first-child{grid-column:1/-1}}
@media(max-width:900px){
 .app{display:block}
 .side{position:fixed;left:0;top:0;bottom:0;width:272px;transform:translateX(-102%);transition:transform .22s;box-shadow:8px 0 30px #0006}
 .side.open{transform:none}.side.open~#scrim,#scrim.on{display:block}
 #burger{display:inline-flex}
 .top{padding:10px 14px}.content{padding:14px 14px 40px}
 .sbox{flex:1 1 100%;order:9}
}
@media(max-width:700px){
 .stats{grid-template-columns:repeat(2,minmax(0,1fr))}.stats .sc:last-child{grid-column:1/-1}
 .sc{flex-direction:column;align-items:flex-start;gap:8px}
 .hgrid{grid-template-columns:1fr}
 .hello{grid-template-columns:1fr}.fig2{min-height:120px;order:-1}.fig2::before{background:linear-gradient(0deg,var(--card),transparent 40%)}
 .kg{grid-template-columns:58px minmax(0,1fr)}.kg .act{grid-column:1/-1;justify-content:flex-start}
 .yprof dl{grid-template-columns:1fr;gap:2px}.yprof dd{margin-bottom:8px}
 .bars .r{grid-template-columns:1fr}
 .usr span.nm{display:none}
 .top p{display:none}
}
@media print{
 .side,.top,.noprint,#msg,.toast,#scrim,.ov{display:none!important}
 .app{display:block}.content{padding:0;max-width:none}
 body{background:#fff;color:#000}.card,.tbl{box-shadow:none}
 .onlyprint{display:block;margin-bottom:12px}
 .tbl th{background:#e8e8e8!important;color:#000!important}
}
.ov{z-index:80}
.toast{z-index:90}
.crow a{white-space:nowrap}

.poster{display:block;width:100%;max-width:260px;border-radius:12px;border:1px solid var(--line);margin-top:10px;cursor:zoom-in}
a.btn.mini{min-height:36px;padding:0 12px;font-size:14px}
.chk{display:flex;align-items:center;gap:8px;margin:6px 0 10px;font-size:14px}
.chk input{width:20px;height:20px}

.pasang{display:flex;align-items:center;gap:12px;margin-bottom:14px;padding:14px 16px;flex-wrap:wrap}
.pasang .bx{width:42px;height:42px;flex:none}
.pasang small{display:block;opacity:.75}
.pasang .mini{padding:6px 10px}
@media(display-mode:standalone){.pasang{display:none}}

</style>
</head>
<body>
<div class="app">
 <aside class="side" id="side" aria-label="Menu samping"></aside>
 <div id="scrim"></div>
 <div class="col">
  <header class="top">
   <button id="burger" aria-label="Buka menu" aria-controls="side"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h18M3 6h18M3 18h18"/></svg></button>
   <div class="ttl">
    <h1>Sistem Informasi Musholla <em>Daruttaqwa</em></h1>
    <p id="subttl"></p>
   </div>
   <div class="sbox" id="sbox">
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
    <input id="gs" type="search" autocomplete="off" placeholder="Cari data (nama, kegiatan, transaksi...)" aria-label="Cari data">
    <div class="pop" id="gsr" role="listbox"></div>
   </div>
   <div class="rel">
    <button class="ibtn" id="bell" aria-label="Notifikasi" aria-expanded="false"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg><span class="badge" id="badge" hidden></span></button>
    <div class="pop" id="bellp"></div>
   </div>
   <div class="rel">
    <button class="usr" id="usr" aria-expanded="false"><span class="av"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span><span class="nm" id="usrnm">Tamu</span><svg class="ic" style="width:18px;height:18px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></button>
    <div class="pop" id="usrp"></div>
   </div>
  </header>
  <main class="content">
   <div id="msg"></div>
   <div id="view"></div>
  </main>
 </div>
</div>

<div class="ov" id="lb"><button class="x" id="lbx">Tutup</button><img id="lbimg" alt="Foto"></div>
<div class="ov" id="lg">
 <form class="dlg" id="lgf">
  <h3>Masuk pengurus</h3>
  <p class="sub" style="margin:6px 0 0">Khusus pengurus untuk mengisi laporan, kegiatan, anggota, dokumen, dan mengubah nama di struktur.</p>
  <input class="f" type="password" id="pw" placeholder="Kata sandi" autocomplete="current-password">
  <p class="err" id="pwerr"></p>
  <div class="tools"><button class="pri" type="submit">Masuk</button><button type="button" id="lgx">Batal</button></div>
 </form>
</div>
<div class="ov" id="ph">
 <div class="dlg">
  <h3>Pasang di layar depan</h3>
  <p class="sub" style="margin:6px 0 10px">Supaya situs ini muncul sebagai ikon aplikasi di HP:</p>
  <ol class="langkah">
   <li><b>Android (Chrome):</b> ketuk menu <b>⋮</b> di kanan atas, lalu pilih <b>Tambahkan ke layar utama</b> atau <b>Instal aplikasi</b>.</li>
   <li><b>iPhone (Safari):</b> ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas), lalu pilih <b>Tambahkan ke Layar Utama</b>.</li>
  </ol>
  <div class="tools"><button class="pri" type="button" id="phx">Mengerti</button></div>
 </div>
</div>
<div class="toast" id="toast" role="status"></div>

<template id="tpl-logo"><svg viewBox="0 0 90 80" aria-hidden="true"><path d="M45 4c-1 7-8 9-8 16 0 5 3.5 8 8 8s8-3 8-8c0-7-7-9-8-16z" fill="#f2cf73"/><path d="M20 52c0-20 11-32 25-32s25 12 25 32z" fill="#f2cf73"/><path d="M26 52c0-15 8-24 19-24s19 9 19 24z" fill="#fff"/><rect x="12" y="52" width="66" height="7" rx="2" fill="#fff"/><path d="M8 62h74l-6 14H14z" fill="#fff" opacity=".92"/></svg></template>
<template id="tpl-hero"><svg viewBox="0 0 560 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
  <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ab7ea"/><stop offset="1" stop-color="#dff0fb"/></linearGradient>
  <linearGradient id="hrf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8f68"/><stop offset="1" stop-color="#0d5a3f"/></linearGradient>
  <g id="palm"><path d="M0 0c3 -34 3 -70 0 -100" stroke="#6b4a2c" stroke-width="7" fill="none" stroke-linecap="round"/>
   <g fill="#2f8a3d"><path d="M0 -100c-30 -6 -48 4 -58 22c20 -12 38 -16 58 -22z"/><path d="M0 -100c30 -6 48 4 58 22c-20 -12 -38 -16 -58 -22z"/>
   <path d="M0 -100c-20 -22 -44 -26 -62 -16c22 0 42 6 62 16z"/><path d="M0 -100c20 -22 44 -26 62 -16c-22 0 -42 6 -62 16z"/><path d="M0 -100c-4 -24 -2 -40 4 -52c2 18 0 36 -4 52z"/></g></g>
 </defs>
 <rect width="560" height="200" fill="url(#hsky)"/>
 <ellipse cx="120" cy="40" rx="48" ry="14" fill="#fff" opacity=".85"/><ellipse cx="460" cy="28" rx="44" ry="12" fill="#fff" opacity=".8"/>
 <rect y="168" width="560" height="32" fill="#5ea24b"/>
 <use href="#palm" x="150" y="176"/><use href="#palm" x="520" y="178" transform="translate(0 0)"/><use href="#palm" x="238" y="180" transform="scale(.8) translate(60 40)"/>
 <rect x="268" y="96" width="250" height="74" fill="#f6efe0"/>
 <rect x="258" y="86" width="270" height="12" fill="url(#hrf)"/>
 <path d="M246 92 L393 52 L540 92z" fill="url(#hrf)"/>
 <rect x="370" y="22" width="46" height="34" fill="#f6efe0"/><path d="M362 24 L393 4 L424 24z" fill="url(#hrf)"/>
 <g fill="#2a6b55"><path d="M286 168v-40a9 9 0 0 1 18 0v40z"/><path d="M318 168v-40a9 9 0 0 1 18 0v40z"/><path d="M350 168v-40a9 9 0 0 1 18 0v40z"/>
 <path d="M418 168v-40a9 9 0 0 1 18 0v40z"/><path d="M450 168v-40a9 9 0 0 1 18 0v40z"/><path d="M482 168v-40a9 9 0 0 1 18 0v40z"/></g>
 <path d="M376 168v-50a17 17 0 0 1 34 0v50z" fill="#0d4a33"/>
 <rect x="254" y="168" width="278" height="8" fill="#d9ccb0"/>
</svg></template>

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
  'Fardu Kifayah merupakan tanggung jawab bersama dalam membantu pengurusan jenazah warga, mulai dari pemulasaraan sampai pemakaman']},
{id:'kerukunan',tab:'Anggota Kerukunan',judul:'Anggota Kerukunan',sub:'Kerukunan warga dengan kas tersendiri, terpisah dari kas lainnya. Berisi data anggota, anggota yang sudah wafat, kas terkumpul, kas keluar, dan simpanan kas.',
 atas:[['Pelindung / Pembina','Ketua RT / Tokoh Masyarakat',2]],
 inti:[['Ketua Kerukunan','Memimpin dan mengkoordinasikan kerukunan',1],['Wakil Ketua','Membantu dan menggantikan Ketua apabila berhalangan',1]],
 adm:[['Sekretaris','Pendataan anggota dan administrasi',1],['Bendahara','Mengelola kas kerukunan dan membuat laporan',1]],
 seksi:[],
 tugas:['Mendata anggota kerukunan, termasuk anggota yang sudah wafat','Mengelola kas kerukunan secara terpisah dan terbuka','Melaporkan kas terkumpul, kas keluar, dan simpanan kas kepada anggota']}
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
 kerukunan:{masuk:['Iuran anggota kerukunan','Sumbangan','Donatur','Lainnya'],
  keluar:['Santunan duka','Santunan sakit','Perlengkapan','Kegiatan kerukunan','Lainnya']},
 'fardu-kifayah':{masuk:['Iuran anggota','Sumbangan duka','Kas kerukunan','Lainnya'],
  keluar:['Kain kafan & perlengkapan jenazah','Pemakaman / liang lahat','Santunan keluarga duka','Peralatan (keranda, papan)','Lainnya']}};
const KAS={pengurus:'Kas Pengurus Musholla',pembangunan:'Kas Panitia Pembangunan',phbi:'Kas Panitia PHBI',
 pengajian:'Kas Majelis Pengajian',tpa:'Kas TPA Daruttaqwa','fardu-kifayah':'Kas Fardu Kifayah',kerukunan:'Kas Anggota Kerukunan'};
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
 try{const j=await api('/api/data');SRV=j.struktur||{};LAP=j.laporan||[];KEG=j.kegiatan||[];SET=j.setelan||{};KKN=j.jumlahKK||0;SANN=j.jumlahSantri||0;online=true;err=''}
 catch(e){online=false;err=e.message}
 render();
 if(isAdm()){loadAnggota();loadDok();loadSantri();loadKerukunan()}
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
 <div class="tools"><button class="pri" id="copy">Salin struktur</button><a class="btn" href="#keuangan-\${d.id}">Lihat \${esc(KAS[d.id].toLowerCase())}</a>\${d.id==='fardu-kifayah'?'<button data-scroll="daftar">Daftar anggota</button>':d.id==='tpa'?'<button data-scroll="daftar">Daftar santri</button>':''}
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
 if(['anggota','fardu-kifayah'].includes($('view').dataset.id))render()}
const angAll=()=>(ANG||[]).slice().sort((a,b)=>a.tanggal.localeCompare(b.tanggal)||String(a.dibuat).localeCompare(String(b.dibuat)));
function angList(){
 const all=angAll(),no=new Map(all.map((x,i)=>[x.id,i+1]));
 const q=AQ.trim().toLowerCase();const list=q?all.filter(x=>(x.nama+' '+(x.alamat||'')+' '+(x.keterangan||'')).toLowerCase().includes(q)):all;
 if(!list.length)return \`<div class="empty">\${all.length?'Tidak ada nama yang cocok.':'Belum ada anggota. Isi formulir di atas untuk menambah anggota pertama.'}</div>\`;
 return \`<table class="tbl stack"><thead><tr><th>No</th><th>Tgl/bulan/tahun</th><th>Nama kepala keluarga</th><th class="r">Iuran</th><th>Kartu Keluarga</th><th>Aksi</th></tr></thead><tbody>
 \${list.map(x=>\`<tr><td data-l="No">\${no.get(x.id)}</td><td data-l="Tgl/bulan/tahun">\${esc(tglNum(x.tanggal))}</td>
  <td data-l="Kepala keluarga"><b>\${esc(x.nama)}</b>\${(x.alamat||x.masa||x.keterangan)?\`<br><small>\${esc([x.alamat,x.masa,x.keterangan].filter(Boolean).join(' · '))}</small>\`:''}</td>
  <td data-l="Iuran" class="r">\${x.iuran?rp(x.iuran):'-'}</td>
  <td data-l="Kartu Keluarga">\${x.kk?\`<button class="mini" data-akk="\${esc(x.id)}">Lihat foto KK</button>\`:'<span class="kosong">Belum ada foto</span>'}</td>
  <td data-l="Aksi"><div class="acts"><button class="mini" data-aedit="\${esc(x.id)}">Ubah</button><button class="mini del" data-adel="\${esc(x.id)}">Hapus</button></div></td></tr>\`).join('')}
 </tbody></table>\`;
}
function viewAnggota(){
 const ok=isAdm()&&ANG;
 const head=\`<div class="head"><div><h2>Daftar Anggota</h2><p class="sub">Data kepala keluarga anggota, tanggal daftar, iuran, dan foto Kartu Keluarga. Hanya bisa dibuka oleh pengurus karena berisi data pribadi warga.</p></div>
 \${ok?'<div class="tools"><button class="pri" id="acopy">Salin daftar</button><button id="acsv">Unduh CSV</button><button id="akas">Catat iuran ke kas</button></div>':''}</div>\`;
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
  <div class="row2"><label><span>Alamat</span><input class="f" id="aal" maxlength="100" value="\${esc(e?e.alamat||'':'')}"></label><label><span>Masa iuran</span><input class="f" id="ams" maxlength="30" value="\${esc(e?e.masa||'':'')}" placeholder="1 tahun / 6 bulan"></label></div>
  <label><span>Keterangan (opsional)</span><input class="f" id="akt" maxlength="200" value="\${esc(e?e.keterangan||'':'')}" placeholder="contoh: RT 12, 4 jiwa, no. HP"></label>
  <label><span>Foto Kartu Keluarga\${e&&e.kk?' (kosongkan kalau tidak diganti)':''}</span><input class="f" type="file" id="akkf" accept="image/*"></label>
  <div class="prev" id="aprev"></div>
  <div class="tools" style="margin-top:14px"><button class="pri" type="submit" id="asub">\${e?'Simpan perubahan':'Simpan anggota'}</button>\${e?'<button type="button" id="abatal">Batal</button>':''}</div>
 </form>
 \${bulkPanel()}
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
 const body={tanggal:$('atg').value,nama:$('anm').value.trim(),iuran:+$('aiu').value.replace(/\\D/g,''),keterangan:$('akt').value.trim(),alamat:$('aal').value.trim(),masa:$('ams').value.trim(),
  foto:AFOTO?AFOTO.split(',')[1]:null};
 try{const j=await api('/api/anggota'+(AEDIT?'/'+encodeURIComponent(AEDIT):''),{method:AEDIT?'PUT':'POST',body:JSON.stringify(body)});
  ANG=j.anggota;say(AEDIT?'Data anggota diperbarui':'Anggota tersimpan');AEDIT=null;AFOTO=null;render()}
 catch(er){say(er.message);b.disabled=false;b.textContent=AEDIT?'Simpan perubahan':'Simpan anggota';if(er.status===401)logout()}});
$('view').addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
 if(t.id==='alogin'){bukaLogin();return}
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
  const rows=[['No','Tanggal daftar','Nama kepala keluarga','Alamat','Masa iuran','Iuran','Keterangan','Foto KK']].concat(angAll().map((x,i)=>[i+1,tglNum(x.tanggal),x.nama,x.alamat||'',x.masa||'',x.iuran||'',x.keterangan||'',x.kk?'Ada':'Belum']));
  const bl=new Blob(['﻿'+rows.map(r=>r.map(q).join(';')).join('\\r\\n')],{type:'text/csv'});
  const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='daftar-anggota-musholla-daruttaqwa.csv';
  document.body.appendChild(a);a.click();a.remove();return}
});

/* =================== DASBOR (tampilan baru) =================== */
const view=$('view');
const IC={
 home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
 idcard:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17c.6-2 2-3 3.5-3s2.9 1 3.5 3M15 9h4M15 13h4"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 calok:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
 coins:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
 users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
 folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
 out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 chev:'<polyline points="6 9 12 15 18 9"/>',
 bank:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2L3 8h18z"/>',
 bricks:'<path d="M3 4h18v5H3zM3 9h9v5H3zM12 9h9v5h-9zM3 14h18v5H3z"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
 book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
 clip:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 12h6M9 16h6"/>',
 mosque:'<path d="M12 2c-.5 3-3 3.5-3 6a3 3 0 0 0 6 0c0-2.5-2.5-3-3-6zM4 22V13l8-3 8 3v9M9 22v-5h6v5"/>',
 up:'<circle cx="12" cy="12" r="10"/><path d="M12 16V8M8 12l4-4 4 4"/>',
 down:'<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12l4 4 4-4"/>',
 wallet:'<path d="M20 7H5a2 2 0 0 1 0-4h13v4zM3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1"/><circle cx="16.5" cy="14" r="1.3"/>',
 clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 print:'<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
 dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 build:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>'
};
const ic=(n,c='')=>\`<svg class="ic \${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\${IC[n]||''}</svg>\`;
const LBL={pengurus:'Pengurus Musholla',pembangunan:'Panitia Pembangunan',phbi:'Panitia PHBI',pengajian:'Majelis Pengajian','fardu-kifayah':'Fardu Kifayah',tpa:'TPA Daruttaqwa',kerukunan:'Anggota Kerukunan'};
const ORD=['pengurus','pembangunan','phbi','pengajian','fardu-kifayah','tpa','kerukunan'];
const TIL={pengurus:'mosque',pembangunan:'bricks',phbi:'clip',pengajian:'book',tpa:'book','fardu-kifayah':'heart',kerukunan:'users'};
const KKAT=['Pengajian','PHBI','Pembangunan','TPA','Fardu Kifayah','Rapat','Lainnya'];
const JENIS_DOK=['Surat masuk','Surat keluar','Proposal','SK / Keputusan','Notulen rapat','Lainnya'];
const DEF={nama:'Yayasan Nur Asyifa Basirih Hilir',alamat:'RT 12 RW 03, Basirih Hilir',email:'musholladaruttaqwabasirihhilir@gmail.com',telepon:'',tentang:'',santri:0,progres:0};
let KPO=null;
let KEG=[],SET={},KKN=0,SANN=0,DOK=null,dokErr='',DFILE=null,SAN=null,SEDIT=null,SQ='',sanErr='';
const KELAS=['Iqro 1','Iqro 2','Iqro 3','Iqro 4','Iqro 5','Iqro 6','Al-Qur\\'an','Tahfidz','Lainnya'];
let OPEN={profil:true,keu:false},KQ={kat:'semua',q:''},KEDIT=null,LF={kas:'semua',bulan:'semua'};
const S=()=>({...DEF,...SET});
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const tglPendek=s=>{const [y,m,d]=String(s).split('-');return d?\`\${d}-\${m}-\${y}\`:s};
const bln3=s=>BULAN[+String(s).split('-')[1]-1].slice(0,3);
const hari2=s=>String(+String(s).split('-')[2]);
const addHari=n=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4+n*864e5).toISOString().slice(0,10)};
function jamText(){const d=new Date(),off=-d.getTimezoneOffset()/60,z=off===7?'WIB':off===8?'WITA':off===9?'WIT':'';
 return \`\${HARI[d.getDay()]}, \${d.getDate()} \${BULAN[d.getMonth()]} \${d.getFullYear()} &nbsp;|&nbsp; \${String(d.getHours()).padStart(2,'0')}:\${String(d.getMinutes()).padStart(2,'0')} \${z}\`}
const posterUrl=k=>\`/api/poster/\${encodeURIComponent(k.id)}?v=\${k.pv||0}\`;
const kasNama=u=>KAS[u]||'Kas';
const saldoSemua=()=>total(LAP,'masuk')-total(LAP,'keluar');
const mendatang=(n=7)=>KEG.filter(k=>k.tanggal>=today()&&k.tanggal<=addHari(n)).sort((a,b)=>(a.tanggal+(a.jam||'')).localeCompare(b.tanggal+(b.jam||'')));
const confirmBtn=(t,txt)=>{if(!t.dataset.c){t.dataset.c=1;const o=t.textContent;t.textContent='Yakin? Tekan lagi';
 setTimeout(()=>{if(t.isConnected){delete t.dataset.c;t.textContent=o}},3000);return false}return true};
const unduh=(isi,nama,tipe)=>{const b=new Blob([isi],{type:tipe});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nama;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
const csvq=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
const csvIsi=rows=>'﻿'+rows.map(r=>r.map(csvq).join(';')).join('\\r\\n');
const salin=async t=>{try{await navigator.clipboard.writeText(t);say('Disalin, siap ditempel ke WhatsApp')}catch(_){say('Gagal menyalin')}};
const kunciAdm=(judul,teks)=>\`<div class="page-h"><div><h2>\${esc(judul)}</h2></div></div><div class="empty lock">\${esc(teks)}<br><br><button class="pri" id="alogin">Masuk pengurus</button></div>\`;

/* ---------- beranda ---------- */
const pasTutup=()=>{try{return localStorage.getItem('mdt-pasang')==='1'}catch(e){return false}};
function viewBeranda(){
 const s=S(),now=today(),adm=isAdm();
 const masuk=total(LAP,'masuk'),keluar=total(LAP,'keluar');
 const bulanIni=KEG.filter(k=>bulanKey(k.tanggal)===now.slice(0,7)).length;
 const st=[
  ['#anggota','Anggota Fardu Kifayah',\`\${KKN} KK\`,'users','linear-gradient(135deg,#3b8cff,#1d5fe0)'],
  ['#tpa','Santri TPA',\`\${SANN||s.santri||0} Santri\`,'book','linear-gradient(135deg,#9a5de6,#6d35c2)'],
  ['#kegiatan','Kegiatan Bulan Ini',\`\${bulanIni} Kegiatan\`,'calok','linear-gradient(135deg,#27b86b,#128a4b)'],
  ['#keuangan','Saldo Kas',rp(masuk-keluar),'coins','linear-gradient(135deg,#f5b52f,#d98a10)'],
  ['#pembangunan','Progres Pembangunan',\`\${s.progres||0} %\`,'build','linear-gradient(135deg,#1fbfae,#0f8f84)']];
 const kartu=st.map(([h,l,v,i,g],n)=>\`<a class="card sc" href="\${h}"><span class="bx" style="background:\${g}">\${ic(i)}</span><span style="flex:1"><small>\${esc(l)}</small><b>\${esc(v)}</b>\${n===4?\`<div class="bar"><i style="width:\${Math.min(100,+s.progres||0)}%"></i></div>\`:''}</span></a>\`).join('');
 const tiles=[['#yayasan','Yayasan Nur Asyifa','bank'],...ORD.map(id=>['#'+id,LBL[id],TIL[id]]),['#kegiatan','Kegiatan & Jadwal','cal'],['#laporan','Laporan','doc']]
  .map(([h,l,i])=>\`<a class="tile" href="\${h}">\${ic(i)}<span>\${esc(l)}</span></a>\`).join('');
 const jd=KEG.filter(k=>k.kategori==='Pengajian'&&k.tanggal>=now).sort((a,b)=>(a.tanggal+(a.jam||'')).localeCompare(b.tanggal+(b.jam||''))).slice(0,3);
 const jdh=jd.length?jd.map((k,n)=>\`<div class="jd c\${n%3}"><div class="dt"><small>\${HARI[new Date(k.tanggal+'T00:00').getDay()].slice(0,3)}</small><b>\${hari2(k.tanggal)}</b><small>\${bln3(k.tanggal)} \${k.tanggal.slice(0,4)}</small></div>
  <div><h4>\${esc(k.judul)}</h4>\${k.pemateri?\`<p>Pemateri: \${esc(k.pemateri)}</p>\`:''}<p>\${ic('clock','')} \${esc(k.jam||'Waktu belum diisi')}\${k.tempat?' · '+esc(k.tempat):''}</p>\${k.poster?\`<p><a href="\${posterUrl(k)}" target="_blank" rel="noopener">Lihat poster undangan</a></p>\`:''}</div></div>\`).join('')
  :\`<div class="empty">Belum ada jadwal pengajian mendatang.\${adm?'<br><br><a class="btn" href="#kegiatan">Tambah jadwal</a>':''}</div>\`;
 const urut=LAP.slice().sort((a,b)=>a.tanggal.localeCompare(b.tanggal)||String(a.dibuat).localeCompare(String(b.dibuat)));
 let run=0;const withSaldo=urut.map(x=>{run+=x.jenis==='masuk'?+x.jumlah:-x.jumlah;return {...x,saldo:run}});
 const last=withSaldo.slice(-5).reverse();
 const tb=last.length?\`<table class="tbl hj stack"><thead><tr><th>No</th><th>Tanggal</th><th>Kegiatan</th><th>Keterangan</th><th class="r">Pemasukan (Rp)</th><th class="r">Pengeluaran (Rp)</th><th class="r">Saldo (Rp)</th></tr></thead><tbody>
  \${last.map((x,i)=>\`<tr><td data-l="No">\${i+1}</td><td data-l="Tanggal">\${esc(tglPendek(x.tanggal))}</td><td data-l="Kegiatan"><b>\${esc(x.uraian)}</b></td><td data-l="Keterangan">\${esc(kasNama(unitOf(x)))}</td>
  <td data-l="Pemasukan" class="r">\${x.jenis==='masuk'?(+x.jumlah).toLocaleString('id-ID'):'-'}</td><td data-l="Pengeluaran" class="r">\${x.jenis==='keluar'?(+x.jumlah).toLocaleString('id-ID'):'-'}</td>
  <td data-l="Saldo" class="r"><b>\${x.saldo.toLocaleString('id-ID')}</b></td></tr>\`).join('')}</tbody></table>\`
  :\`<div class="empty">Belum ada laporan keuangan.\${adm?'<br><br><a class="btn" href="#keuangan">Isi laporan keuangan</a>':''}</div>\`;
 const pas=(!mandiri()&&!pasTutup())?\`<section class="card pasang"><span class="bx" style="background:linear-gradient(135deg,#27b86b,#128a4b)">\${ic('doc')}</span><div style="flex:1"><b>Pasang aplikasi di layar HP</b><small>Buka lebih cepat dari ikon, tanpa mengetik alamat.</small></div><button class="pri" data-pasang="1">Pasang</button><button class="mini" id="pasx" aria-label="Tutup">×</button></section>\`:'';
 return pas+\`<section class="card hello"><div class="tx"><h2>Assalamu’alaikum, \${adm?'Admin':'Jamaah'} 👋</h2><p>Selamat datang di Sistem Informasi<br>Musholla Daruttaqwa</p>
   <span class="jam">\${ic('cal')}<span id="jam">\${jamText()}</span></span></div><div class="fig2" id="hero"></div></section>
  <div class="stats">\${kartu}</div>
  <div class="hgrid">
   <section class="card"><div class="crow"><h3>\${ic('cal')}Menu Utama</h3></div><div class="tiles">\${tiles}</div></section>
   <section class="card"><div class="crow"><h3>\${ic('cal')}Jadwal Pengajian Mendatang</h3><a href="#kegiatan">Lihat Semua</a></div>\${jdh}</section>
   <section class="card"><div class="crow"><h3>\${ic('coins')}Saldo Keuangan</h3><a href="#keuangan">Rincian</a></div>
    <div class="sk"><span class="l"><span class="v-in">\${ic('up')}</span>Pemasukan</span><b>\${rp(masuk)}</b></div>
    <div class="sk"><span class="l"><span class="v-out">\${ic('down')}</span>Pengeluaran</span><b>\${rp(keluar)}</b></div>
    <div class="sk tot"><span class="l"><span style="color:var(--hjt)">\${ic('wallet')}</span>Saldo Kas</span><b>\${rp(masuk-keluar)}</b></div></section>
  </div>
  <section class="card"><div class="crow"><h3>\${ic('doc')}Kegiatan Terakhir</h3><a href="#laporan">Lihat Semua</a></div>\${tb}</section>\`;
}

/* ---------- yayasan ---------- */
function viewYayasan(){
 const s=S(),adm=isAdm();
 return \`<div class="page-h"><div><h2>\${esc(s.nama)}</h2><p class="sub">Profil yayasan yang menaungi Musholla Daruttaqwa.</p></div>
  <div class="tools"><button id="ycopy">Salin profil</button></div></div>
  <section class="card yprof"><h3>\${ic('bank')}Profil Yayasan</h3><dl>
   <dt>Nama</dt><dd>\${esc(s.nama)}</dd><dt>Alamat</dt><dd>\${esc(s.alamat)}</dd>
   <dt>Email</dt><dd><a href="mailto:\${esc(s.email)}">\${esc(s.email)}</a></dd>
   \${s.telepon?\`<dt>Telepon</dt><dd><a href="tel:\${esc(s.telepon.replace(/[^\\d+]/g,''))}">\${esc(s.telepon)}</a></dd>\`:''}
   \${s.tentang?\`<dt>Tentang</dt><dd style="font-weight:500;white-space:pre-line">\${esc(s.tentang)}</dd>\`:''}</dl></section>
  <h3 class="sec">Struktur & kepanitiaan</h3>
  <div class="tiles" style="max-width:640px">\${ORD.map(id=>\`<a class="tile" href="#\${id}">\${ic(TIL[id])}<span>\${esc(LBL[id])}</span></a>\`).join('')}</div>
  \${adm?\`<form class="form" id="yf" style="margin-top:22px"><h3>Ubah profil yayasan</h3>
   <label><span>Nama yayasan</span><input class="f" id="ynm" maxlength="120" value="\${esc(s.nama)}" required></label>
   <label><span>Alamat</span><input class="f" id="yal" maxlength="200" value="\${esc(s.alamat)}"></label>
   <div class="row2"><label><span>Email</span><input class="f" id="yem" type="email" maxlength="120" value="\${esc(s.email)}"></label>
   <label><span>Telepon / WhatsApp</span><input class="f" id="ytl" maxlength="40" value="\${esc(s.telepon)}" placeholder="contoh: 0812xxxxxxx"></label></div>
   <label><span>Tentang yayasan (opsional)</span><textarea id="yta" rows="4" maxlength="1200">\${esc(s.tentang)}</textarea></label>
   <div class="tools"><button class="pri" type="submit" id="ysub">Simpan profil</button></div></form>\`
  :\`<p class="note">Pengurus dapat mengubah profil ini setelah masuk.</p>\`}\`;
}

/* ---------- kegiatan & jadwal ---------- */
function posterHtml(k){
 if(!k.poster)return '';
 if(k.poster==='application/pdf')return \`<p style="margin-top:10px"><a class="btn mini" href="\${posterUrl(k)}" target="_blank" rel="noopener">Buka poster (PDF)</a></p>\`;
 return \`<img class="poster" src="\${posterUrl(k)}" alt="Poster \${esc(k.judul)}" loading="lazy" data-pimg="\${esc(posterUrl(k))}">
  <p style="margin-top:8px"><a class="btn mini" href="\${posterUrl(k)}" download="poster-\${esc(k.id)}.jpg">Unduh poster</a></p>\`;
}
function kItem(k){
 const lalu=k.tanggal<today();const adm=isAdm();
 return \`<article class="card kg \${lalu?'lalu':''}"><div class="dt"><small>\${HARI[new Date(k.tanggal+'T00:00').getDay()].slice(0,3)}</small><b>\${hari2(k.tanggal)}</b><small>\${bln3(k.tanggal)} \${k.tanggal.slice(0,4)}</small></div>
  <div><h4>\${esc(k.judul)}</h4><p>\${k.jam?\`\${ic('clock','')} \${esc(k.jam)} · \`:''}\${esc(k.tempat||'Musholla Daruttaqwa')}</p>
   \${k.pemateri?\`<p>Pemateri / penanggung jawab: <b>\${esc(k.pemateri)}</b></p>\`:''}\${k.catatan?\`<p>\${esc(k.catatan)}</p>\`:''}<span class="chip">\${esc(k.kategori)}</span>\${posterHtml(k)}</div>
  <div class="act"><button class="mini" data-kcopy="\${esc(k.id)}">Salin info</button>
   \${adm?\`<button class="mini" data-kedit="\${esc(k.id)}">Ubah</button><button class="mini del" data-kdel="\${esc(k.id)}">Hapus</button>\`:''}</div></article>\`;
}
function kList(){
 const q=KQ.q.trim().toLowerCase();
 const f=KEG.filter(k=>(KQ.kat==='semua'||k.kategori===KQ.kat)&&(!q||(k.judul+' '+(k.pemateri||'')+' '+(k.tempat||'')+' '+(k.catatan||'')).toLowerCase().includes(q)));
 const now=today();
 const akan=f.filter(k=>k.tanggal>=now).sort((a,b)=>(a.tanggal+(a.jam||'')).localeCompare(b.tanggal+(b.jam||'')));
 const lalu=f.filter(k=>k.tanggal<now).sort((a,b)=>(b.tanggal+(b.jam||'')).localeCompare(a.tanggal+(a.jam||'')));
 if(!f.length)return \`<div class="empty">\${KEG.length?'Tidak ada kegiatan yang cocok dengan filter.':'Belum ada kegiatan.'+(isAdm()?' Isi formulir di atas untuk menambah jadwal pertama.':' Pengurus dapat menambah jadwal setelah masuk.')}</div>\`;
 return (akan.length?\`<h3 class="sec">Mendatang (\${akan.length})</h3>\${akan.map(kItem).join('')}\`:'')+(lalu.length?\`<h3 class="sec">Sudah lewat (\${lalu.length})</h3>\${lalu.map(kItem).join('')}\`:'');
}
function viewKegiatan(){
 const e=KEDIT&&KEG.find(k=>k.id===KEDIT);
 return \`<div class="page-h"><div><h2>Kegiatan & Jadwal</h2><p class="sub">Jadwal pengajian, PHBI, gotong royong, dan kegiatan musholla lainnya.</p></div></div>
 \${isAdm()?\`<form class="form" id="kf"><h3>\${e?'Ubah kegiatan':'Tambah kegiatan'}</h3>
  <label><span>Nama kegiatan</span><input class="f" id="kjd" maxlength="140" value="\${esc(e?e.judul:'')}" placeholder="contoh: Pengajian Kitab Fikih" required></label>
  <div class="row2"><label><span>Tanggal</span><input class="f" type="date" id="ktg" value="\${esc(e?e.tanggal:today())}" required></label>
   <label><span>Jam</span><input class="f" type="time" id="kjm" value="\${esc(e?e.jam||'':'')}"></label></div>
  <div class="row2"><label><span>Jenis kegiatan</span><select id="kkt">\${KKAT.map(k=>\`<option \${e&&e.kategori===k?'selected':''}>\${esc(k)}</option>\`).join('')}</select></label>
   <label><span>Pemateri / penanggung jawab</span><input class="f" id="kpm" maxlength="120" value="\${esc(e?e.pemateri||'':'')}" placeholder="contoh: Ustadz Farid Wajdi"></label></div>
  <label><span>Tempat</span><input class="f" id="ktp" maxlength="120" value="\${esc(e?e.tempat||'':'')}" placeholder="Musholla Daruttaqwa"></label>
  <label><span>Catatan (opsional)</span><textarea id="kct" rows="2" maxlength="400">\${esc(e?e.catatan||'':'')}</textarea></label>
  <label><span>Poster undangan (foto atau PDF, opsional)</span><input class="f" type="file" id="kpo" accept="image/*,application/pdf"></label>
  <div class="prev" id="kpv">\${e&&e.poster?(e.poster==='application/pdf'?'Poster PDF sudah ada.':\`<img src="\${posterUrl(e)}" alt="Poster saat ini" style="max-width:200px;border-radius:10px">\`):''}</div>
  \${e&&e.poster?'<label class="chk"><input type="checkbox" id="khp"> Hapus poster ini</label>':''}
  <div class="tools"><button class="pri" type="submit" id="ksub">\${e?'Simpan perubahan':'Simpan kegiatan'}</button>\${e?'<button type="button" id="kbatal">Batal</button>':''}</div></form>\`:''}
 <div class="filt"><label>Jenis<select id="kfk"><option value="semua">Semua jenis</option>\${KKAT.map(k=>\`<option \${KQ.kat===k?'selected':''}>\${esc(k)}</option>\`).join('')}</select></label>
  <label style="flex:1 1 220px">Cari<input class="f" id="kq" value="\${esc(KQ.q)}" placeholder="Nama kegiatan, pemateri, tempat…"></label></div>
 <div id="klist">\${kList()}</div>\`;
}

/* ---------- keuangan: ringkasan semua kas ---------- */
function viewRingkasan(){
 const adm=isAdm();
 const baris=ORD.map(id=>{const a=L(id),m=total(a,'masuk'),k=total(a,'keluar');return {id,m,k,s:m-k,n:a.length}});
 const tm=baris.reduce((s,b)=>s+b.m,0),tk=baris.reduce((s,b)=>s+b.k,0);
 const bulan=[...new Set(LAP.map(x=>bulanKey(x.tanggal)))].sort().slice(-6);
 const mx=Math.max(1,...bulan.map(b=>Math.max(total(LAP.filter(x=>bulanKey(x.tanggal)===b),'masuk'),total(LAP.filter(x=>bulanKey(x.tanggal)===b),'keluar'))));
 const grafik=bulan.length?\`<div class="leg"><span><i style="background:#16a374"></i>Dana masuk</span><span><i style="background:#d9594a"></i>Dana keluar</span></div><div class="bars">\${bulan.map(b=>{
  const a=LAP.filter(x=>bulanKey(x.tanggal)===b),m=total(a,'masuk'),k=total(a,'keluar');
  return \`<div class="r"><span>\${esc(bulanLabel(b))}</span><div class="t"><i class="a" style="width:\${m/mx*100}%"></i><i class="b" style="width:\${k/mx*100}%"></i><small>\${rp(m)} masuk · \${rp(k)} keluar</small></div></div>\`}).join('')}</div>\`
  :\`<div class="empty">Belum ada data untuk grafik.</div>\`;
 return \`<div class="page-h"><div><h2>Keuangan</h2><p class="sub">Setiap struktur memiliki kas sendiri. Pilih kas untuk melihat dan mengisi laporan beserta foto bukti.</p></div>
  <div class="tools"><a class="btn" href="#laporan">Buka halaman laporan</a></div></div>
  <div class="sum"><div class="stat big"><small>Total saldo semua kas</small><b>\${rp(tm-tk)}</b></div>
   <div class="stat"><small>Total dana masuk</small><b class="v-in">\${rp(tm)}</b></div><div class="stat"><small>Total dana keluar</small><b class="v-out">\${rp(tk)}</b></div></div>
  <div class="kasrow">\${baris.map(b=>\`<a class="kas" href="#keuangan-\${b.id}"><small>\${esc(KAS[b.id])}</small><b>\${rp(b.s)}</b><span>\${b.n} laporan</span></a>\`).join('')}</div>
  <section class="card"><h3>\${ic('coins')}Dana masuk dan keluar per bulan</h3><div style="margin-top:14px">\${grafik}</div></section>
  \${adm?'':\`<p class="note">Pengurus dapat menambah laporan setelah masuk.</p>\`}\`;
}

/* ---------- laporan (gabungan, bisa dicetak) ---------- */
function lapData(){
 return LAP.filter(x=>(LF.kas==='semua'||unitOf(x)===LF.kas)&&(LF.bulan==='semua'||bulanKey(x.tanggal)===LF.bulan))
  .sort((a,b)=>a.tanggal.localeCompare(b.tanggal)||String(a.dibuat).localeCompare(String(b.dibuat)));
}
const lapPeriode=()=>(LF.kas==='semua'?'Semua kas':KAS[LF.kas])+' · '+(LF.bulan==='semua'?'Semua waktu':bulanLabel(LF.bulan));
function viewLaporan(){
 const a=lapData(),m=total(a,'masuk'),k=total(a,'keluar');
 const bulan=[...new Set(LAP.map(x=>bulanKey(x.tanggal)))].sort().reverse();
 const perKas=ORD.map(id=>{const b=a.filter(x=>unitOf(x)===id);return {id,m:total(b,'masuk'),k:total(b,'keluar'),n:b.length}}).filter(b=>b.n);
 return \`<div class="page-h noprint"><div><h2>Laporan</h2><p class="sub">Rekap dana masuk dan keluar dari semua kas. Bisa dicetak, disimpan sebagai PDF, atau diunduh untuk Excel.</p></div>
  <div class="tools"><button class="pri" id="lprint">\${ic('print')} Cetak / simpan PDF</button><button id="lcsv">\${ic('dl')} Unduh CSV</button><button id="lcopy">Salin untuk WhatsApp</button></div></div>
  <div class="onlyprint"><h2>LAPORAN KEUANGAN MUSHOLLA DARUTTAQWA</h2><p>Basirih Hilir · \${esc(lapPeriode())}<br>Dicetak \${esc(tglID(today()))}</p></div>
  <div class="filt noprint"><label>Kas<select id="lfk"><option value="semua">Semua kas</option>\${ORD.map(id=>\`<option value="\${id}" \${LF.kas===id?'selected':''}>\${esc(KAS[id])}</option>\`).join('')}</select></label>
   <label>Bulan<select id="lfb"><option value="semua">Semua bulan</option>\${bulan.map(b=>\`<option value="\${esc(b)}" \${LF.bulan===b?'selected':''}>\${esc(bulanLabel(b))}</option>\`).join('')}</select></label></div>
  <div class="sum"><div class="stat big"><small>Selisih periode ini</small><b>\${rp(m-k)}</b></div>
   <div class="stat"><small>Dana masuk</small><b class="v-in">\${rp(m)}</b></div><div class="stat"><small>Dana keluar</small><b class="v-out">\${rp(k)}</b></div></div>
  \${LF.kas==='semua'&&perKas.length?\`<table class="tbl hj" style="margin-bottom:18px"><thead><tr><th>Kas</th><th class="r">Masuk</th><th class="r">Keluar</th><th class="r">Selisih</th></tr></thead><tbody>
   \${perKas.map(b=>\`<tr><td>\${esc(KAS[b.id])}</td><td class="r">\${rp(b.m)}</td><td class="r">\${rp(b.k)}</td><td class="r"><b>\${rp(b.m-b.k)}</b></td></tr>\`).join('')}</tbody></table>\`:''}
  \${a.length?\`<table class="tbl hj stack"><thead><tr><th>No</th><th>Tanggal</th><th>Kas</th><th>Uraian</th><th class="r">Masuk</th><th class="r">Keluar</th></tr></thead><tbody>
   \${a.map((x,i)=>\`<tr><td data-l="No">\${i+1}</td><td data-l="Tanggal">\${esc(tglPendek(x.tanggal))}</td><td data-l="Kas">\${esc(KAS[unitOf(x)]||'')}</td><td data-l="Uraian"><b>\${esc(x.uraian)}</b><br><small>\${esc(x.kategori)}</small></td>
   <td data-l="Masuk" class="r">\${x.jenis==='masuk'?rp(x.jumlah):'-'}</td><td data-l="Keluar" class="r">\${x.jenis==='keluar'?rp(x.jumlah):'-'}</td></tr>\`).join('')}</tbody></table>\`
   :\`<div class="empty">Tidak ada transaksi pada filter ini.</div>\`}\`;
}
function lapTeks(){
 const a=lapData();const ln=j=>{const b=a.filter(x=>x.jenis===j);return b.length?b.map(x=>\`- \${tglID(x.tanggal)}: \${x.uraian}\${LF.kas==='semua'?' ('+(LBL[unitOf(x)]||'')+')':''} = \${rp(x.jumlah)}\`).join('\\n'):'- (tidak ada)'};
 return \`*LAPORAN KEUANGAN MUSHOLLA DARUTTAQWA*\\nBasirih Hilir\\n\${lapPeriode()}\\n\\n*Dana masuk*\\n\${ln('masuk')}\\nTotal masuk: \${rp(total(a,'masuk'))}\\n\\n*Dana keluar*\\n\${ln('keluar')}\\nTotal keluar: \${rp(total(a,'keluar'))}\\n\\n*Selisih: \${rp(total(a,'masuk')-total(a,'keluar'))}*\`;
}

/* ---------- surat & dokumen (khusus pengurus) ---------- */
async function loadDok(){if(!isAdm())return;
 try{const j=await api('/api/dokumen');DOK=j.dokumen||[];dokErr=''}catch(e){dokErr=e.message;if(e.status===401){logout();return}}
 if(view.dataset.id==='dokumen')render()}
function viewDokumen(){
 if(!isAdm())return kunciAdm('Surat & Dokumen','Surat dan dokumen berisi arsip internal, jadi hanya pengurus yang bisa membukanya.');
 if(!DOK)return \`<div class="page-h"><div><h2>Surat & Dokumen</h2></div></div><div class="empty">\${dokErr?esc(dokErr):'Memuat dokumen…'}</div>\`;
 const list=DOK.slice().sort((a,b)=>b.tanggal.localeCompare(a.tanggal)||String(b.dibuat).localeCompare(String(a.dibuat)));
 return \`<div class="page-h"><div><h2>Surat & Dokumen</h2><p class="sub">Arsip surat, proposal, SK, dan notulen. Simpan fotonya atau file PDF (maksimal 5 MB). Hanya pengurus yang bisa melihat.</p></div></div>
 <form class="form" id="df"><h3>Tambah dokumen</h3>
  <label><span>Judul</span><input class="f" id="djd" maxlength="140" placeholder="contoh: Surat undangan peringatan Maulid" required></label>
  <div class="row2"><label><span>Jenis</span><select id="djn">\${JENIS_DOK.map(j=>\`<option>\${esc(j)}</option>\`).join('')}</select></label>
   <label><span>Nomor surat (opsional)</span><input class="f" id="dno" maxlength="60"></label></div>
  <div class="row2"><label><span>Tanggal</span><input class="f" type="date" id="dtg" value="\${today()}" required></label>
   <label><span>Keterangan (opsional)</span><input class="f" id="dkt" maxlength="300"></label></div>
  <label><span>File (foto atau PDF)</span><input class="f" type="file" id="dfl" accept="image/*,application/pdf"></label>
  <div class="prev" id="dprev"></div>
  <div class="tools" style="margin-top:14px"><button class="pri" type="submit" id="dsub">Simpan dokumen</button></div></form>
 \${list.length?\`<table class="tbl stack"><thead><tr><th>Tanggal</th><th>Judul</th><th>Jenis</th><th>File</th><th>Aksi</th></tr></thead><tbody>
  \${list.map(d=>\`<tr><td data-l="Tanggal">\${esc(tglPendek(d.tanggal))}</td><td data-l="Judul"><b>\${esc(d.judul)}</b>\${d.nomor?\`<br><small>No. \${esc(d.nomor)}</small>\`:''}\${d.keterangan?\`<br><small>\${esc(d.keterangan)}</small>\`:''}</td>
  <td data-l="Jenis">\${esc(d.jenis)}</td><td data-l="File">\${d.mime?\`<button class="mini" data-dbuka="\${esc(d.id)}" data-mime="\${esc(d.mime)}" data-nama="\${esc(d.nama||d.judul)}">\${d.mime==='application/pdf'?'Unduh PDF':'Lihat foto'}</button>\`:'<span class="kosong">Tanpa file</span>'}</td>
  <td data-l="Aksi"><button class="mini del" data-ddel="\${esc(d.id)}">Hapus</button></td></tr>\`).join('')}</tbody></table>\`:\`<div class="empty">Belum ada dokumen.</div>\`}\`;
}

/* ---------- pengaturan ---------- */
const temaNow=()=>{try{return localStorage.getItem('mdt-tema')||'auto'}catch(e){return 'auto'}};
function terapkanTema(t){const r=document.documentElement;if(t==='light'||t==='dark')r.dataset.theme=t;else delete r.dataset.theme;
 try{t==='auto'?localStorage.removeItem('mdt-tema'):localStorage.setItem('mdt-tema',t)}catch(e){}}
function viewPengaturan(){
 const s=S(),adm=isAdm(),t=temaNow();
 return \`<div class="page-h"><div><h2>Pengaturan</h2></div></div>
 <section class="card"><h3>\${ic('gear')}Tampilan</h3>
  <div class="srow"><div><b>Tema warna</b><small>Terang, gelap, atau mengikuti HP.</small></div>
   <div class="seg2" role="group" aria-label="Tema">\${[['auto','Otomatis'],['light','Terang'],['dark','Gelap']].map(([v,l])=>\`<button data-tema="\${v}" aria-pressed="\${t===v}">\${l}</button>\`).join('')}</div></div>
  <div class="srow"><div><b>Aplikasi di layar depan HP</b><small>Pasang supaya muncul sebagai ikon aplikasi.</small></div><button class="pri" data-pasang="1">Pasang aplikasi di HP</button></div></section>
 <section class="card" style="margin-top:14px"><h3>\${ic('users')}Akun pengurus</h3>
  <div class="srow"><div><b>\${adm?'Anda masuk sebagai pengurus':'Anda belum masuk'}</b><small>\${adm?'Perubahan yang disimpan langsung terlihat oleh semua orang.':'Masuk untuk mengisi laporan, kegiatan, anggota, dan dokumen.'}</small></div>
   <button class="\${adm?'':'pri'}" id="akun">\${adm?'Keluar':'Masuk pengurus'}</button></div></section>
 \${adm?\`<section class="card" style="margin-top:14px"><h3>\${ic('build')}Angka di beranda</h3>
  <form id="sf" style="margin-top:12px"><div class="form" style="border:0;padding:0;margin:0;max-width:560px"><div class="row2">
   <label><span>Jumlah santri TPA</span><input class="f" id="ssn" inputmode="numeric" value="\${s.santri||0}"></label>
   <label><span>Progres pembangunan (%)</span><input class="f" id="spr" inputmode="numeric" value="\${s.progres||0}"></label></div></div>
   <p class="note" style="margin:0 0 12px">Jumlah santri otomatis mengikuti Daftar Santri jika sudah diisi; kolom ini hanya dipakai kalau daftarnya masih kosong. Jumlah anggota dihitung otomatis dari Daftar Anggota. Saldo dan kegiatan dihitung dari laporan dan jadwal.</p>
   <button class="pri" type="submit" id="ssub">Simpan angka</button></form></section>
 <section class="card" style="margin-top:14px"><h3>\${ic('dl')}Cadangan data</h3>
  <div class="srow"><div><b>Unduh cadangan seluruh data</b><small>Berkas JSON berisi struktur, laporan, kegiatan, anggota, dan daftar dokumen (tanpa foto).</small></div><button id="cadang">Unduh cadangan</button></div></section>\`:''}\`;
}

/* ---------- daftar santri TPA (khusus pengurus) ---------- */
async function loadSantri(){if(!isAdm())return;
 try{const j=await api('/api/santri');SAN=j.santri||[];sanErr=''}catch(e){sanErr=e.message;if(e.status===401){logout();return}}
 if(view.dataset.id==='tpa')render()}
const santriAll=()=>(SAN||[]).slice().sort((a,b)=>a.tanggal.localeCompare(b.tanggal)||String(a.dibuat).localeCompare(String(b.dibuat)));
function santriList(){
 const all=santriAll(),no=new Map(all.map((x,i)=>[x.id,i+1]));
 const q=SQ.trim().toLowerCase();const list=q?all.filter(x=>(x.nama+' '+(x.wali||'')+' '+x.kelas+' '+(x.keterangan||'')).toLowerCase().includes(q)):all;
 if(!list.length)return \`<div class="empty">\${all.length?'Tidak ada santri yang cocok.':'Belum ada santri. Isi formulir di atas untuk menambah santri pertama.'}</div>\`;
 return \`<table class="tbl stack"><thead><tr><th>No</th><th>Tgl daftar</th><th>Nama santri</th><th>Orang tua / wali</th><th>Kelas</th><th class="r">Infaq / SPP</th><th>Aksi</th></tr></thead><tbody>
 \${list.map(x=>\`<tr><td data-l="No">\${no.get(x.id)}</td><td data-l="Tgl daftar">\${esc(tglNum(x.tanggal))}</td>
  <td data-l="Nama santri"><b>\${esc(x.nama)}</b>\${x.keterangan?\`<br><small>\${esc(x.keterangan)}</small>\`:''}</td>
  <td data-l="Wali">\${esc(x.wali||'-')}\${x.hp?\`<br><small><a href="tel:\${esc(x.hp.replace(/[^\\d+]/g,''))}">\${esc(x.hp)}</a></small>\`:''}</td>
  <td data-l="Kelas">\${esc(x.kelas)}</td><td data-l="Infaq / SPP" class="r">\${x.iuran?rp(x.iuran):'-'}</td>
  <td data-l="Aksi"><div class="acts"><button class="mini" data-sedit="\${esc(x.id)}">Ubah</button><button class="mini del" data-sdel="\${esc(x.id)}">Hapus</button></div></td></tr>\`).join('')}</tbody></table>\`;
}
function viewSantri(){
 const head=\`<div class="head" style="margin-top:36px"><div><h2>Daftar Santri</h2><p class="sub">Data santri TPA Daruttaqwa: nama, orang tua atau wali, kelas, dan infaq. Hanya bisa dibuka oleh pengurus karena berisi data anak.</p></div>
  \${isAdm()&&SAN?'<div class="tools"><button class="pri" id="scopy">Salin daftar</button><button id="scsv">Unduh CSV</button></div>':''}</div>\`;
 if(!isAdm())return \`<div id="daftar">\${head}<div class="empty lock">Daftar santri berisi data anak, jadi hanya pengurus yang bisa membukanya.<br><br><button class="pri" id="alogin">Masuk pengurus</button></div></div>\`;
 if(!SAN)return \`<div id="daftar">\${head}<div class="empty">\${sanErr?esc(sanErr):'Memuat daftar santri…'}</div></div>\`;
 const all=santriAll(),e=SEDIT&&all.find(x=>x.id===SEDIT);
 const perKelas=KELAS.map(k=>[k,all.filter(x=>x.kelas===k).length]).filter(a=>a[1]);
 return \`<div id="daftar">\${head}
 <div class="sum"><div class="stat big"><small>Jumlah santri</small><b>\${all.length} Santri</b></div>
  <div class="stat"><small>Total infaq / SPP bulanan</small><b class="v-in">\${rp(all.reduce((s,x)=>s+(+x.iuran||0),0))}</b></div>
  <div class="stat"><small>Per kelas</small><b style="font-size:15px;white-space:normal;line-height:1.5">\${perKelas.length?perKelas.map(a=>esc(a[0])+': '+a[1]).join(' · '):'-'}</b></div></div>
 <form class="form" id="sf2"><h3>\${e?'Ubah data santri':'Tambah santri'}</h3>
  <div class="row2"><label><span>Tanggal daftar</span><input class="f" type="date" id="stg" value="\${esc(e?e.tanggal:today())}" required></label>
   <label><span>Kelas / jilid</span><select id="skl">\${KELAS.map(k=>\`<option \${e&&e.kelas===k?'selected':''}>\${esc(k)}</option>\`).join('')}</select></label></div>
  <label><span>Nama santri</span><input class="f" id="snm" maxlength="100" value="\${esc(e?e.nama:'')}" required></label>
  <div class="row2"><label><span>Nama orang tua / wali</span><input class="f" id="swl" maxlength="100" value="\${esc(e?e.wali||'':'')}"></label>
   <label><span>No. HP wali (opsional)</span><input class="f" id="shp" inputmode="tel" maxlength="30" value="\${esc(e?e.hp||'':'')}"></label></div>
  <div class="row2"><label><span>Infaq / SPP per bulan (Rp)</span><input class="f" id="siu" inputmode="numeric" value="\${e&&e.iuran?(+e.iuran).toLocaleString('id-ID'):''}" placeholder="contoh: 10.000"></label>
   <label><span>Keterangan (opsional)</span><input class="f" id="skt" maxlength="200" value="\${esc(e?e.keterangan||'':'')}" placeholder="contoh: umur 8 tahun"></label></div>
  <div class="tools"><button class="pri" type="submit" id="ssub2">\${e?'Simpan perubahan':'Simpan santri'}</button>\${e?'<button type="button" id="sbatal">Batal</button>':''}</div></form>
 <div class="filt"><label style="flex:1 1 220px">Cari santri<input class="f" id="sq" value="\${esc(SQ)}" placeholder="Nama santri, wali, kelas…"></label></div>
 <div id="slist">\${santriList()}</div></div>\`;
}
const viewStrukturX=d=>viewStruktur(d)+(d.id==='fardu-kifayah'?\`<div id="daftar" style="margin-top:36px">\${viewAnggota()}</div>\`:d.id==='tpa'?viewSantri():d.id==='kerukunan'?\`<div id="daftar" style="margin-top:36px">\${viewKerukunan()}</div>\`:'');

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
/* ---------- tambah anggota banyak sekaligus ---------- */
let BT='',BTG='2026-09-01',BSK=true,BOPEN=false;
const IURAN_THN=100000;
function bacaMasal(txt){
 const out=[];
 String(txt||'').split(/\\r?\\n/).forEach(raw=>{
  let l=raw.trim();if(!l)return;
  const sep=l.includes('\\t')?'\\t':l.includes(';')?';':l.includes('|')?'|':null;
  let c=sep?l.split(sep).map(x=>x.trim()):[l];
  if(/^\\d+[.)]?$/.test(c[0])&&c.length>1)c.shift();
  c[0]=c[0].replace(/^\\d+[.)]\\s+/,'');
  if(/^nama/i.test(c[0]))return;
  const bersih=x=>/^[-—–]*$/.test(x||'')?'':x;
  const nama=c[0],alamat=bersih(c[1])||'',masa=bersih(c[2])||'';
  let iuran=+String(bersih(c[3])||'').replace(/\\D/g,'')||0;
  if(!iuran&&masa){const m=masa.match(/(\\d+)\\s*(tahun|thn|bulan|bln)/i);
   if(m){const bln=/^t/i.test(m[2])?+m[1]*12:+m[1];iuran=Math.round(bln/12*IURAN_THN)}}
  if(nama)out.push({nama,alamat,masa,iuran});
 });
 return out;
}
function bulkPrev(){
 const d=bacaMasal(BT),ada=new Set((ANG||[]).map(a=>a.nama.trim().toLowerCase()));
 if(!d.length)return '<p class="note" style="margin:8px 0 0">Belum ada baris yang terbaca.</p>';
 const dup=d.filter(x=>ada.has(x.nama.toLowerCase())).length,tot=d.reduce((s,x)=>s+x.iuran,0);
 return \`<p class="note" style="margin:8px 0">Terbaca <b>\${d.length}</b> nama, total iuran <b>\${rp(tot)}</b>\${dup?\`, <b>\${dup}</b> nama sudah ada di daftar\${BSK?' (akan dilewati)':''}\`:''}.</p>
 <div style="max-height:240px;overflow:auto"><table class="tbl"><thead><tr><th>No</th><th>Nama</th><th>Alamat</th><th>Masa</th><th class="r">Iuran</th></tr></thead><tbody>
 \${d.map((x,i)=>\`<tr\${ada.has(x.nama.toLowerCase())?' style="opacity:.55"':''}><td>\${i+1}</td><td>\${esc(x.nama)}</td><td>\${esc(x.alamat)||'-'}</td><td>\${esc(x.masa)||'-'}</td><td class="r">\${x.iuran?rp(x.iuran):'-'}</td></tr>\`).join('')}</tbody></table></div>\`;
}
function bulkPanel(){
 return \`<details class="form" id="bulk"\${BOPEN?' open':''}><summary style="cursor:pointer;font-weight:700">Tambah banyak sekaligus (tempel daftar)</summary>
 <p class="note" style="margin:10px 0">Satu baris satu kepala keluarga. Pisahkan kolom dengan titik koma, garis tegak, atau tab (salin langsung dari Excel). Urutan: <b>Nama ; Alamat ; Masa iuran ; Jumlah</b>. Alamat, masa, dan jumlah boleh dikosongkan. Kalau jumlah kosong, dihitung dari masa iuran (1 tahun = Rp100.000).</p>
 <label><span>Daftar nama</span><textarea class="f" id="btx" rows="9" placeholder="Kusnadi; Gang suka damai; 1 tahun; 100000&#10;H. Sanol; Parto muksin; 1 tahun&#10;Sattar; Gang suka damai; 6 bulan">\${esc(BT)}</textarea></label>
 <div class="row2"><label><span>Tanggal daftar (semua)</span><input class="f" type="date" id="btg" value="\${esc(BTG)}"></label>
 <label class="chk" style="align-self:end"><input type="checkbox" id="bsk"\${BSK?' checked':''}> Lewati nama yang sudah ada</label></div>
 <div id="bprev">\${bulkPrev()}</div>
 <div class="tools" style="margin-top:14px"><button class="pri" type="button" id="bsimpan">Simpan semua</button><button type="button" id="bkosong">Kosongkan</button></div></details>\`;
}
$('view').addEventListener('input',e=>{const i=e.target;
 if(i.id==='btx'){BT=i.value;$('bprev').innerHTML=bulkPrev()}
 if(i.id==='btg')BTG=i.value;});
$('view').addEventListener('change',e=>{const i=e.target;
 if(i.id==='bsk'){BSK=i.checked;$('bprev').innerHTML=bulkPrev()}});
$('view').addEventListener('toggle',e=>{if(e.target.id==='bulk')BOPEN=e.target.open},true);
$('view').addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
 if(t.id==='bkosong'){BT='';render();return}
 if(t.id==='bsimpan'){const d=bacaMasal(BT);if(!d.length){say('Tempel dulu daftar namanya');return}
  t.disabled=true;t.textContent='Menyimpan…';
  try{const j=await api('/api/anggota/massal',{method:'POST',body:JSON.stringify({tanggal:BTG,lewati:BSK,daftar:d})});
   ANG=j.anggota;BT='';say(\`\${j.tambah} anggota ditambahkan\`+(j.lewat?\`, \${j.lewat} dilewati karena sudah ada\`:''));render()}
  catch(er){say(er.message);t.disabled=false;t.textContent='Simpan semua';if(er.status===401)logout()}}
});

$('view').addEventListener('click',async e=>{const t=e.target.closest('button');if(!t||t.id!=='akas')return;
 const tot=(ANG||[]).reduce((s,x)=>s+(+x.iuran||0),0);
 if(!tot){say('Belum ada iuran tercatat');return}
 if(!t.dataset.c){t.dataset.c=1;t.textContent='Catat '+rp(tot)+'? Tekan lagi';
  setTimeout(()=>{if(t.isConnected){delete t.dataset.c;t.textContent='Catat iuran ke kas'}},4000);return}
 t.disabled=true;
 try{const j=await api('/api/laporan',{method:'POST',body:JSON.stringify({unit:'fardu-kifayah',jenis:'masuk',kategori:'Iuran anggota',tanggal:today(),
   uraian:'Iuran anggota '+ANG.length+' KK',jumlah:tot,catatan:'Dicatat dari Daftar Anggota'})});
  LAP=j.laporan;say('Iuran '+rp(tot)+' dicatat di Kas Fardu Kifayah');render()}
 catch(er){say(er.message);t.disabled=false;t.textContent='Catat iuran ke kas';if(er.status===401)logout()}
});

/* ---------- anggota kerukunan (kas tersendiri) ---------- */
let KRK=null,KRKerr='',KRQ='',KRTAB='aktif',KEDITK=null,KBTX='',KBOPEN=false;
async function loadKerukunan(){if(!isAdm())return;
 try{const j=await api('/api/kerukunan');KRK=j.kerukunan||[];KRKerr=''}
 catch(e){KRKerr=e.message;if(e.status===401){logout();return}}
 if(view.dataset.id==='kerukunan')render()}
const krAll=()=>(KRK||[]).slice().sort((a,b)=>a.nama.localeCompare(b.nama,'id'));
function krKas(){const a=LAP.filter(x=>unitOf(x)==='kerukunan'),m=total(a,'masuk'),k=total(a,'keluar');return {m,k,s:m-k}}
function krList(){
 const wafat=KRTAB==='wafat',all=krAll().filter(x=>!!x.wafat===wafat),q=KRQ.trim().toLowerCase();
 const list=q?all.filter(x=>(x.nama+' '+(x.alamat||'')+' '+(x.keterangan||'')).toLowerCase().includes(q)):all;
 if(!list.length)return \`<div class="empty">\${all.length?'Tidak ada nama yang cocok.':wafat?'Belum ada anggota yang wafat.':'Belum ada anggota. Isi formulir atau tempel daftar di atas.'}</div>\`;
 return \`<table class="tbl stack"><thead><tr><th>No</th><th>Nama</th><th>Alamat</th><th class="r">Iuran</th><th>\${wafat?'Tanggal wafat':'Tgl daftar'}</th><th>Aksi</th></tr></thead><tbody>
 \${list.map((x,i)=>\`<tr><td data-l="No">\${i+1}</td><td data-l="Nama"><b>\${esc(x.nama)}</b>\${x.keterangan?\`<br><small>\${esc(x.keterangan)}</small>\`:''}</td>
  <td data-l="Alamat">\${esc(x.alamat||'-')}</td><td data-l="Iuran" class="r">\${x.iuran?rp(x.iuran):'-'}</td>
  <td data-l="\${wafat?'Tanggal wafat':'Tgl daftar'}">\${esc(tglNum(wafat?(x.tglWafat||x.tanggal):x.tanggal))}</td>
  <td data-l="Aksi"><div class="acts"><button class="mini" data-kredit="\${esc(x.id)}">Ubah</button>
  <button class="mini" data-krwf="\${esc(x.id)}">\${wafat?'Aktifkan lagi':'Tandai wafat'}</button>
  <button class="mini del" data-krdel="\${esc(x.id)}">Hapus</button></div></td></tr>\`).join('')}</tbody></table>\`;
}
function krBulkPrev(){const d=bacaMasal(KBTX);
 if(!d.length)return '<p class="note" style="margin:8px 0 0">Belum ada baris yang terbaca.</p>';
 return \`<p class="note" style="margin:8px 0">Terbaca <b>\${d.length}</b> nama, total iuran <b>\${rp(d.reduce((s,x)=>s+x.iuran,0))}</b>.</p>\`}
function viewKerukunan(){
 const kas=krKas();
 const stat=(l,v,c)=>\`<div class="stat"><small>\${l}</small><b class="\${c||''}">\${v}</b></div>\`;
 const kasHtml=\`\${stat('Kas terkumpul',rp(kas.m),'v-in')}\${stat('Kas keluar',rp(kas.k),'v-out')}\${stat('Simpanan kas',rp(kas.s))}\`;
 const head=\`<div class="head"><div><h2>Anggota Kerukunan</h2><p class="sub">Data anggota dan kas kerukunan. Kas ini tersendiri dan tidak digabung dengan kas lain. Daftar anggota hanya bisa dibuka pengurus.</p></div>
 <div class="tools"><a class="btn pri" href="#keuangan-kerukunan">Buka kas kerukunan</a></div></div>\`;
 if(!isAdm())return head+\`<div class="sum">\${kasHtml}</div><div class="empty lock">Daftar anggota dan anggota wafat berisi data pribadi warga, jadi hanya pengurus yang bisa membukanya.<br><br><button class="pri" id="alogin">Masuk pengurus</button></div>\`;
 if(!KRK)return head+\`<div class="sum">\${kasHtml}</div><div class="empty">\${KRKerr?esc(KRKerr):'Memuat daftar anggota…'}</div>\`;
 const all=krAll(),aktif=all.filter(x=>!x.wafat),wf=all.filter(x=>x.wafat),e=KEDITK&&all.find(x=>x.id===KEDITK);
 return head+\`<div class="sum"><div class="stat big"><small>Anggota aktif</small><b>\${aktif.length} orang</b></div>
  \${stat('Anggota wafat',wf.length+' orang')}\${kasHtml}</div>
 <form class="form" id="krf"><h3>\${e?'Ubah data anggota':'Tambah anggota kerukunan'}</h3>
  <label><span>Nama</span><input class="f" id="krnm" maxlength="100" value="\${esc(e?e.nama:'')}" required></label>
  <label><span>Alamat</span><input class="f" id="kral" maxlength="100" value="\${esc(e?e.alamat||'':'')}"></label>
  <div class="row2"><label><span>Tanggal daftar</span><input class="f" type="date" id="krtg" value="\${esc(e?e.tanggal:today())}"></label>
  <label><span>Iuran (Rp)</span><input class="f" id="kriu" inputmode="numeric" value="\${e&&e.iuran?(+e.iuran).toLocaleString('id-ID'):''}"></label></div>
  <label><span>Keterangan (opsional)</span><input class="f" id="krkt" maxlength="200" value="\${esc(e?e.keterangan||'':'')}"></label>
  \${e?\`<div class="row2"><label class="chk"><input type="checkbox" id="krwf"\${e.wafat?' checked':''}> Sudah wafat</label>
  <label><span>Tanggal wafat</span><input class="f" type="date" id="krwt" value="\${esc(e.tglWafat||today())}"></label></div>\`:''}
  <div class="tools" style="margin-top:14px"><button class="pri" type="submit" id="krsub">\${e?'Simpan perubahan':'Simpan anggota'}</button>\${e?'<button type="button" id="krbatal">Batal</button>':''}</div></form>
 <details class="form" id="krbulk"\${KBOPEN?' open':''}><summary style="cursor:pointer;font-weight:700">Tambah banyak sekaligus (tempel daftar)</summary>
  <p class="note" style="margin:10px 0">Satu baris satu orang: <b>Nama ; Alamat ; Masa ; Jumlah</b> (alamat, masa, jumlah boleh kosong). Bisa salin dari Excel.</p>
  <textarea class="f" id="krbtx" rows="7">\${esc(KBTX)}</textarea><div id="krbprev">\${krBulkPrev()}</div>
  <div class="tools" style="margin-top:12px"><button class="pri" type="button" id="krbsimpan">Simpan semua</button></div></details>
 <div class="tools" style="margin:18px 0 8px"><button class="\${KRTAB==='aktif'?'pri':''}" data-krtab="aktif">Anggota aktif (\${aktif.length})</button><button class="\${KRTAB==='wafat'?'pri':''}" data-krtab="wafat">Anggota wafat (\${wf.length})</button><button id="krcsv">Unduh CSV</button></div>
 <div class="filt"><label style="flex:1 1 220px">Cari nama<input class="f" id="krq" value="\${esc(KRQ)}" placeholder="Nama atau alamat…"></label></div>
 <div id="krlist">\${krList()}</div>\`;
}
$('view').addEventListener('input',e=>{const i=e.target;
 if(i.id==='kriu'){const n=i.value.replace(/\\D/g,'');i.value=n?(+n).toLocaleString('id-ID'):''}
 if(i.id==='krq'){KRQ=i.value;$('krlist').innerHTML=krList()}
 if(i.id==='krbtx'){KBTX=i.value;$('krbprev').innerHTML=krBulkPrev()}});
$('view').addEventListener('toggle',e=>{if(e.target.id==='krbulk')KBOPEN=e.target.open},true);
$('view').addEventListener('submit',async e=>{if(e.target.id!=='krf')return;e.preventDefault();
 const b=$('krsub');b.disabled=true;
 const body={nama:$('krnm').value.trim(),alamat:$('kral').value.trim(),tanggal:$('krtg').value,iuran:+$('kriu').value.replace(/\\D/g,''),keterangan:$('krkt').value.trim()};
 if(KEDITK){body.wafat=$('krwf').checked;body.tglWafat=$('krwt').value}
 try{const j=await api('/api/kerukunan'+(KEDITK?'/'+encodeURIComponent(KEDITK):''),{method:KEDITK?'PUT':'POST',body:JSON.stringify(body)});
  KRK=j.kerukunan;say(KEDITK?'Data diperbarui':'Anggota tersimpan');KEDITK=null;render()}
 catch(er){say(er.message);b.disabled=false;if(er.status===401)logout()}});
$('view').addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
 const set=async(id,body,msg)=>{try{const j=await api('/api/kerukunan/'+encodeURIComponent(id),{method:'PUT',body:JSON.stringify(body)});KRK=j.kerukunan;say(msg);render()}catch(er){say(er.message);t.disabled=false}};
 if(t.dataset.krtab){KRTAB=t.dataset.krtab;render();return}
 if(t.dataset.kredit){KEDITK=t.dataset.kredit;render();$('krf').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.id==='krbatal'){KEDITK=null;render();return}
 if(t.dataset.krwf){const x=KRK.find(a=>a.id===t.dataset.krwf);t.disabled=true;
  await set(x.id,x.wafat?{wafat:false}:{wafat:true,tglWafat:today()},x.wafat?'Anggota diaktifkan lagi':'Dipindah ke anggota wafat');return}
 if(t.dataset.krdel){if(!t.dataset.c){t.dataset.c=1;t.textContent='Yakin? Tekan lagi';setTimeout(()=>{if(t.isConnected){delete t.dataset.c;t.textContent='Hapus'}},3000);return}
  t.disabled=true;try{const j=await api('/api/kerukunan/'+encodeURIComponent(t.dataset.krdel),{method:'DELETE'});KRK=j.kerukunan;say('Anggota dihapus');render()}catch(er){say(er.message);t.disabled=false}return}
 if(t.id==='krbsimpan'){const d=bacaMasal(KBTX);if(!d.length){say('Tempel dulu daftar namanya');return}
  t.disabled=true;try{const j=await api('/api/kerukunan/massal',{method:'POST',body:JSON.stringify({tanggal:today(),lewati:true,daftar:d})});
   KRK=j.kerukunan;KBTX='';say(\`\${j.tambah} anggota ditambahkan\`+(j.lewat?\`, \${j.lewat} dilewati\`:''));render()}catch(er){say(er.message);t.disabled=false}return}
 if(t.id==='krcsv'){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const rows=[['No','Nama','Alamat','Iuran','Status','Tanggal wafat','Keterangan']].concat(krAll().map((x,i)=>[i+1,x.nama,x.alamat||'',x.iuran||'',x.wafat?'Wafat':'Aktif',x.wafat?tglNum(x.tglWafat||''):'',x.keterangan||'']));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+rows.map(r=>r.map(q).join(';')).join('\\r\\n')],{type:'text/csv'}));a.download='anggota-kerukunan.csv';
  document.body.appendChild(a);a.click();a.remove()}
});


/* =================== rangka, menu, pencarian, notifikasi =================== */
const SEMUA_HAL=['beranda','yayasan','kegiatan','keuangan','anggota','laporan','dokumen','pengaturan'];
function route(){
 const h=(location.hash||'#beranda').slice(1)||'beranda';
 if(h.startsWith('keuangan')){const u=h.slice(9);
  if(u&&KAS[u]){if(u!==U){U=u;F={bulan:'semua',jenis:'semua',q:''};JNS='masuk'}return {id:'keuangan',u}}
  return {id:'keuangan-ringkasan'}}
 if(ORD.includes(h))return {id:h};
 if(SEMUA_HAL.includes(h))return {id:h};
 return {id:'beranda'};
}
const inProf=r=>r.id==='yayasan'||ORD.includes(r.id);
const inKeu=r=>r.id==='keuangan'||r.id==='keuangan-ringkasan';
function renderSide(r){
 const A=(on,h,i,l)=>\`<a class="nv \${on?'on':''}" href="\${h}" \${on?'aria-current="page"':''}>\${ic(i)}<span>\${l}</span></a>\`;
 const sb=(h,l,on)=>\`<a href="\${h}" \${on?'class="on" aria-current="page"':''}>\${esc(l)}</a>\`;
 $('side').innerHTML=\`<a class="brand" href="#beranda">\${$('tpl-logo').innerHTML}<b>Musholla<br>Daruttaqwa</b></a>
 <nav aria-label="Menu utama">
  \${A(r.id==='beranda','#beranda','home','Beranda')}
  <button class="nv \${inProf(r)&&!OPEN.profil?'on':''}" data-grp="profil" aria-expanded="\${OPEN.profil}">\${ic('idcard')}<span>Profil & Data</span>\${ic('chev','chev')}</button>
  <div class="subnv" \${OPEN.profil?'':'hidden'}>\${sb('#yayasan','Yayasan',r.id==='yayasan')}\${ORD.map(id=>sb('#'+id,LBL[id],r.id===id)).join('')}</div>
  \${A(r.id==='kegiatan','#kegiatan','cal','Kegiatan & Jadwal')}
  <button class="nv \${inKeu(r)&&!OPEN.keu?'on':''}" data-grp="keu" aria-expanded="\${OPEN.keu}">\${ic('coins')}<span>Keuangan</span>\${ic('chev','chev')}</button>
  <div class="subnv" \${OPEN.keu?'':'hidden'}>\${sb('#keuangan','Ringkasan semua kas',r.id==='keuangan-ringkasan')}\${ORD.map(id=>sb('#keuangan-'+id,KAS[id],r.id==='keuangan'&&r.u===id)).join('')}</div>
  \${A(r.id==='anggota','#anggota','users','Anggota & Iuran')}
  \${A(r.id==='laporan','#laporan','doc','Laporan')}
  \${A(r.id==='dokumen','#dokumen','folder','Surat & Dokumen')}
  \${A(r.id==='pengaturan','#pengaturan','gear','Pengaturan')}
 </nav>
 <div class="bawah"><button class="nv" id="sidekeluar">\${ic('out')}<span>\${isAdm()?'Keluar':'Masuk pengurus'}</span></button></div>\`;
}
function renderTop(){
 const s=S();$('subttl').textContent=\`\${s.nama} – \${s.alamat}\`;
 $('usrnm').textContent=isAdm()?'Admin':'Tamu';
 const m=mendatang(7);const b=$('badge');b.hidden=!m.length;b.textContent=m.length;
 $('bellp').innerHTML=\`<h4>Kegiatan 7 hari ke depan</h4>\`+(m.length?m.map(k=>\`<a href="#kegiatan"><span>\${esc(k.judul)}</span><small>\${esc(k.tanggal===today()?'Hari ini':tglID(k.tanggal))}\${k.jam?' · '+esc(k.jam):''}\${k.tempat?' · '+esc(k.tempat):''}</small></a>\`).join(''):'<div class="nol">Tidak ada kegiatan dalam 7 hari ke depan.</div>')
  +\`<a href="#kegiatan"><span style="color:var(--hjt)">Lihat semua kegiatan</span></a>\`;
 $('usrp').innerHTML=\`<h4>\${isAdm()?'Masuk sebagai pengurus':'Anda belum masuk'}</h4>\`
  +(isAdm()?\`<button class="it" data-u="out"><span>Keluar</span></button>\`:\`<button class="it" data-u="in"><span>Masuk pengurus</span></button>\`)
  +\`<a href="#pengaturan"><span>Pengaturan</span></a>\`+(mandiri()?'':\`<button class="it" data-pasang="1"><span>Pasang aplikasi di HP</span></button>\`);
}
function render(){
 const r=route();
 if(ANG)KKN=ANG.length;
 if(SAN)SANN=SAN.length;
 renderSide(r);renderTop();
 $('msg').innerHTML=!online&&err?\`<div class="banner">Data online belum tersambung: \${esc(err)}. Struktur di bawah memakai data awal.</div>\`:'';
 view.dataset.id=r.id;
 const V={beranda:viewBeranda,yayasan:viewYayasan,kegiatan:viewKegiatan,'keuangan-ringkasan':viewRingkasan,keuangan:viewKeuangan,anggota:viewAnggota,laporan:viewLaporan,dokumen:viewDokumen,pengaturan:viewPengaturan};
 view.innerHTML=ORD.includes(r.id)?viewStrukturX(D.find(d=>d.id===r.id)):(V[r.id]||viewBeranda)();
 if(r.id==='beranda'&&$('hero'))$('hero').innerHTML=$('tpl-hero').innerHTML;
 FOTO=[];
}
function tutupPop(){document.querySelectorAll('.pop.on').forEach(p=>p.classList.remove('on'));$('bell').setAttribute('aria-expanded','false');$('usr').setAttribute('aria-expanded','false')}
const tutupSide=()=>{$('side').classList.remove('open');$('scrim').classList.remove('on')};
function bukaLogin(){tutupPop();tutupSide();$('pwerr').textContent='';$('pw').value='';$('lg').classList.add('on');$('pw').focus()}
function logout(){PW='';try{sessionStorage.removeItem('mdt-admin')}catch(e){}W={};ANG=null;AEDIT=null;DOK=null;SAN=null;KRK=null;SEDIT=null;KEDIT=null;render()}
function aksiAkun(){tutupPop();tutupSide();if(isAdm()){logout();say('Anda sudah keluar')}else bukaLogin()}
let ajak=null;
const mandiri=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function pasangApp(){tutupPop();tutupSide();
 if(ajak){ajak.prompt();Promise.resolve(ajak.userChoice).catch(()=>{});ajak=null;return}
 $('ph').classList.add('on');$('phx').focus()}

/* ---------- menu samping ---------- */
$('burger').onclick=()=>{$('side').classList.add('open');$('scrim').classList.add('on')};
$('scrim').onclick=tutupSide;
$('side').addEventListener('click',e=>{
 const g=e.target.closest('[data-grp]');
 if(g){OPEN[g.dataset.grp]=!OPEN[g.dataset.grp];renderSide(route());return}
 if(e.target.closest('#sidekeluar')){aksiAkun();return}
 if(e.target.closest('a'))tutupSide();
});

/* ---------- pop-up: notifikasi, akun, pencarian ---------- */
$('bell').onclick=e=>{e.stopPropagation();const on=!$('bellp').classList.contains('on');tutupPop();if(on){$('bellp').classList.add('on');$('bell').setAttribute('aria-expanded','true')}};
$('usr').onclick=e=>{e.stopPropagation();const on=!$('usrp').classList.contains('on');tutupPop();if(on){$('usrp').classList.add('on');$('usr').setAttribute('aria-expanded','true')}};
$('bellp').addEventListener('click',e=>{if(e.target.closest('a'))tutupPop()});
$('usrp').addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
 if(b.dataset.u==='in'){bukaLogin();return}if(b.dataset.u==='out'){aksiAkun();return}
 if(b.dataset.pasang){pasangApp();return}tutupPop()});
document.addEventListener('click',e=>{if(!e.target.closest('.rel,.sbox'))tutupPop()});

function cari(q){
 q=q.trim().toLowerCase();if(q.length<2)return [];
 const out=[];const add=(t,s,h)=>{if(out.length<12)out.push({t,s,h})};
 const hal=[['Beranda','#beranda'],['Yayasan','#yayasan'],...ORD.map(id=>[LBL[id],'#'+id]),['Kegiatan & Jadwal','#kegiatan'],['Keuangan','#keuangan'],...ORD.map(id=>[KAS[id],'#keuangan-'+id]),['Anggota & Iuran','#anggota'],['Laporan','#laporan'],['Surat & Dokumen','#dokumen'],['Pengaturan','#pengaturan']];
 hal.filter(([l])=>l.toLowerCase().includes(q)).slice(0,3).forEach(([l,h])=>add('Halaman',l,h));
 for(const d of D)for(const p of allPos(d))for(const n of names(d.id,p[0],p[2]||1,p[3]).filter(Boolean))
  if(n.toLowerCase().includes(q)||p[0].toLowerCase().includes(q))add('Pengurus',\`\${n} — \${p[0]} (\${LBL[d.id]})\`,'#'+d.id);
 KEG.filter(k=>(k.judul+' '+(k.pemateri||'')+' '+(k.tempat||'')).toLowerCase().includes(q)).forEach(k=>add('Kegiatan',\`\${k.judul} — \${tglID(k.tanggal)}\`,'#kegiatan'));
 LAP.filter(x=>(x.uraian+' '+x.kategori+' '+(x.catatan||'')).toLowerCase().includes(q)).forEach(x=>add('Transaksi',\`\${x.uraian} — \${rp(x.jumlah)} (\${LBL[unitOf(x)]||''})\`,'#keuangan-'+unitOf(x)));
 if(isAdm()){(ANG||[]).filter(a=>(a.nama+' '+(a.alamat||'')+' '+(a.keterangan||'')).toLowerCase().includes(q)).forEach(a=>add('Anggota Fardu Kifayah',a.nama,'#fardu-kifayah'));
  (SAN||[]).filter(a=>(a.nama+' '+(a.wali||'')).toLowerCase().includes(q)).forEach(a=>add('Santri',\`\${a.nama} — \${a.kelas}\`,'#tpa'));
  (DOK||[]).filter(d=>(d.judul+' '+(d.nomor||'')+' '+(d.keterangan||'')).toLowerCase().includes(q)).forEach(d=>add('Dokumen',d.judul,'#dokumen'))}
 return out;
}
function renderCari(){
 const q=$('gs').value.trim(),p=$('gsr');
 if(q.length<2){p.classList.remove('on');return}
 const r=cari(q);
 p.innerHTML=r.length?r.map(x=>\`<a href="\${esc(x.h)}"><span>\${esc(x.s)}</span><small>\${esc(x.t)}</small></a>\`).join(''):\`<div class="nol">Tidak ada hasil untuk “\${esc(q)}”.</div>\`;
 p.classList.add('on');
}
$('gs').addEventListener('input',renderCari);
$('gs').addEventListener('focus',renderCari);
$('gs').addEventListener('keydown',e=>{
 if(e.key==='Enter'){e.preventDefault();const a=$('gsr').querySelector('a');if(a)a.click()}
 if(e.key==='Escape'){$('gsr').classList.remove('on');$('gs').blur()}});
$('gsr').addEventListener('click',e=>{if(e.target.closest('a')){$('gsr').classList.remove('on');$('gs').value=''}});

/* ---------- aksi di halaman ---------- */
view.addEventListener('input',e=>{const i=e.target;
 if(i.id==='kq'){KQ.q=i.value;$('klist').innerHTML=kList()}
 if(i.id==='sq'){SQ=i.value;$('slist').innerHTML=santriList()}
 if(i.id==='siu'){const n=i.value.replace(/\\D/g,'');i.value=n?(+n).toLocaleString('id-ID'):''}
 if(i.id==='ssn'||i.id==='spr')i.value=i.value.replace(/\\D/g,'');
});
view.addEventListener('change',async e=>{const i=e.target;
 if(i.id==='kfk'){KQ.kat=i.value;render()}
 if(i.id==='lfk'){LF.kas=i.value;render()}
 if(i.id==='lfb'){LF.bulan=i.value;render()}
 if(i.id==='kpo'){const f=i.files[0];KPO=null;const pv=$('kpv');
  if(!f){pv.innerHTML='';return}
  if(f.type==='application/pdf'&&f.size>5e6){pv.textContent='File PDF terlalu besar (maksimal 5 MB)';i.value='';return}
  pv.textContent='Memproses file…';
  try{
   if(f.type==='application/pdf'){
    const b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(new Error('File tidak bisa dibaca'));r.readAsDataURL(f)});
    KPO={b64,mime:'application/pdf',nama:f.name};pv.textContent='PDF siap disimpan: '+f.name;
   }else{const u=await kecilkan(f);KPO={b64:u.split(',')[1],mime:'image/jpeg',nama:f.name};pv.innerHTML=\`<img src="\${u}" alt="Pratinjau poster" style="max-width:200px;border-radius:10px">\`}
  }catch(er){pv.textContent=er.message}}
 if(i.id==='dfl'){const f=i.files[0];DFILE=null;const pv=$('dprev');
  if(!f){pv.innerHTML='';return}
  if(f.size>5e6&&f.type==='application/pdf'){pv.textContent='File PDF terlalu besar (maksimal 5 MB)';i.value='';return}
  pv.textContent='Memproses file…';
  try{
   if(f.type==='application/pdf'){
    const b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(new Error('File tidak bisa dibaca'));r.readAsDataURL(f)});
    DFILE={b64,mime:'application/pdf',nama:f.name.replace(/\\.pdf$/i,'')};pv.textContent='PDF siap disimpan: '+f.name;
   }else{const u=await kecilkan(f);DFILE={b64:u.split(',')[1],mime:'image/jpeg',nama:f.name.replace(/\\.[^.]+$/,'')};pv.innerHTML=\`<img src="\${u}" alt="Pratinjau dokumen">\`}
  }catch(er){pv.textContent=er.message}}
});
view.addEventListener('submit',async e=>{const f=e.target.id;
 const kirim=async(btn,fn)=>{e.preventDefault();btn.disabled=true;try{await fn()}catch(er){say(er.message);if(er.status===401)logout()}btn.disabled=false};
 if(f==='kf')return kirim($('ksub'),async()=>{
  const body={judul:$('kjd').value.trim(),tanggal:$('ktg').value,jam:$('kjm').value,kategori:$('kkt').value,pemateri:$('kpm').value.trim(),tempat:$('ktp').value.trim(),catatan:$('kct').value.trim(),
   poster:KPO?KPO.b64:null,posterMime:KPO?KPO.mime:null,posterNama:KPO?KPO.nama:'',hapusPoster:!!($('khp')&&$('khp').checked)};
  const j=await api('/api/kegiatan'+(KEDIT?'/'+encodeURIComponent(KEDIT):''),{method:KEDIT?'PUT':'POST',body:JSON.stringify(body)});
  KEG=j.kegiatan;say(KEDIT?'Kegiatan diperbarui':'Kegiatan tersimpan');KEDIT=null;KPO=null;render()});
 if(f==='sf2')return kirim($('ssub2'),async()=>{
  const body={tanggal:$('stg').value,kelas:$('skl').value,nama:$('snm').value.trim(),wali:$('swl').value.trim(),hp:$('shp').value.trim(),iuran:+$('siu').value.replace(/\\D/g,''),keterangan:$('skt').value.trim()};
  const j=await api('/api/santri'+(SEDIT?'/'+encodeURIComponent(SEDIT):''),{method:SEDIT?'PUT':'POST',body:JSON.stringify(body)});
  SAN=j.santri;say(SEDIT?'Data santri diperbarui':'Santri tersimpan');SEDIT=null;render()});
 if(f==='yf')return kirim($('ysub'),async()=>{
  const j=await api('/api/setelan',{method:'PUT',body:JSON.stringify({nama:$('ynm').value,alamat:$('yal').value,email:$('yem').value,telepon:$('ytl').value,tentang:$('yta').value})});
  SET=j.setelan;say('Profil yayasan tersimpan');render()});
 if(f==='sf')return kirim($('ssub'),async()=>{
  const j=await api('/api/setelan',{method:'PUT',body:JSON.stringify({santri:+$('ssn').value||0,progres:Math.min(100,+$('spr').value||0)})});
  SET=j.setelan;say('Angka beranda tersimpan');render()});
 if(f==='df')return kirim($('dsub'),async()=>{
  const j=await api('/api/dokumen',{method:'POST',body:JSON.stringify({judul:$('djd').value.trim(),jenis:$('djn').value,nomor:$('dno').value.trim(),tanggal:$('dtg').value,keterangan:$('dkt').value.trim(),
   file:DFILE?DFILE.b64:null,mime:DFILE?DFILE.mime:null,nama:DFILE?DFILE.nama:''})});
  DOK=j.dokumen;DFILE=null;say('Dokumen tersimpan');render()});
});
view.addEventListener('click',async e=>{
 const im=e.target.closest('[data-pimg]');if(im){$('lbimg').src=im.dataset.pimg;$('lb').classList.add('on');$('lbx').focus();return}
 const t=e.target.closest('button');if(!t)return;
 if(t.dataset.scroll){const el=$(t.dataset.scroll);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.dataset.sedit){SEDIT=t.dataset.sedit;render();$('sf2').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.id==='sbatal'){SEDIT=null;render();return}
 if(t.dataset.sdel){if(!confirmBtn(t))return;t.disabled=true;
  try{const j=await api('/api/santri/'+encodeURIComponent(t.dataset.sdel),{method:'DELETE'});SAN=j.santri;if(SEDIT===t.dataset.sdel)SEDIT=null;say('Santri dihapus');render()}
  catch(er){say(er.message);t.disabled=false;if(er.status===401)logout()}return}
 if(t.id==='scopy'){const a=santriAll();salin(\`*DAFTAR SANTRI TPA DARUTTAQWA*\\nBasirih Hilir\\n\\n\`+a.map((x,i)=>\`\${i+1}. \${x.nama} (\${x.kelas})\${x.wali?' - wali: '+x.wali:''}\`).join('\\n')+\`\\n\\nJumlah: \${a.length} santri\`);return}
 if(t.id==='scsv'){const rows=[['No','Tanggal daftar','Nama santri','Orang tua / wali','No HP','Kelas','Infaq / SPP','Keterangan']];
  santriAll().forEach((x,i)=>rows.push([i+1,tglNum(x.tanggal),x.nama,x.wali||'',x.hp||'',x.kelas,x.iuran||'',x.keterangan||'']));
  unduh(csvIsi(rows),'daftar-santri-tpa-daruttaqwa.csv','text/csv');return}
 if(t.dataset.kedit){KEDIT=t.dataset.kedit;KPO=null;render();$('kf').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.id==='kbatal'){KEDIT=null;KPO=null;render();return}
 if(t.dataset.kdel){if(!confirmBtn(t))return;t.disabled=true;
  try{const j=await api('/api/kegiatan/'+encodeURIComponent(t.dataset.kdel),{method:'DELETE'});KEG=j.kegiatan;if(KEDIT===t.dataset.kdel)KEDIT=null;say('Kegiatan dihapus');render()}
  catch(er){say(er.message);t.disabled=false;if(er.status===401)logout()}return}
 if(t.dataset.kcopy){const k=KEG.find(x=>x.id===t.dataset.kcopy);if(!k)return;
  salin(\`*\${k.judul}*\\n\${HARI[new Date(k.tanggal+'T00:00').getDay()]}, \${tglID(k.tanggal)}\${k.jam?' pukul '+k.jam:''}\\n\${k.tempat||'Musholla Daruttaqwa'}\${k.pemateri?'\\nPemateri: '+k.pemateri:''}\${k.catatan?'\\n'+k.catatan:''}\${k.poster?'\\n\\nPoster undangan: '+location.origin+posterUrl(k):''}\\n\\nMusholla Daruttaqwa Basirih Hilir\`);return}
 if(t.id==='ycopy'){const s=S();salin(\`*\${s.nama}*\\n\${s.alamat}\\nEmail: \${s.email}\${s.telepon?'\\nTelepon: '+s.telepon:''}\${s.tentang?'\\n\\n'+s.tentang:''}\`);return}
 if(t.dataset.tema){terapkanTema(t.dataset.tema);render();return}
 if(t.id==='pasx'){try{localStorage.setItem('mdt-pasang','1')}catch(e){}render();return}
 if(t.dataset.pasang){pasangApp();return}
 if(t.id==='akun'){aksiAkun();return}
 if(t.id==='lprint'){window.print();return}
 if(t.id==='lcopy'){salin(lapTeks());return}
 if(t.id==='lcsv'){const rows=[['No','Tanggal','Kas','Jenis','Kategori','Uraian','Masuk','Keluar','Catatan']];
  lapData().forEach((x,i)=>rows.push([i+1,x.tanggal,KAS[unitOf(x)]||'',x.jenis==='masuk'?'Dana masuk':'Dana keluar',x.kategori,x.uraian,x.jenis==='masuk'?x.jumlah:'',x.jenis==='keluar'?x.jumlah:'',x.catatan||'']));
  unduh(csvIsi(rows),'laporan-musholla-daruttaqwa.csv','text/csv');return}
 if(t.id==='cadang'){t.disabled=true;
  try{const j=await api('/api/cadangan');unduh(JSON.stringify(j,null,2),'cadangan-musholla-daruttaqwa-'+today()+'.json','application/json');say('Cadangan diunduh')}
  catch(er){say(er.message);if(er.status===401)logout()}t.disabled=false;return}
 if(t.dataset.dbuka){t.disabled=true;
  try{const r=await fetch('/api/dok/'+encodeURIComponent(t.dataset.dbuka),{headers:{'x-admin':PW}});if(!r.ok)throw new Error('File tidak bisa dibuka');const bl=await r.blob();
   if(t.dataset.mime==='application/pdf'){const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=(t.dataset.nama||'dokumen').replace(/[\\\\/:*?"<>|]/g,'')+'.pdf';document.body.appendChild(a);a.click();a.remove()}
   else{$('lbimg').src=URL.createObjectURL(bl);$('lb').classList.add('on');$('lbx').focus()}}
  catch(er){say(er.message)}t.disabled=false;return}
 if(t.dataset.ddel){if(!confirmBtn(t))return;t.disabled=true;
  try{const j=await api('/api/dokumen/'+encodeURIComponent(t.dataset.ddel),{method:'DELETE'});DOK=j.dokumen;say('Dokumen dihapus');render()}
  catch(er){say(er.message);t.disabled=false;if(er.status===401)logout()}return}
});

/* ---------- masuk pengurus ---------- */
$('lgx').onclick=()=>$('lg').classList.remove('on');
$('lgf').addEventListener('submit',async e=>{e.preventDefault();const old=PW;PW=$('pw').value;
 try{await api('/api/cek',{method:'POST'});try{sessionStorage.setItem('mdt-admin',PW)}catch(_){}
  $('lg').classList.remove('on');say('Berhasil masuk');render();loadAnggota();loadDok();loadSantri();loadKerukunan()}
 catch(er){PW=old;$('pwerr').textContent=er.status===401?'Kata sandi salah':er.message}});
const tutup=()=>{$('lb').classList.remove('on');$('lbimg').removeAttribute('src')};
$('lb').addEventListener('click',e=>{if(e.target.id!=='lbimg')tutup()});
addEventListener('keydown',e=>{if(e.key==='Escape'){tutup();$('lg').classList.remove('on');$('ph').classList.remove('on');tutupPop();tutupSide()}});
addEventListener('hashchange',()=>{const r=route();
 if(inProf(r))OPEN.profil=true;if(inKeu(r)||r.id==='keuangan')OPEN.keu=true;
 tutupSide();tutupPop();render();scrollTo(0,0);
 if((r.id==='anggota'||r.id==='fardu-kifayah')&&isAdm()&&!ANG)loadAnggota();
 if(r.id==='tpa'&&isAdm()&&!SAN)loadSantri();
 if(r.id==='kerukunan'&&isAdm()&&!KRK)loadKerukunan();
 if(r.id==='dokumen'&&isAdm()&&!DOK)loadDok()});

/* ---------- pasang sebagai aplikasi & mulai ---------- */
if(mandiri())document.documentElement.classList.add('standalone');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ajak=e;renderTop()});
addEventListener('appinstalled',()=>{ajak=null;document.documentElement.classList.add('standalone');say('Aplikasi terpasang di layar depan');renderTop()});
$('phx').onclick=()=>$('ph').classList.remove('on');
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
{const t0=temaNow();if(t0==='light'||t0==='dark')document.documentElement.dataset.theme=t0}
{const r0=route();if(inProf(r0))OPEN.profil=true;if(inKeu(r0)||r0.id==='keuangan')OPEN.keu=true}
setInterval(()=>{const j=$('jam');if(j)j.innerHTML=jamText();renderTop()},30000);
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
  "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",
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
  "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAYAAAA9zQYyAAAUf0lEQVR42u2deYxdV33HP79z7n3bzJvx2LE99thZ7dhJDAkQC0Oh",
  "oYEComkphUJLEGpV+AMVKahq1VYUitqK0kUIVUBbBBQolKiohRBcFAKhLAlZmpCEhiRO4qSOt3j3LG+99/z6x31jjz2LZ+yx5y2/",
  "r/QUzcud8b3nfd7v/M5vOUfKb3qZYjJ1iZwNgcmANpkMaJPJgDaZDGiTAW0yGdAmkwFtMhnQJpMBbTKgTSYD2mQyoE0mA9pkMqBN",
  "BrRp0SQ2BAZ0VwysZDA3AlgHhQHd0fICE02op7CuX4nEoDagO9gyjzbgmhXK51+XsG1YmUgyyE0GdMfBPNaAt1wRuPUNCQWv/PtT",
  "joKHYCbagO40mMeb8Kq1yoe3pijwjZ2eZmrW+UIqsiFgUSIZqUI5hg9cm5IqhAR2jgrOmf9sFrrTgBaoJnDtSmXjkFJJwNnIGtAd",
  "baEDbB5SvIAqxA42DipBLRZtQHeo8i6DVwSaKbx2XSBuhewMagO649yOF6pZNMMJVBK4bpXyzk2B47XsPd9KtsiUxIvJFoVtpwDk",
  "PDx80DHeTDMrIVBpwgeuS2kE+LcnHV4g3xrxRgKRg5wtGhdVPr9x7UdsGM5dOQf7JmBVCV4xrIw1MyucKvzSOmXDIDQUJpqCA65a",
  "rpRzcKgmRGaqF2+mtM0aFzd0l/PwyRsStq5SDtVOuhj9OUgCHKzCUB4ePyr86T0RR+pYatx86PaTkrkQ1QQ+8MOIb+x0DOSg2HIx",
  "jtcz/3qkH3641/EHP4o4UM2iIQazWei2zhg2AzRSePlq5feuCVx3UQDgp4ccn3vMcd8LQt5nMFtK3Cx0ey8QNXMhBnJw9y7h7n0Z",
  "vHkP9+wT7tklDOayawxmi3J0jPsRFFwOStFJl6IUZe8FNTfDLHSHWuupVvj0n00GtMlkQJsMaJPJgDaZDGiTyYA2mbA4NBeqjvTE",
  "DjOnBZz1tGsg6wYwGdDttz2SQAhoGiAo6gB1iHdAml3mHaiizRQNWZ5cnLT6tSzbYkC3CciappAqrhATDZSIBkrk+guEfIncRQdJ",
  "k70A5NatoFxYSX+9QmO8RjJaIR2tEGpN8IJ4b2Ab0EvnWmiaQlD8QIn8muXkVi/DFXPgBK+KDxGxP0hJMgsde/DL+si5PF6yYo5Q",
  "bdB44Rj1fUdIRyuZ1fbeXBGrtruAPnLLtfADJYqXDxNfNIDEHk1CK7etCJDgWOPrrHE1APaFAvvSPBGhZYQlAzhyaDOleWiU6s79",
  "pKOVzD1xzsA2oM+zVU5SJPIUN6whP7ICiTyapBl4ItM8kgZCU7NgUiyBHDrdo2j97uTfqu85TPXpfSf+LYPaXI7zA3MzIRoq03fN",
  "xfhyIVvcNZMM5NNgngxq5FDykrR+lpnd49bvTv6twqWriFcMMPHYLpKjY0gcGdRYHHpRF39ab5Jfv5Ly1g34Ug5tJNNDcNMDdFkp",
  "KUKYDeaZwG4k+FKO8tYN5NevROtNaxE3C7140iRQuno9hUtWoWlAZ3AvJrlH0KAnGr/PYcEZQIS+q9fj+/JUntzTCgGazEKfi2VO",
  "A31Xr6dw+XC26JvZKqsIIRGVuqjLu6gaO1/XRUjQaBIoXD5M39XrW5Dbx2JAn62VrCeUNo1klrk287QvQgiC1EXdRcXyvndvueHW",
  "h97/D3+2de3GnzSdIkI45y9VrUnhklWUNo2g9WQ2N8dkLsfcC8D8JasoXLKKUE+y7tcZYG6IurLPj/7Wll/85gdvePuD+TiuAZV3",
  "XnfD/T/e8/gNrQjeOXfehnpC4ZJVpBN16s8ftIWiAb2w0Fw0VKbvqnWzTvOTMF8xuPqJL7zlli9tWLH20OR4/ui5/91w+5P3XxOJ",
  "S1XVL6r7c9U60vEaybFxC+kZ0PNQCLh8TP+1l2aszBRfFkJN1G1bfcVPbnvXh77YGkd/1zOPjHz8ntte++iB565vEKJcWGTXQBVV",
  "of/aSxm998mTIUPTSaBtOKZb59KWEVwhNyMwIoQG6t626eXf+NRN77sDiIH0lm995pf/84l735xI8HEQ8iJBF3uN0spSukKO0qYR",
  "Jh551lyPaUAb0af6zWuXk1szNCvMdVH3iuGN93zqpvdtB/L1tBm99da/vvmB/Tu35VXIkYGsep4W3K37zK0ZIjl4nMa+Iwb1VKCd",
  "AZ0lPDSzfIUrR9BUZ4X5pSsvfeDrN3/wS0Bx/+iRwk1f+cv3764cvbioLg2oP28gT4tTK4UrR0iPjqNJ9uWzj9JcjhYfAklKfuPq",
  "GV0NAU1Qt7owsPf2mz/0FSAHNN9668fev7ty9OKCujQs1uJvIb5+IUfhstXUn3gezEqby3EC15DiBkpEIyuyQqNTB0VVUIcLf3Hj",
  "O7/svW8AyTtu/djNz4wduHJJYJ4ajRlZQbL3MGGiCs7T68XUZqEl29IoXr8SvIfTrbOgNVH3hotfdOebr9r2NBD9zQ+/tu1Hu5+4",
  "IY+EJYF5apVeFBGvX0nj5/8HxjORF+156ywDJfzqIZjBOqcgF8V9hz5x03vuAHL7R4+UPvvgnW93CKpL7La2XCW/eoho90F0onqy",
  "nQtLfffs8VVueChrJznNBxVBE1H5jateccfy4sAYkPz+7f/0a2Oh0e+zkyiWfoJThdhnz2C1HkQ9XcClAfpyLescTrXOQkjArcz1",
  "H/jwjb/9AOC/+8wjI/fve+qVORVtm9PaRCAJ2TPsOZC5TD0cuupdH7o1XcvqASjkp/vOQBDl1zdvuzP2vgboJ+7++usTUZdDwgUJ",
  "zy0g4kEhj1s+gO491NMRj96NcohmndYrh2b68DUobtAXRm955U0PA/Kdpx66+NGDu14Shzayzqe5HrJyCF44nD2bJVZ6TGmK9pVg",
  "sL/le54a2WiIynVrLnvwor5lo4B86t7tNzYIUV7azDpPzjZpgMF+pK+ITFSyiE1vuhzam+6GBlhWRqMIms1TgFZFYlz67pfeeB8g",
  "ByaOlR8/tPuaOAhte9KxKsQxsqyMjI+D9GYlXm+6HKLgHLqsf6bIRmiKunWlZbvfdOXW3UD49L3/9eKxtF7O0abuxlSol/Uje13P",
  "uh29uSgMCvkY7e/LFlSnfasDcP26Kx8GGkB0185Hr5/siELbFOjJ/UL6+5B8PG2R20OJld6MboS+IuTi6bFbRbzCay7b8jTAzqP7",
  "B/eOHr7Ut7O7MfWLmouRviLu6HHwvRftcL0Z4FC03I+ellWbbHRdUSgfePOmbbsB9/XH7r28os1C63xMafe6QXUOLfdnzlFvJla0",
  "94pFI0HLpRmtVxAYGVi+Kx/HdWDi/j1PbgxZZWZoW3fj9K6WcgkXCUjvZQ5l89uv014DWsVRe9FVhEIh86FPk3euXs6Xjm5Ysebp",
  "HQf3bD7WqFzktBMsNOAcrlaj8LPHEQ30GtE9FuVoLZyKeUIuNyPMAEkI+cO1seEDe8eG4yCTfpl0Sk9kyOWgkEcqlZ4rVuqtxIqA",
  "pErIx6hzyCxACxCpaGtJJZ1m5tQ5yMf4icmN1y1s18VMK6FUyixXms4a2tLs0s4bHs1i7KFUQo4ctcRK11toAXqhxNC77FnFEitd",
  "vB5UxDmSYqm747OqJMUS0oMbpvdcx4qIIj1goMWBF0XFEit0cwhaRbJFU5dbaHUOFem5bqyu6VgRN499KVTRKCYtFFtlRl3ocIkg",
  "qqSFIlEhRpIz13QoWQG4+dBttNirVhKSVLM9NnSuEsts08NuP5BH08D4eDJ3kZKAqhJ5oVj0XWHNuyLK4Zywf3+d46NNvJfZOVVF",
  "CjlWvswjuS4u3JHsGIFnd1XRWmNWoEUgTZXBgZgNV/QRusBKd0ViRVBEMrCdkzk5FbT794Nr7X/nUNTPHrsTObm5qqBd0VvbFR0r",
  "7kSx8jzQb6Yc//6jvRHRifwZA9F6ck91Qhd8wbvC5Thpnd0ZLTQAeddDu1CeYdxUcU5mO5nOFoVLFXus1uvUJuoQudZprqb5HHVB",
  "Esjl8jiKXRHh6/iOFRFHvVnj72+5hY0Xb6Zer2WRDtM8wtVKPl/gqV1P8PntnyEfF1ANdiTFku+1GFJevmULL97yC1Afa5VMmpjP",
  "BjX5MssHIj57e4p0QWFex3esOFG8g4lqhbQ6xkRlHGdAz5PnQF/Ixs478E47vnWr433oyaCUcw7fehnQ8x+7yfESOrDwuxujHN2y",
  "Om+XcRRLrCz9Qt214QehqqStjhjXIkU1e985dyJ23i6WenIcLWzXJi5HOylJUwq5HKVCsfVGki23vAfn0XqdiXoVJ65tIjLmcrSj",
  "y6FLvc9L1rNVHlzGnv37uOOuO/nZszt5YvfzhBBYv3IVWy67nNdd+xK2bLiSRrVCI0nwS+nza5e5HGahFy9ikItjvPd89Mtf4NPf",
  "uo09B19olbb6lhsSIAQGywO87dU38NHfeS+rli1jfGICv8S7hXaNhe70jhUnihdd0oVhUCWOY45NTPC7H/8Y239yN8VSH0MDgyf8",
  "6alHyCVpyue2f5O7H/sZX/zDD7J10yYmlhBqkay7xYvS6bU9rrfaVcI8/ZL5X6uqOMkw+M2PfoTt9/yYFUPLiaOIJE1J0pQ0hBOv",
  "JE0BWD60nB179vCrf/4nPL1nD8VikXBiW4Xzc69Yx0pnRDm8O8NUqQFcLjvHT1MIDWZuLGxB4fLZ5KtNCAlzNSEGDfT3DfBH//xJ",
  "fvDTh1ixfAWNJDnjfTeThGX9/Rw8fpz3fuLv+PZf/S3OOVQD4mJwEZBCaDLrPjfzfq75xKNb46idzwPd8JpTvgj1A+joz6F+IPt5",
  "xp04PEiMTjyHjj4OyXjrWp3Vby4Wijz61A7+cfttlMtlmi0LPB81k4ShcpkfPPwgt37/uxT7+gmSh+ZxdOxxqO7PvlwyywGE83qu",
  "hfvQnfzqiijHnPFTidB92wlH7susnYtxy1+ODL8RNJkCcwRplbD7P9DxHa1DLftww29Ehq6HUJv21Qmq+DjHv971HSYqVYYGB0+4",
  "FAtZTPpcnn/57h286/VvQg7eRXr4bkhrIBEyeA1uzU3g85kVnryHeT3XwiybJVbaZIqZOVuo4AvZh37gexCVwRdAA+HA97LfW/Mr",
  "kFSzaVoDYddX0bEd2bUOSGuE57+Gczlk8MWQVk+Z0r0IodngpzufRqLolMXfQhaU+Thix/6D7H7yW6yt/YCG5hFfyJp6D99HANz6",
  "d7SADuCLZ36utDbvmMXk+HVDYsVl+1119stNm44VJIbKXsLh+7IPnda5KghE5ez9yt7MV/V59Pgj6PhTEA9k0GjI/oZ49MD3Mws9",
  "BWZtRTYOHTvGM/v2ko/js+z4UJw4mvUxxvb8Ny7uR3GtewXiQfT4Y1DdCy6e/3NJvKCFousCDgTtnsTKtMcQjzZHs0Wdy035cFu7",
  "4oYm2hxFiquznxtHWxZNT/tiRGg6kVm8qO/Uab9lYZtJck5TdarQlxNWlQukaZjyt1r3qinaHEOKa1r9gvN5rrXZona+/rMlVjog",
  "sXKmFf/U/y9+jlSam3P6Xoz0tSokc3XanHKvC3iu3kusdL6FXpxnUM66OW8Rv5xLJd+mRV6WWDHR44kV7fjNF71TRNRyZWc5L02O",
  "oXd6VpEa86G7vHzUxtHKR3u+02LJYZ4xlm+JlfbLFJoW1PmjFrazTgtsDM3lsCZZG0ez0LYotHHs9o4VOWPHykwf1VzvTf1/F3oy",
  "nu+9LvTa+XesdHrwM6Lbo6yhPkO2T1rvT3lPk+y9EJ8sDEJa70cXZnFLE0IKp5xoPMO9LuS5sI6VjvP9Infq5z/ZbSKFYdzl75kl",
  "IRqQwnBWbKQBWXYdrnRxVtOhMxT+u1xrg3RZ9HMyI+84NF7j2eg1rL7yKpJqtsXB9HvN6pzn91zNM9+rnPxP1OpY6fQtorvXh9YA",
  "UQkpb56DpubJfrzcCiS/+mTV2jRL3zhvls+JUG8mjLk1uMHN4MdPdIpPv1cW8FyWWOmu1bkGCNWZL1A9tSpNk6zz4/RrdYrVP6/P",
  "IXiaWcNBqJ9qfafd6wKeq9eiHG2blNDJOoO5URKZPOk4oCFFNZ2+sJltHtV0ZiDmUWynqmgQVFN8q+LPn2Viwk3+rmrrFabfxnzv",
  "dbZrZ3R3sjGDkDXJzuP+lZPnstgZKwucAx3QDJDO4diJCPU04OJ+XHGIiOg0//P87V0XxzG+4TjWEMbrQHp2Xok4QWugUT9SGCJK",
  "4wuym1LQgCuWcXE/9TRAqnNueC4i5Fx7W/K2dTkESAKs73cMF4VUZx/kJC3QeG47u8cfIUkayAXwBpVsK9pKvc57Nlep1BXv0rNa",
  "VIkojcRR3H87ex54iEajcUE2c1SUKMrROLSbbcMFIu9QlVlnkbGm8sxoaGug5ZY/3qztCHMjwLo+xxvXRfOo1RBq9QnSNLmgmx9O",
  "bjIz2Nd/jv9udmDoaKWStXNd4GfwPqKQ75tzelHNIiH3Hkh56FBKvk3P6Yxi154LvURhpCQ4gUrzTNOc4uJ+4twFrq6RjIFjjXRR",
  "elV81E8cX/hnUFWqSTjjjJQn+0we8xC7NgW62mxPoGsJ1NNTtyrgDLsjXfAYqp5sX1qcv7d0z3CmWXAy2NMMUG1C0q5Af/XB9jPR",
  "3sFoFQovE161NrPQ3go2lngDd4g97BsVvvSAoy9uz9Pz2tJCewf1ZmtG16zNv9P3XOt0Bc1escsstKNNgW7HOLSTLDewe0wpRjCQ",
  "tyL+dgB6IA87juiJzR0JVpw0L6UBSjn49tPK6lJg64jQSK1MdCndjXwEOw4rn/6fQDHKjjhsR0nfq6/Wdu5IrjTsHM12CaWmCsXo",
  "7DOiPV8+KmTTnLnP7WWt1eqhz23fN5PJdk4yGdAmkwFtMhnQJpMBbTIZ0CYD2mQyoE0mA9pkMqBNJgPaZECbTAa0yWRAm0wGtMlk",
  "QJsMaJPJgDaZDGiTyYA2mQxokwFtMhnQJpMBbTIZ0CaTAW0yoE0mA9pkMqBNJgPaZECbTAa0yWRAm0wGtMlkQJsMaJPJgDaZDGiT",
  "yYA2mQxokwFtMhnQJpMBbTIZ0CaTAW0yoE0mA9pkWnL9PyAY5JXarW+DAAAAAElFTkSuQmCC"
].join("")
};

const MANIFEST = {
  name: "Musholla Daruttaqwa",
  short_name: "Daruttaqwa",
  description: "Sistem informasi Musholla Daruttaqwa Basirih Hilir",
  lang: "id",
  id: "/",
  start_url: "/",
  scope: "/",
  orientation: "portrait",
  categories: ["education", "lifestyle"],
  display: "standalone",
  background_color: "#0d4a33",
  theme_color: "#0d4a33",
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }
  ]
};

const SW = `
const C = "mdt-v2";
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

async function simpanPoster(env, id, b) {
  if (b.hapusPoster) {
    await env.DATA.delete("poster:" + id);
    return { poster: "", pv: 0, posterNama: "" };
  }
  if (!b.poster) return null;
  const mime = b.posterMime === "application/pdf" ? "application/pdf" : "image/jpeg";
  const bytes = Uint8Array.from(atob(String(b.poster)), (c) => c.charCodeAt(0));
  if (bytes.length > 5000000) throw new Error("Ukuran poster terlalu besar (maksimal 5 MB)");
  await env.DATA.put("poster:" + id, bytes, { metadata: { type: mime } });
  return { poster: mime, pv: Date.now(), posterNama: teks(b.posterNama, 100) };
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
        const ang = await ambil(env, "anggota", []);
        return json({
          struktur: await ambil(env, "struktur", {}),
          laporan: await ambil(env, "laporan", []),
          kegiatan: await ambil(env, "kegiatan", []),
          setelan: await ambil(env, "setelan", {}),
          jumlahKK: ang.length,
          jumlahSantri: (await ambil(env, "santri", [])).length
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

      if (path.startsWith("/api/poster/") && method === "GET") {
        const id = decodeURIComponent(path.slice(12));
        const r = await env.DATA.getWithMetadata("poster:" + id, "arrayBuffer");
        if (!r.value) return new Response("Poster tidak ditemukan", { status: 404 });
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

      // ---- kegiatan & jadwal ----
      if (path === "/api/kegiatan" && method === "POST") {
        const b = await request.json();
        const judul = teks(b.judul, 140);
        if (!judul) return json({ error: "Nama kegiatan wajib diisi" }, 400);
        const kegiatan = await ambil(env, "kegiatan", []);
        const idBaru = crypto.randomUUID();
        const pos = await simpanPoster(env, idBaru, b);
        kegiatan.push({
          id: idBaru,
          ...(pos || {}),
          judul,
          tanggal: tglValid(b.tanggal),
          jam: /^\d{2}:\d{2}$/.test(b.jam || "") ? b.jam : "",
          kategori: teks(b.kategori, 40) || "Lainnya",
          pemateri: teks(b.pemateri, 120),
          tempat: teks(b.tempat, 120),
          catatan: teks(b.catatan, 400),
          dibuat: new Date().toISOString()
        });
        await env.DATA.put("kegiatan", JSON.stringify(kegiatan));
        return json({ ok: true, kegiatan });
      }

      if (path.startsWith("/api/kegiatan/") && method === "PUT") {
        const id = decodeURIComponent(path.slice(14));
        const b = await request.json();
        const kegiatan = await ambil(env, "kegiatan", []);
        const x = kegiatan.find((k) => k.id === id);
        if (!x) return json({ error: "Kegiatan tidak ditemukan" }, 404);
        const judul = teks(b.judul, 140);
        if (!judul) return json({ error: "Nama kegiatan wajib diisi" }, 400);
        x.judul = judul;
        x.tanggal = tglValid(b.tanggal);
        x.jam = /^\d{2}:\d{2}$/.test(b.jam || "") ? b.jam : "";
        x.kategori = teks(b.kategori, 40) || "Lainnya";
        x.pemateri = teks(b.pemateri, 120);
        x.tempat = teks(b.tempat, 120);
        x.catatan = teks(b.catatan, 400);
        const pos = await simpanPoster(env, id, b);
        if (pos) Object.assign(x, pos);
        await env.DATA.put("kegiatan", JSON.stringify(kegiatan));
        return json({ ok: true, kegiatan });
      }

      if (path.startsWith("/api/kegiatan/") && method === "DELETE") {
        const id = decodeURIComponent(path.slice(14));
        const kegiatan = await ambil(env, "kegiatan", []);
        if (!kegiatan.some((k) => k.id === id)) return json({ error: "Kegiatan tidak ditemukan" }, 404);
        const sisa = kegiatan.filter((k) => k.id !== id);
        await env.DATA.delete("poster:" + id);
        await env.DATA.put("kegiatan", JSON.stringify(sisa));
        return json({ ok: true, kegiatan: sisa });
      }

      // ---- profil yayasan & angka dasbor ----
      if (path === "/api/setelan" && method === "PUT") {
        const b = await request.json();
        const s = await ambil(env, "setelan", {});
        const batas = [["nama", 120], ["alamat", 200], ["email", 120], ["telepon", 40], ["tentang", 1200]];
        for (const [k, m] of batas) if (k in b) s[k] = teks(b[k], m);
        if ("santri" in b) s.santri = Math.min(100000, Math.max(0, Math.round(Number(b.santri) || 0)));
        if ("progres" in b) s.progres = Math.min(100, Math.max(0, Math.round(Number(b.progres) || 0)));
        await env.DATA.put("setelan", JSON.stringify(s));
        return json({ ok: true, setelan: s });
      }

      // ---- surat & dokumen (khusus pengurus) ----
      if (path === "/api/dokumen" && method === "GET") {
        return json({ dokumen: await ambil(env, "dokumen", []) });
      }

      if (path === "/api/dokumen" && method === "POST") {
        const b = await request.json();
        const judul = teks(b.judul, 140);
        if (!judul) return json({ error: "Judul dokumen wajib diisi" }, 400);
        const id = crypto.randomUUID();
        let mime = "";
        if (b.file) {
          mime = b.mime === "application/pdf" ? "application/pdf" : "image/jpeg";
          const bytes = Uint8Array.from(atob(String(b.file)), (c) => c.charCodeAt(0));
          if (bytes.length > 5000000) return json({ error: "Ukuran file terlalu besar (maksimal 5 MB)" }, 400);
          await env.DATA.put("dok:" + id, bytes, { metadata: { type: mime } });
        }
        const dokumen = await ambil(env, "dokumen", []);
        dokumen.push({
          id,
          judul,
          jenis: teks(b.jenis, 40) || "Lainnya",
          nomor: teks(b.nomor, 60),
          tanggal: tglValid(b.tanggal),
          keterangan: teks(b.keterangan, 300),
          mime,
          nama: teks(b.nama, 100),
          dibuat: new Date().toISOString()
        });
        await env.DATA.put("dokumen", JSON.stringify(dokumen));
        return json({ ok: true, dokumen });
      }

      if (path.startsWith("/api/dokumen/") && method === "DELETE") {
        const id = decodeURIComponent(path.slice(13));
        const dokumen = await ambil(env, "dokumen", []);
        if (!dokumen.some((d) => d.id === id)) return json({ error: "Dokumen tidak ditemukan" }, 404);
        await env.DATA.delete("dok:" + id);
        const sisa = dokumen.filter((d) => d.id !== id);
        await env.DATA.put("dokumen", JSON.stringify(sisa));
        return json({ ok: true, dokumen: sisa });
      }

      if (path.startsWith("/api/dok/") && method === "GET") {
        const id = decodeURIComponent(path.slice(9));
        const r = await env.DATA.getWithMetadata("dok:" + id, "arrayBuffer");
        if (!r.value) return new Response("File tidak ditemukan", { status: 404 });
        return new Response(r.value, {
          headers: { "content-type": (r.metadata && r.metadata.type) || "application/octet-stream", "cache-control": "private, no-store" }
        });
      }

      // ---- daftar santri TPA (khusus pengurus) ----
      if (path === "/api/santri" && method === "GET") {
        return json({ santri: await ambil(env, "santri", []) });
      }

      if (path === "/api/santri" && method === "POST") {
        const b = await request.json();
        const nama = teks(b.nama, 100);
        if (!nama) return json({ error: "Nama santri wajib diisi" }, 400);
        const santri = await ambil(env, "santri", []);
        santri.push({
          id: crypto.randomUUID(),
          tanggal: tglValid(b.tanggal),
          nama,
          wali: teks(b.wali, 100),
          kelas: teks(b.kelas, 40) || "Iqro 1",
          hp: teks(b.hp, 30),
          iuran: Math.max(0, Math.round(Number(b.iuran) || 0)),
          keterangan: teks(b.keterangan, 200),
          dibuat: new Date().toISOString()
        });
        await env.DATA.put("santri", JSON.stringify(santri));
        return json({ ok: true, santri });
      }

      if (path.startsWith("/api/santri/") && method === "PUT") {
        const id = decodeURIComponent(path.slice(12));
        const b = await request.json();
        const santri = await ambil(env, "santri", []);
        const x = santri.find((a) => a.id === id);
        if (!x) return json({ error: "Santri tidak ditemukan" }, 404);
        const nama = teks(b.nama, 100);
        if (!nama) return json({ error: "Nama santri wajib diisi" }, 400);
        x.nama = nama;
        x.tanggal = tglValid(b.tanggal);
        x.wali = teks(b.wali, 100);
        x.kelas = teks(b.kelas, 40) || "Iqro 1";
        x.hp = teks(b.hp, 30);
        x.iuran = Math.max(0, Math.round(Number(b.iuran) || 0));
        x.keterangan = teks(b.keterangan, 200);
        await env.DATA.put("santri", JSON.stringify(santri));
        return json({ ok: true, santri });
      }

      if (path.startsWith("/api/santri/") && method === "DELETE") {
        const id = decodeURIComponent(path.slice(12));
        const santri = await ambil(env, "santri", []);
        if (!santri.some((a) => a.id === id)) return json({ error: "Santri tidak ditemukan" }, 404);
        const sisa = santri.filter((a) => a.id !== id);
        await env.DATA.put("santri", JSON.stringify(sisa));
        return json({ ok: true, santri: sisa });
      }

      // ---- cadangan seluruh data (tanpa foto) ----
      if (path === "/api/cadangan" && method === "GET") {
        return json({
          dibuat: new Date().toISOString(),
          struktur: await ambil(env, "struktur", {}),
          laporan: await ambil(env, "laporan", []),
          kegiatan: await ambil(env, "kegiatan", []),
          setelan: await ambil(env, "setelan", {}),
          anggota: await ambil(env, "anggota", []),
          kerukunan: await ambil(env, "kerukunan", []),
          santri: await ambil(env, "santri", []),
          dokumen: await ambil(env, "dokumen", [])
        });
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

      // ---- anggota kerukunan (khusus pengurus) ----
      if (path === "/api/kerukunan" && method === "GET") {
        return json({ kerukunan: await ambil(env, "kerukunan", []) });
      }
      if (path === "/api/kerukunan/massal" && method === "POST") {
        const b = await request.json();
        const daftar = Array.isArray(b.daftar) ? b.daftar.slice(0, 500) : [];
        if (!daftar.length) return json({ error: "Daftar kosong" }, 400);
        const k = await ambil(env, "kerukunan", []);
        const kunci = (n, al) => (n + "|" + (al || "")).trim().toLowerCase();
        const ada = new Set(k.map((a) => kunci(a.nama, a.alamat)));
        const tgl = tglValid(b.tanggal);
        let tambah = 0, lewat = 0;
        for (const d of daftar) {
          const nama = teks(d && d.nama, 100);
          if (!nama) continue;
          const kk = kunci(nama, teks(d.alamat, 100));
          if (b.lewati && ada.has(kk)) { lewat++; continue; }
          ada.add(kk);
          k.push({ id: crypto.randomUUID(), tanggal: tgl, nama, alamat: teks(d.alamat, 100), iuran: Math.max(0, Math.round(Number(d.iuran) || 0)), keterangan: "", wafat: false, tglWafat: "", dibuat: new Date().toISOString() });
          tambah++;
        }
        await env.DATA.put("kerukunan", JSON.stringify(k));
        return json({ ok: true, kerukunan: k, tambah, lewat });
      }
      if (path === "/api/kerukunan" && method === "POST") {
        const b = await request.json();
        const nama = teks(b.nama, 100);
        if (!nama) return json({ error: "Nama wajib diisi" }, 400);
        const k = await ambil(env, "kerukunan", []);
        k.push({ id: crypto.randomUUID(), tanggal: tglValid(b.tanggal), nama, alamat: teks(b.alamat, 100), iuran: Math.max(0, Math.round(Number(b.iuran) || 0)), keterangan: teks(b.keterangan, 200), wafat: false, tglWafat: "", dibuat: new Date().toISOString() });
        await env.DATA.put("kerukunan", JSON.stringify(k));
        return json({ ok: true, kerukunan: k });
      }
      if (path.startsWith("/api/kerukunan/") && method === "PUT") {
        const id = decodeURIComponent(path.slice(15));
        const b = await request.json();
        const k = await ambil(env, "kerukunan", []);
        const x = k.find((a) => a.id === id);
        if (!x) return json({ error: "Anggota tidak ditemukan" }, 404);
        if (b.nama !== undefined) {
          const nama = teks(b.nama, 100);
          if (!nama) return json({ error: "Nama wajib diisi" }, 400);
          x.nama = nama; x.alamat = teks(b.alamat, 100); x.tanggal = tglValid(b.tanggal);
          x.iuran = Math.max(0, Math.round(Number(b.iuran) || 0)); x.keterangan = teks(b.keterangan, 200);
        }
        if (b.wafat !== undefined) {
          x.wafat = Boolean(b.wafat);
          x.tglWafat = x.wafat ? tglValid(b.tglWafat) : "";
        }
        await env.DATA.put("kerukunan", JSON.stringify(k));
        return json({ ok: true, kerukunan: k });
      }
      if (path.startsWith("/api/kerukunan/") && method === "DELETE") {
        const id = decodeURIComponent(path.slice(15));
        const k = await ambil(env, "kerukunan", []);
        if (!k.some((a) => a.id === id)) return json({ error: "Anggota tidak ditemukan" }, 404);
        const sisa = k.filter((a) => a.id !== id);
        await env.DATA.put("kerukunan", JSON.stringify(sisa));
        return json({ ok: true, kerukunan: sisa });
      }

      // ---- daftar anggota (khusus pengurus, berisi foto KK) ----
      if (path === "/api/anggota" && method === "GET") {
        return json({ anggota: await ambil(env, "anggota", []) });
      }

      if (path === "/api/anggota/massal" && method === "POST") {
        const b = await request.json();
        const daftar = Array.isArray(b.daftar) ? b.daftar : [];
        if (!daftar.length) return json({ error: "Daftar kosong" }, 400);
        if (daftar.length > 500) return json({ error: "Maksimal 500 nama sekali simpan" }, 400);
        const anggota = await ambil(env, "anggota", []);
        const ada = new Set(anggota.map((a) => a.nama.trim().toLowerCase()));
        const tgl = tglValid(b.tanggal);
        let tambah = 0, lewat = 0;
        for (const d of daftar) {
          const nama = teks(d && d.nama, 100);
          if (!nama) continue;
          if (b.lewati && ada.has(nama.toLowerCase())) { lewat++; continue; }
          ada.add(nama.toLowerCase());
          anggota.push({
            id: crypto.randomUUID(),
            tanggal: tgl,
            nama,
            iuran: Math.max(0, Math.round(Number(d.iuran) || 0)),
            alamat: teks(d.alamat, 100),
            masa: teks(d.masa, 30),
            keterangan: "",
            kk: false,
            dibuat: new Date().toISOString()
          });
          tambah++;
        }
        await env.DATA.put("anggota", JSON.stringify(anggota));
        return json({ ok: true, anggota, tambah, lewat });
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
          alamat: teks(b.alamat, 100),
          masa: teks(b.masa, 30),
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
        x.alamat = teks(b.alamat, 100);
        x.masa = teks(b.masa, 30);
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
