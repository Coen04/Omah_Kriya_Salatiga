const $=(s,r=document)=>r.querySelector(s), rp=n=>"Rp"+Number(n).toLocaleString("id-ID");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cat="Semua",sub="Semua Banona",cart=store.get("ok_cart",{});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2400)}
function openWA(text){window.open("https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(text),"_blank")}

// Otomatis coba variasi ekstensi/huruf jika server GitHub case-sensitive
function fixImg(el,emoji,isModal){
  const s=el.getAttribute("src")||"",m=s.match(/^(.*\/)([^/]+)\.([^.]+)$/);
  const n=+(el.dataset.try||0);
  if(m&&n<5){
    el.dataset.try=n+1;
    const [,dir,base,ext]=m,altExt=ext==="jpeg"?"jpg":ext==="jpg"?"jpeg":ext;
    const tries=[dir+base+"."+altExt,dir+base+"."+ext.toUpperCase(),dir+base+"."+altExt.toUpperCase(),base+"."+ext,base+"."+altExt];
    el.src=tries[n];
    return;
  }
  el.parentElement.innerHTML=isModal?`<span class="memoji">${emoji}</span>`:emoji;
}

// Katalog
function renderChips(){$("#chips").innerHTML=KATEGORI.map(k=>`<button class="chip ${k===cat?"on":""}" data-k="${esc(k)}">${esc(k)}</button>`).join("")}
function renderSub(){const e=$("#subchips");e.hidden=cat!=="Banona";e.innerHTML=SUB_BANONA.map(k=>`<button class="chip ${k===sub?"on":""}" data-s="${esc(k)}">${esc(k)}</button>`).join("")}
function renderGrid(){
  const q=$("#q").value.trim().toLowerCase(),s=$("#sort").value;
  let l=PRODUK.filter(p=>(cat==="Semua"||p.kat===cat)&&(cat!=="Banona"||sub==="Semua Banona"||p.sub===sub)&&(p.nama+p.desc+p.pengrajin).toLowerCase().includes(q));
  if(s==="asc")l.sort((a,b)=>a.harga-b.harga);if(s==="desc")l.sort((a,b)=>b.harga-a.harga);if(s==="az")l.sort((a,b)=>a.nama.localeCompare(b.nama));
  $("#empty").hidden=l.length>0;
  $("#grid").innerHTML=l.map(p=>`<article class="prod" data-id="${p.id}" tabindex="0" role="button" aria-label="Lihat detail ${esc(p.nama)}"><div class="thumb" style="background-color:${p.warna}" aria-hidden="true">${p.img?`<img src="${p.img}" alt="${esc(p.nama)}" loading="lazy" onerror="fixImg(this,'${p.emoji}',0)">`:p.emoji}</div><div class="pb"><span class="tag">${esc(p.kat)}</span><h3>${esc(p.nama)}</h3><small>${esc(p.pengrajin)}</small><p class="small muted">${esc(p.desc)}</p><span class="price">${rp(p.harga)}</span><button class="btn" data-add="${p.id}">+ Keranjang</button><span class="more">Lihat detail →</span></div></article>`).join("");
}
$("#chips").onclick=e=>{const k=e.target.dataset.k;if(k){cat=k;sub="Semua Banona";renderChips();renderSub();renderGrid()}};
$("#subchips").onclick=e=>{const k=e.target.dataset.s;if(k){sub=k;renderSub();renderGrid()}};
$("#q").oninput=renderGrid;$("#sort").onchange=renderGrid;
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();toast("Ditambahkan ke keranjang")}
$("#grid").onclick=e=>{
  const add=e.target.closest("[data-add]");
  if(add){addToCart(add.dataset.add);return}
  const card=e.target.closest(".prod");if(card)openModal(card.dataset.id);
};
$("#grid").onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("prod")){e.preventDefault();openModal(e.target.dataset.id)}};

// Pop-up detail produk
let mId=null,mLast=null;
function openModal(id){
  const p=PRODUK.find(x=>x.id==id);if(!p)return;
  mId=p.id;mLast=document.activeElement;
  $("#mImg").style.backgroundColor=p.warna;
  $("#mImg").innerHTML=p.img?`<img src="${p.img}" alt="${esc(p.nama)}" onerror="fixImg(this,'${p.emoji}',1)">`:`<span class="memoji">${p.emoji}</span>`;
  $("#mTag").textContent=p.kat+(p.sub?" · "+p.sub:"");
  $("#mTitle").textContent=p.nama;
  $("#mMaker").textContent=p.pengrajin;
  $("#mDesc").textContent=p.detail||p.desc;
  $("#mPrice").textContent=rp(p.harga);
  $("#modal").hidden=false;document.body.classList.add("noscroll");
  $("#mClose").focus();
}
function closeModal(){$("#modal").hidden=true;document.body.classList.remove("noscroll");if(mLast&&mLast.focus)mLast.focus()}
$("#modal").onclick=e=>{if(e.target.closest("[data-close]"))closeModal()};
$("#mAdd").onclick=()=>{if(mId!=null)addToCart(mId)};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#modal").hidden)closeModal()});

// Jam buka
function renderOpen(){const el=$("#openNow");if(!el)return;
  const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Jakarta",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const h=(+p.hour%24)+ +p.minute/60,j=(p.weekday==="Sat"||p.weekday==="Sun")?JAM_BUKA.weekend:JAM_BUKA.weekday,o=h>=j.buka&&h<j.tutup;
  el.className=o?"open":"closed";el.textContent=o?"● Buka sekarang":"● Tutup sekarang";}
// Keranjang
function saveCart(){store.set("ok_cart",cart);renderCart()}
function renderCart(){
  const ids=Object.keys(cart).filter(i=>cart[i]>0);let tot=0,n=0;
  $("#cartItems").innerHTML=ids.length?ids.map(i=>{const p=PRODUK.find(x=>x.id==i);tot+=p.harga*cart[i];n+=cart[i];return `<div class="ci"><div><b>${esc(p.nama)}</b><br><small>${rp(p.harga)}</small></div><div class="qty"><button data-m="${i}">−</button>${cart[i]}<button data-p="${i}">+</button></div></div>`}).join(""):'<p class="muted">Keranjang masih kosong.</p>';
  $("#cartTotal").textContent=rp(tot);$("#cartCount").textContent=n;
}
$("#cartItems").onclick=e=>{const m=e.target.dataset.m,p=e.target.dataset.p;if(m){cart[m]--;if(cart[m]<=0)delete cart[m];saveCart()}if(p){cart[p]++;saveCart()}};
$("#btnCart").onclick=()=>$("#drawer").hidden=false;$("#closeCart").onclick=()=>$("#drawer").hidden=true;
$("#checkout").onclick=()=>{
  const ids=Object.keys(cart);if(!ids.length)return toast("Keranjang masih kosong");
  const nama=$("#cName").value.trim(),alamat=$("#cAddr").value.trim();if(!nama||!alamat)return toast("Isi nama dan alamat dulu");
  let tot=0;const baris=ids.map(i=>{const p=PRODUK.find(x=>x.id==i);tot+=p.harga*cart[i];return `- ${p.nama} x${cart[i]} = ${rp(p.harga*cart[i])}`});
  const order={waktu:new Date().toISOString(),nama,alamat,item:baris,total:tot};
  const o=store.get("ok_orders",[]);o.push(order);store.set("ok_orders",o);
  openWA(`Halo Omah Kriya Salatiga, saya mau pesan:\n${baris.join("\n")}\nTotal: ${rp(tot)}\nNama: ${nama}\nAlamat: ${alamat}`);
  cart={};saveCart();$("#drawer").hidden=true;toast("Pesanan dicatat & dibuka di WhatsApp");
};

// Workshop
$("#wsList").innerHTML=WORKSHOP.map(w=>`<div class="ws"><b>${esc(w.nama)}</b><span class="muted small">${esc(w.info)}</span><br><b>${rp(w.harga)}</b> /orang</div>`).join("");
$("#kegiatan").innerHTML=WORKSHOP.map(w=>`<option value="${w.id}">${esc(w.nama)}</option>`).join("");
const bf=$("#bookForm");bf.tgl.min=new Date().toISOString().slice(0,10);
function bookTotal(){const w=WORKSHOP.find(x=>x.id===bf.kegiatan.value);const t=w?w.harga*(+bf.n.value||0):0;$("#bookTotal").textContent=rp(t);return t}
bf.oninput=bookTotal;bookTotal();
bf.onsubmit=e=>{e.preventDefault();const w=WORKSHOP.find(x=>x.id===bf.kegiatan.value),t=bookTotal();
  const b=store.get("ok_bookings",[]);b.push({waktu:new Date().toISOString(),nama:bf.nama.value,wa:bf.wa.value,kegiatan:w.nama,tgl:bf.tgl.value,n:bf.n.value,total:t});store.set("ok_bookings",b);
  openWA(`Halo Omah Kriya Salatiga, saya ingin reservasi:\nKegiatan: ${w.nama}\nTanggal: ${bf.tgl.value}\nPeserta: ${bf.n.value} orang\nEstimasi: ${rp(t)}\nNama: ${bf.nama.value}\nWA: ${bf.wa.value}`);
  bf.reset();bookTotal();toast("Reservasi dicatat")};

// Pendaftaran perajin
$("#sellerForm").onsubmit=e=>{e.preventDefault();const f=e.target,s=store.get("ok_sellers",[]);
  s.push({waktu:new Date().toISOString(),usaha:f.usaha.value,pemilik:f.pemilik.value,wa:f.wa.value,kat:f.kat.value,produk:f.produk.value,ig:f.ig.value});store.set("ok_sellers",s);f.reset();toast("Terima kasih! Pendaftaran tercatat")};

// Ulasan / validasi
function renderFb(){const l=store.get("ok_fb",[]);if(!l.length){$("#fbSummary").textContent="Belum ada ulasan.";return}
  const Q=["Mudah menemukan produk","Pemesanan mudah dipahami","Tampilan menarik","Tertarik membeli/ikut workshop"];
  $("#fbSummary").innerHTML=`<p>Responden: <b>${l.length}</b></p>`+Q.map((q,i)=>{const a=l.reduce((s,x)=>s+ +x["q"+(i+1)],0)/l.length;return `<div>${q}: <b>${a.toFixed(2)}</b>/5<div class="bar"><i style="width:${a*20}%"></i></div></div>`}).join("");}
$("#fbForm").onsubmit=e=>{e.preventDefault();const f=e.target,l=store.get("ok_fb",[]);
  l.push({waktu:new Date().toISOString(),nama:f.nama.value,q1:f.q1.value,q2:f.q2.value,q3:f.q3.value,q4:f.q4.value,saran:f.saran.value});store.set("ok_fb",l);f.reset();renderFb();toast("Terima kasih atas ulasanmu!")};

// Admin (#admin)
function renderAdmin(){const show=location.hash==="#admin";$("#adminSec").hidden=!show;if(!show)return;
  const t=(h,rows)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${h.length}">Kosong</td></tr>`}</table>`;
  const o=store.get("ok_orders",[]),b=store.get("ok_bookings",[]),s=store.get("ok_sellers",[]),f=store.get("ok_fb",[]);
  $("#adminBody").innerHTML=`<h3>Pesanan (${o.length}) · Omzet ${rp(o.reduce((a,x)=>a+x.total,0))}</h3>`+t(["Waktu","Nama","Item","Total"],o.map(x=>[x.waktu.slice(0,16),x.nama,x.item.join("; "),rp(x.total)]))
   +`<h3>Reservasi (${b.length})</h3>`+t(["Nama","Kegiatan","Tanggal","Peserta","Total"],b.map(x=>[x.nama,x.kegiatan,x.tgl,x.n,rp(x.total)]))
   +`<h3>Pendaftar perajin (${s.length})</h3>`+t(["Usaha","Pemilik","Kategori","WA"],s.map(x=>[x.usaha,x.pemilik,x.kat,x.wa]))
   +`<h3>Ulasan (${f.length})</h3>`+t(["Nama","Q1","Q2","Q3","Q4","Saran"],f.map(x=>[x.nama||"-",x.q1,x.q2,x.q3,x.q4,x.saran]));}
$("#clearData").onclick=()=>{if(confirm("Hapus semua data uji?")){["ok_orders","ok_bookings","ok_sellers","ok_fb"].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});renderAdmin();renderFb()}};
addEventListener("hashchange",renderAdmin);

$("#stProduk").textContent=PRODUK.length;$("#stKat").textContent=KATEGORI.length-1;
renderChips();renderSub();renderGrid();renderCart();renderOpen();setInterval(renderOpen,60000);renderFb();renderAdmin();