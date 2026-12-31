(() => {
 const $ = s => document.querySelector(s), config = window.UZMANTECH_CONFIG || {};
 if (!$("#yoldasSayac")) return;
 const day = back => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date(Date.now() - back * 864e5));
 const set = (id, v) => { $(id).textContent = v; };
 async function downloads() {
  const r = await fetch("https://api.github.com/repos/uzmantech/uzmantech/releases?per_page=100");
  if (!r.ok) throw new Error();
  let total = 0;
  for (const x of await r.json()) for (const a of x.assets || []) if (/\.apk$/i.test(a.name)) total += a.download_count;
  return total;
 }
 async function days() {
  const token = localStorage.getItem("uzmantech_web_session") || "";
  const r = await fetch(config.apiBaseUrl + "/yoldas-sayac", { method: "POST", cache: "no-store", headers: { apikey: config.publishableKey, Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: '{"is":"rapor"}' });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.success) throw new Error(d.message || "Sayaç okunamadı.");
  return d.gunler;
 }
 async function load() {
  set("#yoldasDurum", "Yükleniyor…");
  downloads().then(n => set("#yoldasIndirme", n)).catch(() => set("#yoldasIndirme", "-"));
  try {
   const list = await days(), by = new Map(list.map(x => [x.gun, x.adet]));
   set("#yoldasBugun", by.get(day(0)) || 0);
   set("#yoldasDun", by.get(day(1)) || 0);
   set("#yoldasEnCok", list.reduce((m, x) => Math.max(m, x.adet), 0));
   const body = $("#yoldasGunler");
   body.textContent = "";
   for (const x of list) {
    const tr = document.createElement("tr");
    for (const v of [x.gun.split("-").reverse().join("."), x.adet]) { const td = document.createElement("td"); td.textContent = v; tr.appendChild(td); }
    body.appendChild(tr);
   }
   set("#yoldasDurum", list.length ? "" : "Henüz kayıt yok. Sayaç kurulduktan sonraki açılışlar sayılır.");
  } catch (e) { set("#yoldasDurum", e.message || "Sayaç okunamadı."); }
 }
 document.addEventListener("click", e => {
  if (e.target.closest('[data-view="yoldas"],#reloadYoldas')) { load(); setTimeout(() => set("#breadcrumb", "Yoldaş")); }
 });
 if ($("#yoldas").classList.contains("active")) load();
})();
