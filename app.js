const API_URL = "https://script.google.com/macros/s/AKfycbzMbgIfc_CW59GsmtEzjbQjGSJpoRRUEC0JH9_BWDE7mzecWLpJBPJ1BolTlsH9tL8y/exec";

const CATEGORY_CONFIG = {
  "Tilawah Al-Quran": {mode:"Rakaman",video:true,docs:["Foto peserta","Video rakaman / YouTube Unlisted / Google Drive"],note:"Rakaman video diperlukan."},
  "Bercerita Kisah dari Al-Quran": {mode:"Rakaman",video:true,docs:["Foto peserta","Teks bercerita DOCX","Video rakaman / YouTube Unlisted / Google Drive"],note:"Satu fail DOCX untuk teks bercerita."},
  "Azan Subuh": {mode:"Rakaman",video:true,docs:["Foto peserta","Video rakaman / YouTube Unlisted / Google Drive"],note:"Peserta lelaki sahaja."},
  "Deklamasi Sajak": {mode:"Rakaman",video:true,docs:["Foto peserta","Teks sajak DOCX","Video rakaman / YouTube Unlisted / Google Drive"],note:"Pilih satu nilai murni sebagai tema."},
  "Nasyid": {mode:"Rakaman",video:true,group:true,docs:["Foto peserta","Borang 1","Borang 2","Borang 3","Lirik DOCX","Video rakaman / YouTube Unlisted / Google Drive"],note:"Kumpulan 8–10 murid."},
  "Hafazan Al-Quran": {mode:"Live Online",video:false,docs:["Foto peserta","E-mel DELIMa murid"],note:"Live online. Guna e-mel DELIMa murid."},
  "Seni Khat": {mode:"Live Online",video:false,docs:["Foto peserta","E-mel DELIMa murid"],note:"Live online. Hasil karya ikut arahan urus setia."}
};

const iconMap = {home:"⌂",users:"👥",trophy:"🏆",calendar:"📅",download:"↓",guide:"📖"};

function esc(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}
function $(id){return document.getElementById(id);}

function render(){
  const choices = Object.keys(CATEGORY_CONFIG).map(c=>`
    <label class="choice">
      <input type="radio" name="acara" value="${esc(c)}">
      <strong>${esc(c)}</strong>
      <small>${CATEGORY_CONFIG[c].mode}${CATEGORY_CONFIG[c].group?" · 8–10 murid":""}</small>
    </label>`).join("");

  $("app").innerHTML = `
  <div class="app">
    <aside>
      <div class="brand"><div class="logo">🌙</div><b>KARNIVAL MAHABBAH<br>PENDIDIKAN KHAS<br>DAERAH MARAN 2026</b><small>ADAB &amp; NILAI NADI REFORMASI PENDIDIKAN</small></div>
      <nav>
        <button class="active">${iconMap.home} <span>Papan Pemuka</span></button>
        <button>${iconMap.users} <span>Pendaftaran Peserta</span></button>
        <button>${iconMap.trophy} <span>Maklumat Pertandingan</span></button>
        <button>${iconMap.calendar} <span>Jadual Pertandingan</span></button>
        <button>${iconMap.download} <span>Muat Turun Bahan / Borang</span></button>
        <button>${iconMap.guide} <span>Panduan Pengguna</span></button>
      </nav>
    </aside>
    <main>
      <div class="top">
        <section class="hero"><h1>Assalamualaikum, Cikgu Suriyati 👋</h1><p>Portal Pendaftaran · Karnival Mahabbah Pendidikan Khas Daerah Maran 2026</p></section>
        <section class="profile"><div class="avatar">👩🏻‍🏫</div><div><b>Cikgu Suriyati</b><small>Guru PPKI SMK Jengka Pusat</small></div><button class="logout" id="logoutBtn">Log Keluar</button></section>
      </div>

      <form id="registrationForm" class="form-shell">
        <input type="hidden" name="namaGuru" value="Cikgu Suriyati">
        <input type="hidden" name="emailGuru" id="emailGuru">
        <input type="hidden" name="videoMethod" id="videoMethod">
        <section class="intro"><h2>📝 Pendaftaran Peserta</h2><p>Lengkapkan maklumat peserta berdasarkan acara yang dipilih. Sistem hanya akan memaparkan bahan yang diperlukan untuk acara tersebut.</p></section>

        <div class="steps">
          <div class="step active"><div class="num">1</div><div><b>Maklumat Peserta</b><small>Profil &amp; kelayakan</small></div></div>
          <div class="step"><div class="num">2</div><div><b>Pertandingan</b><small>Acara &amp; kumpulan</small></div></div>
          <div class="step"><div class="num">3</div><div><b>Dokumen &amp; Video</b><small>Bahan diperlukan</small></div></div>
          <div class="step"><div class="num">4</div><div><b>Semak &amp; Hantar</b><small>Tindakan akhir</small></div></div>
        </div>

        <div class="form-grid">
          <section class="card">
            <div class="section-head"><h2>1. Maklumat Peserta</h2><span class="pill">WAJIB</span></div>
            <div class="fields">
              <div class="field full"><label>Nama penuh peserta <span class="required">*</span></label><input name="namaPeserta" required></div>
              <div class="field"><label>Nombor Kad Pengenalan</label><input name="noKP"></div>
              <div class="field"><label>Nombor Kad OKU</label><input name="noKadOKU"></div>
              <div class="field"><label>Jantina <span class="required">*</span></label><select name="jantina" id="jantina" required><option value="">Pilih</option><option>Lelaki</option><option>Perempuan</option></select></div>
              <div class="field"><label>Agama <span class="required">*</span></label><select name="agama" id="agama" required><option value="">Pilih</option><option>Islam</option><option>Bukan Islam</option></select></div>
              <div class="field"><label>Umur <span class="required">*</span></label><input name="umur" type="number" min="7" max="25" required></div>
              <div class="field"><label>Kategori OKU <span class="required">*</span></label><select name="kategoriOKU" required><option value="">Pilih</option><option>BP</option><option>BL</option><option>BD</option><option>PH</option><option>MD</option><option>SD</option><option>ME</option></select></div>
              <div class="field full"><label>Nama sekolah <span class="required">*</span></label><input name="namaSekolah" required></div>
              <div class="field"><label>E-mel DELIMa murid</label><input name="emailDelima" type="email"></div>
              <div class="field"><label>No. telefon guru pembimbing</label><input name="telefonGuru"></div>
              <div class="field full"><label>Bilangan guru pembimbing <span class="required">*</span></label><select name="teacherCount" id="teacherCount"><option value="1">1 guru</option><option value="2">2 guru</option><option value="3">3 guru</option><option value="4">4 guru</option><option value="5">5 guru</option></select></div>
            </div>
          </section>
          <aside class="card"><div class="section-head"><h2>📌 Panduan Ringkas</h2><span class="pill">DINAMIK</span></div><div class="info"><h3 id="guideTitle">Pilih acara</h3><ul id="guideList"><li>Pilih satu acara untuk melihat keperluan.</li></ul></div><div class="info" style="margin-top:8px"><h3>Hardcopy</h3><ul><li><b>Semua dokumen hardcopy hendaklah disediakan dan mendapat pengesahan Pengetua / Guru Besar.</b></li></ul></div></aside>
        </div>

        <section class="card" style="margin-top:12px">
          <div class="section-head"><h2>2. Pilih Pertandingan</h2><span class="pill">DINAMIK</span></div>
          <div class="choices" id="choiceList">${choices}</div>
          <div class="fields" style="margin-top:10px"><div class="field"><label>Bilangan ahli / peserta</label><input id="participantCount" name="participantCount" type="number" value="1" min="1" max="1" readonly><div class="hint" id="participantHint">Acara individu: 1 peserta.</div></div></div>
          <div class="conditional" id="conditionalDocs"></div>
          <div class="conditional" id="videoSection"><div class="video-box"><h3>🎥 Video / Rakaman Peserta</h3><p id="videoHelp"></p><div class="video-options">
            <div class="video-opt"><label><input type="radio" name="videoMethodChoice" value="upload"> Upload video</label><small>Pilih fail video daripada komputer.</small><input id="videoUpload" name="videoUpload" type="file" accept="video/*" style="margin-top:6px;font-size:7px;width:100%"></div>
            <div class="video-opt"><label><input type="radio" name="videoMethodChoice" value="youtube"> YouTube Unlisted</label><small>Masukkan pautan YouTube Unlisted.</small><input id="youtubeUrl" name="youtubeUrl" type="url" placeholder="https://youtu.be/..." style="margin-top:6px"></div>
            <div class="video-opt"><label><input type="radio" name="videoMethodChoice" value="drive"> Google Drive</label><small>Jika tidak dapat upload, tetapkan <b>Anyone with the link → Viewer</b>.</small><input id="driveUrl" name="driveUrl" type="url" placeholder="https://drive.google.com/..." style="margin-top:6px"></div>
          </div><div class="hint">Untuk rakaman, guna video tahun semasa dan pastikan tidak mempamerkan identiti sekolah/daerah.</div></div></div>
        </section>

        <section class="card" style="margin-top:12px">
          <div class="section-head"><h2>3. Tindakan Akhir — Semak Bahan</h2><span class="pill">SEMAK SEBELUM HANTAR</span></div>
          <div class="summary">
            <div class="sum"><b>Acara</b><span id="reviewAcara">Belum dipilih</span></div>
            <div class="sum"><b>Guru pembimbing</b><span id="reviewGuru">1 guru</span></div>
            <div class="sum"><b>Bilangan peserta</b><span id="reviewPeserta">1 peserta</span></div>
            <div class="sum"><b>Keperluan dokumen</b><span id="reviewDocs">Belum dipilih</span></div>
            <div class="sum"><b>Video</b><span id="reviewVideo">Belum dipilih</span></div>
          </div>
          <p class="note" style="margin-top:8px"><b class="warning">Peringatan:</b> Semua dokumen hardcopy hendaklah disediakan dan mendapat pengesahan Pengetua / Guru Besar.</p>
          <div class="check"><label><input type="checkbox" id="agree"> Saya mengesahkan maklumat dan bahan yang dihantar adalah lengkap dan mematuhi syarat pertandingan.</label></div>
          <div class="actions"><button type="button" class="btn secondary" id="backBtn">← Kembali</button><button type="button" class="btn teal" id="saveBtn">Simpan Draf</button><button type="button" class="btn primary" id="submitBtn">Semak &amp; Hantar →</button></div>
        </section>
      </form>
    </main>
  </div>
  <nav class="mobile-nav"><button>⌂<br>Home</button><button class="active">➕<br>Daftar</button><button>👥<br>Peserta</button><button>☰<br>Menu</button></nav>`;
}

function updateConditional(){
  const selected=document.querySelector('input[name="acara"]:checked');
  const cfg=selected?CATEGORY_CONFIG[selected.value]:null;
  const docs=$("conditionalDocs"), video=$("videoSection");
  if(!cfg){docs.classList.remove("active");video.classList.remove("active");$("guideTitle").textContent="Pilih acara";$("guideList").innerHTML="<li>Pilih satu acara untuk melihat keperluan.</li>";updateReview();return}
  $("guideTitle").textContent=selected.value;
  $("guideList").innerHTML=cfg.docs.map(d=>"<li>"+esc(d)+"</li>").join("");
  $("participantCount").value=cfg.group?8:1;
  $("participantCount").min=cfg.group?8:1;$("participantCount").max=cfg.group?10:1;$("participantCount").readOnly=!cfg.group;
  $("participantHint").textContent=cfg.group?"Nasyid: 8–10 murid dalam satu kumpulan.":"Acara individu: 1 peserta.";

  if(selected.value==="Nasyid"){
    docs.innerHTML=`<div class="video-box"><h3>📄 Bahan Nasyid</h3><p>Upload keperluan Nasyid sahaja.</p><div class="fields">
      <div class="field"><label>Borang 1 — Akuan Penggubah Lagu / Pencipta Lirik</label><input id="nasyidBorang1" type="file" accept=".doc,.docx,.pdf"></div>
      <div class="field"><label>Borang 2 — Borang Penyertaan</label><input id="nasyidBorang2" type="file" accept=".doc,.docx,.pdf"></div>
      <div class="field"><label>Borang 3 — Akuan Peralatan / Perkusi</label><input id="nasyidBorang3" type="file" accept=".doc,.docx,.pdf"></div>
      <div class="field"><label>Lirik Nasyid — DOCX</label><input id="nasyidLirik" type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"></div>
      </div></div>`;docs.classList.add("active");
  }else if(selected.value==="Bercerita Kisah dari Al-Quran"||selected.value==="Deklamasi Sajak"){
    const label=selected.value==="Bercerita Kisah dari Al-Quran"?"Teks Bercerita — DOCX":"Teks Deklamasi Sajak — DOCX";
    docs.innerHTML=`<div class="video-box"><h3>📄 Dokumen Pertandingan</h3><p>${esc(label)}. Upload satu fail DOCX sahaja.</p><input id="dokumenDocx" type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" style="width:100%"></div>`;docs.classList.add("active");
  }else{docs.classList.remove("active");docs.innerHTML=""}

  if(cfg.video){video.classList.add("active");$("videoHelp").textContent="Pilih SATU: Upload video, YouTube Unlisted, atau Google Drive. Untuk Google Drive, tetapkan Anyone with the link → Viewer."}
  else{video.classList.remove("active");document.querySelectorAll('input[name="videoMethodChoice"]').forEach(x=>x.checked=false)}
  updateReview();
}

function updateReview(){
  const selected=document.querySelector('input[name="acara"]:checked');
  const cfg=selected?CATEGORY_CONFIG[selected.value]:null;
  $("reviewAcara").textContent=selected?selected.value:"Belum dipilih";
  $("reviewGuru").textContent=$("teacherCount").value+" guru";
  $("reviewPeserta").textContent=$("participantCount").value+(cfg&&cfg.group?" murid":" peserta");
  $("reviewDocs").textContent=cfg?cfg.docs.join(" · "):"Belum dipilih";
  const m=document.querySelector('input[name="videoMethodChoice"]:checked');
  $("reviewVideo").textContent=m?(m.value==="youtube"?"YouTube Unlisted":m.value==="drive"?"Google Drive":"Upload video"):(cfg&&cfg.video?"Belum dipilih":"Tidak diperlukan");
}

function getFiles(){
  const ids=["videoUpload","dokumenDocx","nasyidBorang1","nasyidBorang2","nasyidBorang3","nasyidLirik"];
  const out={};
  ids.forEach(id=>{const e=$(id);if(e&&e.files&&e.files[0])out[id]=e.files[0].name});
  return out;
}

function successModal(r){
  const w=document.createElement("div");w.className="success-overlay";
  w.innerHTML=`<div class="success-modal"><div class="success-icon">✓</div><h2 style="margin:0;color:#4d1894;font-size:20px">Pendaftaran Berjaya</h2><p style="font-size:10px;color:#6f6780;line-height:1.6">Maklumat pendaftaran berjaya dihantar dan telah direkodkan.</p><div style="background:#f7f1ff;border-radius:12px;padding:10px;font-size:9px;margin-bottom:13px"><b>ID Peserta:</b> ${esc(r.participantId||"KM26XXXX")}<br><b>Tarikh/Masa:</b> ${esc(r.timestamp||new Date().toLocaleString("ms-MY"))}<br><b>Status:</b> ${esc(r.status||"MENUNGGU SEMAKAN")}</div><button id="closeSuccess" class="btn primary">Tutup</button></div>`;
  document.body.appendChild(w);$("closeSuccess").onclick=()=>w.remove();
}

async function submitRegistration(){
  const form=$("registrationForm"),selected=document.querySelector('input[name="acara"]:checked');
  if(!selected)return alert("Sila pilih acara pertandingan.");
  if(!form.reportValidity())return;
  if(!$("agree").checked)return alert("Sila sahkan pengakuan pematuhan syarat.");
  const cfg=CATEGORY_CONFIG[selected.value],method=document.querySelector('input[name="videoMethodChoice"]:checked');
  if(cfg.video&&!method)return alert("Sila pilih kaedah penghantaran video.");
  if(cfg.video&&method.value==="youtube"&&!$("youtubeUrl").value.trim())return alert("Masukkan pautan YouTube Unlisted.");
  if(cfg.video&&method.value==="drive"&&!$("driveUrl").value.trim())return alert("Masukkan pautan Google Drive.");

  // Current fast-deploy version: send text/link metadata to Apps Script.
  // Binary upload endpoint can be connected after the site is live; UI and folder routing are locked.
  const data=Object.fromEntries(new FormData(form).entries());
  data.acara=selected.value;
  data.videoMethod=method?method.value:"";
  data.videoURL=method&&method.value==="youtube"?$("youtubeUrl").value:(method&&method.value==="drive"?$("driveUrl").value:"");
  data.clientFileNames=JSON.stringify(getFiles());

  try{
    const res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(data)});
    const result=await res.json();
    if(result.success)successModal(result);else alert(result.error||result.message||"Pendaftaran gagal.");
  }catch(e){
    // For Vercel/CORS environments where POST is blocked, show a clear honest status.
    alert("Sambungan ke backend belum dibenarkan oleh browser. Pastikan Web App Apps Script ditetapkan kepada akses yang boleh menerima permintaan web.");
  }
}

function init(){
  render();
  document.querySelectorAll('input[name="acara"]').forEach(r=>r.addEventListener("change",updateConditional));
  $("teacherCount").addEventListener("change",updateReview);
  document.querySelectorAll('input[name="videoMethodChoice"]').forEach(r=>r.addEventListener("change",updateReview));
  $("submitBtn").addEventListener("click",submitRegistration);
  $("saveBtn").addEventListener("click",()=>alert("Draf belum dihantar. Fungsi simpan draf akan diaktifkan selepas submit production disahkan."));
  $("backBtn").addEventListener("click",()=>history.back());
  $("logoutBtn").addEventListener("click",()=>alert("Logout akan disambungkan dengan modul login."));
  updateReview();
}
init();
