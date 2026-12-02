// Harga produk kriya = data contoh. Nomor WA = kontak kelompok (0882-2424-6481)
const WA_NUMBER = "6288224246481";
const KATEGORI = ["Semua","Batik & Tekstil","Anyaman","Kuliner Khas","Dekorasi","Aksesori","Banona"];
const PRODUK = [
 {id:1,nama:"Batik Tulis Motif Salatiga",kat:"Batik & Tekstil",pengrajin:"Perajin Binaan Dekranasda",harga:185000,emoji:"🧵",warna:"#2f4a6d",img:"img/batik-tulis-salatiga.jpeg",desc:"Kain batik tulis 2 m dengan motif khas Salatiga, pewarna berkualitas."},
 {id:2,nama:"Totebag Lurik Handmade",kat:"Batik & Tekstil",pengrajin:"UMKM Jahit Salatiga",harga:75000,emoji:"👜",warna:"#7a4e2d",img:"img/totebag-lurik.webp",desc:"Totebag kain lurik, kuat dan ringan, cocok untuk harian."},
 {id:3,nama:"Tas Anyaman Pandan",kat:"Anyaman",pengrajin:"Kelompok Anyam Tingkir",harga:95000,emoji:"🧺",warna:"#a07a2c",img:"img/tas-anyaman-pandan.png",desc:"Tas anyaman pandan rapi dengan lapisan dalam kain."},
 {id:4,nama:"Tempat Tisu Anyaman Bambu",kat:"Anyaman",pengrajin:"Kelompok Anyam Tingkir",harga:55000,emoji:"🎋",warna:"#5b7a3a",img:"img/tempat-tisu-bambu.jpeg",desc:"Tempat tisu bambu untuk dekorasi meja."},
 {id:5,nama:"Wingko Babat Klapa Muda",kat:"Kuliner Khas",pengrajin:"Pabrik Wingko Babat",harga:45000,emoji:"🥮",warna:"#b5651d",img:"img/wingko-babat.jpg",desc:"Wingko babat klapa muda dalam kemasan tas dan sachet, oleh-oleh khas."},
 {id:6,nama:"Enting-Enting Gepuk",kat:"Kuliner Khas",pengrajin:"Klenteng & 2 Hoolo, Salatiga",harga:30000,emoji:"🍬",warna:"#c4872b",img:"img/enting-enting-gepuk.jpg",desc:"Enting-enting gepuk dibungkus satuan, produksi Salatiga."},
 {id:7,nama:"Kopi Arabika Lereng Semeru 250 gr",kat:"Kuliner Khas",pengrajin:"Ndamel Coffee",harga:65000,emoji:"☕",warna:"#5a3825",img:"img/kopi-lereng-semeru.jpg",desc:"Kopi arabika murni, tersedia ground coffee atau whole bean."},
 {id:8,nama:"Set Vas Keramik Natural",kat:"Dekorasi",pengrajin:"Perajin Gerabah Lokal",harga:120000,emoji:"🏺",warna:"#a8442a",img:"img/vas-keramik.jpg",desc:"Set vas keramik warna natural berbagai bentuk untuk dekorasi rumah."},
 {id:9,nama:"Gelang Macrame",kat:"Aksesori",pengrajin:"Komunitas Kriya Muda",harga:35000,emoji:"📿",warna:"#8a5a7a",img:"img/gelang-macrame.jpeg",desc:"Gelang tali macrame, warna bisa dipilih."},
 {id:10,nama:"Magnet Kulkas Ikon Salatiga",kat:"Aksesori",pengrajin:"Komunitas Kriya Muda",harga:15000,emoji:"🧲",warna:"#3a7a7a",img:"img/magnet-salatiga.jpeg",desc:"Suvenir magnet ikon kota Salatiga."},
 {id:11,nama:"Paket Hampers Oleh-oleh Salatiga",kat:"Kuliner Khas",pengrajin:"Kurasi Omah Kriya",harga:150000,emoji:"🎁",warna:"#8a2f3a",img:"img/hampers-salatiga.jpeg",desc:"Isi: wingko, enting-enting, kopi, dan magnet suvenir."},
 {id:12,nama:"Lampu Hias Rotan",kat:"Dekorasi",pengrajin:"Perajin Rotan Lokal",harga:210000,emoji:"💡",warna:"#c08a3a",img:"img/lampu-hias-rotan.jpeg",desc:"Kap lampu rotan anyam tangan, nuansa hangat."}
];
const WORKSHOP = [
 {id:"w1",nama:"Workshop Membatik",harga:85000,info:"2 jam, bahan & pendampingan perajin"},
 {id:"w2",nama:"Workshop Anyaman",harga:65000,info:"2 jam, bawa pulang hasil karya"},
 {id:"w3",nama:"Kunjungan Galeri Tirta & Tur Heritage",harga:25000,info:"Tur singkat pemandu lokal"},
 {id:"w4",nama:"Paket Kunjungan Rombongan (min. 10 orang)",harga:40000,info:"Tur + workshop mini + oleh-oleh"}
];

// ===== BANONA (15 item pilihan dari daftar menu) =====
const SUB_BANONA=["Semua Banona","Roti & Kue","Kopi Klasik","Signature","Matcha","Non-Kopi","Add-on Butter"];
const IMG_BANONA={
 "Banana Bread Original (per slice)":"img/banona-banana-bread-original.jpeg",
 "Banana Bread Cheese (per slice)":"img/banona-banana-bread-cheese.jpeg",
 "Cookies Nutella":"img/banona-cookies-nutella.jpeg",
 "Tiramisu":"img/banona-tiramisu.jpeg",
 "Cheese Cake Brownies":"img/banona-cheese-cake-brownies.jpeg",
 "Americano Black (Ice)":"img/banona-americano-black.jpeg",
 "Cappucino (Hot)":"img/banona-cappucino.jpeg",
 "Latte (Ice)":"img/banona-latte.jpeg",
 "Spanish Latte (Ice)":"img/banona-spanish-latte.jpeg",
 "Aren Latte (Ice)":"img/banona-aren-latte.jpeg",
 "Salted Caramel Latte (Ice)":"img/banona-salted-caramel-latte.jpeg",
 "Matcha Latte (Ice)":"img/banona-matcha-latte.jpeg",
 "Thai Tea Latte":"img/banona-thai-tea-latte.jpeg",
 "Choco Bliss":"img/banona-choco-bliss.jpeg",
 "Butter Vanilla (add-on)":"img/banona-butter-vanilla.jpeg"
};
(function(){
 let id=100;const out=[];
 const add=(sub,nama,harga,emoji,warna,desc)=>out.push({id:++id,nama,kat:"Banona",sub,pengrajin:"Banona",harga,emoji,warna,img:IMG_BANONA[nama],desc});
 const BR="#b5651d",CF="#5a3825",SG="#7a4e2d",MT="#5b7a3a",NC="#3a7a7a",AD="#c4872b";
 add("Roti & Kue","Banana Bread Original (per slice)",13000,"🍞",BR,"Gratis 1 butter.");
 add("Roti & Kue","Banana Bread Cheese (per slice)",17000,"🍞",BR,"Gratis 1 butter.");
 add("Roti & Kue","Cookies Nutella",15000,"🍪",BR,"Cookies Banona.");
 add("Roti & Kue","Tiramisu",20000,"🍮",BR,"Dengan banana bread lembut di dalam, berlapis biskuit buatan sendiri.");
 add("Roti & Kue","Cheese Cake Brownies",25000,"🍰",BR,"Menu baru: cheese cake dengan brownies.");
 add("Kopi Klasik","Americano Black (Ice)",18000,"☕",CF,"Bold, disajikan dingin.");
 add("Kopi Klasik","Cappucino (Hot)",23000,"☕",CF,"Disajikan panas.");
 add("Kopi Klasik","Latte (Ice)",24000,"☕",CF,"Disajikan dingin.");
 add("Signature","Spanish Latte (Ice)",24000,"🥛",SG,"Menu andalan, disajikan dingin.");
 add("Signature","Aren Latte (Ice)",24000,"🥤",SG,"Latte gula aren, disajikan dingin.");
 add("Signature","Salted Caramel Latte (Ice)",24000,"🥤",SG,"Disajikan dingin.");
 add("Matcha","Matcha Latte (Ice)",23000,"🍵",MT,"Disajikan dingin.");
 add("Non-Kopi","Thai Tea Latte",20000,"🥤",NC,"Thai tea latte.");
 add("Non-Kopi","Choco Bliss",20000,"🍫",NC,"Minuman cokelat.");
 add("Add-on Butter","Butter Vanilla (add-on)",6000,"🧈",AD,"Tambahan butter untuk banana bread.");
 PRODUK.push(...out);
})();
// Jam buka (WIB)
const JAM_BUKA={weekday:{buka:9,tutup:18},weekend:{buka:9,tutup:19}};
