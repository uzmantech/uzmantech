(()=>{const $=s=>document.querySelector(s);const toast=m=>{const el=$("#toast");if(!el)return;el.textContent=m;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)};function showLogin(){$("#modal").dataset.locked="false";$("#modalClose").hidden=false;$("#modalTitle").textContent="Üye girişi";$("#modalBody").innerHTML='<form id="loginForm"><label class="field"><span>Kullanıcı adı veya e-posta</span><input name="identifier" autocomplete="username" required></label><label class="field"><span>Şifre</span><input name="password" type="password" autocomplete="current-password" required></label><button class="button button-primary" type="submit" style="width:100%">Giriş Yap</button></form>';$("#modal").classList.add("open");$("#loginForm").addEventListener("submit",async e=>{e.preventDefault();const f=new FormData(e.currentTarget);try{const r=await UzmantechAPI.login({identifier:f.get("identifier"),password:f.get("password")});UzmantechAPI.setSession(r.session_token);location.reload();}catch(err){toast(err.message||"Giriş yapılamadı.");}})}document.addEventListener("click",e=>{const profile=e.target.closest("#profileBtn");if(profile){const menu=$("#profileDropdown");if(menu){menu.hidden=!menu.hidden;profile.setAttribute("aria-expanded",String(!menu.hidden));}return;}const profileAction=e.target.closest("[data-archive-profile-action]");if(profileAction){if(profileAction.dataset.archiveProfileAction==="logout"){UzmantechAPI.setSession("");location.reload();}else if(profileAction.dataset.archiveProfileAction==="account"){location.href="index.html?account=1";}else if(profileAction.dataset.archiveProfileAction==="management"){location.href="admin.html";}return;}const opened=$("#profileDropdown");if(opened&&!e.target.closest(".profile-menu-wrap")){opened.hidden=true;$("#profileBtn")?.setAttribute("aria-expanded","false");}if(e.target.closest('[data-open="login"]'))showLogin();if(e.target.closest("#archivePackageContinue")){location.href="paketler.html";return;}if(e.target.id==="modalClose"){if($("#modal").dataset.locked==="true"&&!$("#archiveModelReportForm"))return;$("#modal").classList.remove("open");}if(e.target.id==="menuToggle")$(".archive-top-actions")?.classList.toggle("open")});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&($("#modal").dataset.locked!=="true"||$("#archiveModelReportForm")))$("#modal").classList.remove("open")});
const reportModal=$("#modal");reportModal?.addEventListener("click",e=>{if(e.target.closest("#modalClose")){if(reportModal.dataset.locked==="true"&&!$("#archiveModelReportForm"))return;reportModal.classList.remove("open");e.stopPropagation();return;}if(e.target.closest(".modal-card")){e.stopPropagation();return;}if(e.target===reportModal){if(reportModal.dataset.locked==="true"||$("#archiveModelReportForm"))return;reportModal.classList.remove("open");}});

document.querySelectorAll(".archive-brand-logo>img").forEach(img=>{img.addEventListener("error",()=>{img.dataset.failed="true";},{once:true});});
const brandSearchForm=$("#archiveBrandSearchForm"),brandSearchInput=$("#archiveBrandQuery");
function filterBrandCards(){
 const q=(brandSearchInput?.value||"").trim().toLocaleLowerCase("tr-TR");
 let visible=0;
 document.querySelectorAll(".archive-brand-card").forEach(card=>{
  const name=(card.dataset.brand||"").toLocaleLowerCase("tr-TR");
  const match=!q||name.includes(q);
  card.hidden=!match;
  if(match)visible++;
 });
 const count=document.querySelector(".archive-brand-catalog-head>strong");
 if(count)count.textContent=q?visible+" MARKA":"19 MARKA";
}
brandSearchForm?.addEventListener("submit",e=>{e.preventDefault();filterBrandCards();const first=[...document.querySelectorAll(".archive-brand-card")].find(card=>!card.hidden);if(first&&brandSearchInput.value.trim()&&first.dataset.brand.toLocaleLowerCase("tr-TR")===brandSearchInput.value.trim().toLocaleLowerCase("tr-TR"))first.click();});
brandSearchInput?.addEventListener("input",filterBrandCards);
$("#archiveBrandSearchClear")?.addEventListener("click",()=>{if(brandSearchInput)brandSearchInput.value="";filterBrandCards();brandSearchInput?.focus();});

const pageParams=new URLSearchParams(location.search);
let archiveItems=[],archiveBrandStats={},archiveCurrentUser=null,archiveHasDownloadAccess=false,selectedDevice=pageParams.get("model")||null,selectedBrand=normBrand(pageParams.get("brand")||"")||null,selectedFolder=null,selectedFile=null,modelSearch=pageParams.get("q")||"",modelVisibleLimit=48;

const MODEL_CATALOG={
 "Xiaomi":"Mi 1|Mi 1S|Mi 2|Mi 2S|Mi 3|Mi 4|Mi 4i|Mi 4c|Mi 5|Mi 5s|Mi 5s Plus|Mi 5c|Mi 5X|Mi 6|Mi 6X|Mi 8|Mi 8 Lite|Mi 8 Pro|Mi 8 SE|Mi 9|Mi 9 SE|Mi 9T|Mi 9T Pro|Mi 10|Mi 10 Pro|Mi 10 Lite|Mi 10T|Mi 10T Pro|Mi 10T Lite|Mi 11|Mi 11 Lite|Mi 11 Lite 5G NE|Mi 11 Pro|Mi 11 Ultra|Xiaomi 11T|Xiaomi 11T Pro|Xiaomi 12|Xiaomi 12 Pro|Xiaomi 12X|Xiaomi 12 Lite|Xiaomi 12T|Xiaomi 12T Pro|Xiaomi 13|Xiaomi 13 Pro|Xiaomi 13 Ultra|Xiaomi 13 Lite|Xiaomi 13T|Xiaomi 13T Pro|Xiaomi 14|Xiaomi 14 Pro|Xiaomi 14 Ultra|Xiaomi 14T|Xiaomi 14T Pro|Xiaomi 15|Xiaomi 15 Pro|Xiaomi 15 Ultra|Xiaomi 15T|Xiaomi 15T Pro|Xiaomi 17|Xiaomi 17 Pro|Xiaomi 17 Pro Max|Redmi 1|Redmi 2|Redmi 3|Redmi 4|Redmi 5|Redmi 6|Redmi 7|Redmi 8|Redmi 9|Redmi 10|Redmi 12|Redmi 13|Redmi 14C|Redmi 15|Redmi 15C|Redmi Note 3|Redmi Note 4|Redmi Note 5|Redmi Note 6 Pro|Redmi Note 7|Redmi Note 8|Redmi Note 8 Pro|Redmi Note 9|Redmi Note 9S|Redmi Note 9 Pro|Redmi Note 10|Redmi Note 10 Pro|Redmi Note 11|Redmi Note 11 Pro|Redmi Note 12|Redmi Note 12 Pro|Redmi Note 13|Redmi Note 13 Pro|Redmi Note 13 Pro+|Redmi Note 14|Redmi Note 14 Pro|Redmi Note 14 Pro+|Redmi Note 15|Redmi Note 15 Pro|Redmi Note 15 Pro+|POCO F1|POCO F2 Pro|POCO F3|POCO F4|POCO F5|POCO F5 Pro|POCO F6|POCO F6 Pro|POCO F7|POCO X3|POCO X3 Pro|POCO X4 Pro|POCO X5|POCO X5 Pro|POCO X6|POCO X6 Pro|POCO X7|POCO X7 Pro|POCO M3|POCO M4 Pro|POCO M5|POCO M6|POCO C3|POCO C55|POCO C65|POCO C75",
 "Samsung":"Galaxy S6|Galaxy S7|Galaxy S8|Galaxy S9|Galaxy S10|Galaxy S10+|Galaxy S10e|Galaxy S20|Galaxy S20+|Galaxy S20 Ultra|Galaxy S20 FE|Galaxy S21|Galaxy S21+|Galaxy S21 Ultra|Galaxy S21 FE|Galaxy S22|Galaxy S22+|Galaxy S22 Ultra|Galaxy S23|Galaxy S23+|Galaxy S23 Ultra|Galaxy S23 FE|Galaxy S24|Galaxy S24+|Galaxy S24 Ultra|Galaxy S24 FE|Galaxy S25|Galaxy S25+|Galaxy S25 Ultra|Galaxy S25 Edge|Galaxy S26|Galaxy S26+|Galaxy S26 Ultra|Galaxy Note 8|Galaxy Note 9|Galaxy Note 10|Galaxy Note 10+|Galaxy Note 20|Galaxy Note 20 Ultra|Galaxy Z Fold2|Galaxy Z Fold3|Galaxy Z Fold4|Galaxy Z Fold5|Galaxy Z Fold6|Galaxy Z Fold7|Galaxy Z Flip|Galaxy Z Flip3|Galaxy Z Flip4|Galaxy Z Flip5|Galaxy Z Flip6|Galaxy Z Flip7|Galaxy A10|Galaxy A12|Galaxy A13|Galaxy A14|Galaxy A15|Galaxy A16|Galaxy A20|Galaxy A21s|Galaxy A22|Galaxy A23|Galaxy A24|Galaxy A25|Galaxy A30|Galaxy A31|Galaxy A32|Galaxy A33|Galaxy A34|Galaxy A35|Galaxy A36|Galaxy A50|Galaxy A51|Galaxy A52|Galaxy A52s|Galaxy A53|Galaxy A54|Galaxy A55|Galaxy A56|Galaxy A70|Galaxy A71|Galaxy A72|Galaxy A73|Galaxy A80|Galaxy A90|Galaxy M12|Galaxy M13|Galaxy M14|Galaxy M15|Galaxy M20|Galaxy M21|Galaxy M23|Galaxy M30|Galaxy M31|Galaxy M32|Galaxy M33|Galaxy M34|Galaxy M35|Galaxy M51|Galaxy M52|Galaxy M53|Galaxy M54|Galaxy M55|Galaxy F12|Galaxy F13|Galaxy F14|Galaxy F15|Galaxy F23|Galaxy F34|Galaxy F54|SM-S936U|SM-S731U|SM-S938U|SM-A065F|SM-M066B|SM-X356B|SM-F766U|SM-F966U|SM-A176B|SM-S918B|SM-S9010|SM-S901U|SM-S901B|SM-F936B|SM-G9980|SM-G998U|SM-G998B|SM-G996B|SM-F776B|SM-F776W|SM-F7760|SM-F776N|SM-F776U|SM-S928B|SM-A546E|SM-S911B|SM-X710",
 "Huawei":"P8|P9|P10|P20|P20 Pro|P30|P30 Pro|P40|P40 Pro|P40 Pro+|P50|P50 Pro|P60|P60 Pro|Pura 70|Pura 70 Pro|Pura 70 Ultra|Pura 80|Pura 80 Pro|Pura 80 Ultra|Mate 8|Mate 9|Mate 10|Mate 10 Pro|Mate 20|Mate 20 Pro|Mate 30|Mate 30 Pro|Mate 40|Mate 40 Pro|Mate 50|Mate 50 Pro|Mate 60|Mate 60 Pro|Mate 70|Mate 70 Pro|Nova 3|Nova 5T|Nova 7|Nova 8|Nova 9|Nova 10|Nova 11|Nova 12|Nova 13|Nova 14|Y5|Y6|Y7|Y9|Y9 Prime",
 "Oppo":"Find X|Find X2|Find X2 Pro|Find X3 Pro|Find X5|Find X5 Pro|Find X6 Pro|Find X7 Ultra|Find X8|Find X8 Pro|Find X9|Find X9 Pro|Reno|Reno 2|Reno 3|Reno 4|Reno 5|Reno 6|Reno 7|Reno 8|Reno 9|Reno 10|Reno 11|Reno 12|Reno 13|Reno 14|Reno 15|Reno 15 Pro|A3|A5|A9|A15|A16|A17|A18|A31|A38|A52|A53|A54|A55|A57|A58|A72|A74|A76|A77|A78|A79|A P|K3|K5|K9|F9|F11|F15|F17|F19|F21 Pro|F23|F25 Pro",
 "Vivo":"X50|X60|X60 Pro|X70|X70 Pro|X80|X80 Pro|X90|X90 Pro|X100|X100 Pro|X100 Ultra|X200|X200 Pro|X200 Ultra|X300|V15|V17|V19|V20|V21|V23|V25|V27|V29|V30|V40|V50|V60|Y11|Y12|Y15|Y17|Y20|Y21|Y22|Y27|Y28|Y treinta|Y35|Y36|Y50|Y51|Y53|Y55|Y serisi|T1|T2|T3|T4|iQOO 3|iQOO 7|iQOO 9|iQOO 11|iQOO 12|iQOO 13|iQOO Neo 7|iQOO Neo 9|X500 E PD2620F|V80 PD2620F|Y32 5G PD2617F|S2 PD2575F|V80 Lite 5G PD2575F|T5 Pro 5G PD2512F|X500 Pro PD2608F|X500 Pro Max PD2602F|X500 5G PD2609F|Y300 GT PD2452|Y300c PD2435|Y300 PD2435|V25 5G PD2558F|Y300 Pro Plus PD2456|X200 Ultra PD2454|V60 Lite 5G PD2512F|V70 Lite 5G PD2512F|Y500 PD2506|Y31e 5G PD2511F|Y31s 5G PD2511F|Y29t 5G PD2443F|Y19s GT 5G PD2443F|Y19S PD2420F|Y19s Pro PD2420F|Y05e PD2577F|S30 PD2464|V30 Lite 5G PD2341F|Y400 PD2470F|Y500 Pro PD2516|V60e 5G PD2504F|S30 Pro Mini PD2465|V50 Lite 5G PD2447F|V40 SE PD2358F|V30 Lite PD2358F|Y200 PD2358F|X300 Pro PD2502|X300 PD2502|X300 FE PD2527F|X300 Ultra PD2547F|T5 PD2533F|V3 PD1524F|V7 PD1718F|V9|V71 PD1731F|Y71 PD1731F|V70 Elite PD2528F|V40 PD2421F|V27 PD2269F|T2 Pro PD2285CF|V29 PD2283EF|Y19S 5G PD2420F|V1 PD1730C|T1 44W PD2201F|Y51 2021 PD2050F|V25 5G PD2215BF|X Fold 5 5G PD2436F|X Note PD2170|X Fold PD2178|X Fold 3 5G PD2363F|X Fold 3 PD2303|X Fold 3 Pro PD2337F|X5 Max V PD1408V|X5 Max S PD1424L|X5 PD1401F|Y31 PD1505|X20 PD1709F|S12 PD1208|Y12 PD1901BF|Y21 PD1309CW|X7 PD1602|T1 PD2201F|T1 PD2201LF|T1 PD2201IF|T2 PD2251F|T3 5G PD2346F|T2 Pro|T2x|T2 5G|T1X|T1 Pro 5G|T1 44W|T1 5G|U20|U10|S1 Pro|S1|V29 Pro|V29e|V27 Pro|V25 Pro|V23e 5G|V23 5G|V23 Pro|V21e|V20 2021|V20 Pro|V20 SE|V17 Pro|V15 Pro|V11 Pro|V9 Pro|V9 Youth|V7+|V5s|V5Plus|V5|V3 Max|V1Max|X Fold3 Pro|X70 Pro +|X60 Pro+|X60 Pro+ (12+256)|X60 Pro (12+256)|X60 (8+128)|X50 Pro|X21|X5Pro|X5Max|Y31 5G|Y28 5G|Y02t|Y100A|Y100|Y56|Y02|Y01|Y75|Y15C|Y21G|Y72 5G|Y15s|Y21e|Y75 5G|Y33T|Y21T|Y21A|Y20T|Y21 (2021)|Y33s|Y53s|Y3s|Y31 (2021)|Y31 (2015)|Y20G|Y51A|Y12s|Y20A|Y1s|Y20i|Y30|Y11 (2019)|Y90|Y15 (2015)|Y17(4+128)|Y91i|Y91|Y93|Y95|Y81i|Y83 Pro|Y83|Y81|Y71|Y69|Y55s|Y66|Y55L|Y21L|Y31L|Y51L|Y21(2016)|Z1X|Z1Pro|Z10|NEX|Y31d|Y05|Y11d|Y21 5G|Y29s 5G|Y29|Y19s|Y18|Y17s|Y16|Y22s|Y21s|Y11s|Y20s|Y70|V70 FE|V70|V60 Lite|V40 Lite|V40 5G|V29 Lite 5G|X200 FE|11 Pro PD1814F|23 5G PD2167F|E1 PD1110|E1T|E3|E5|Nex PD1805F|Nex PD1821|Nex 2 PD1821F|Nex 3 PD1924F|Nex 3 5G PD1924|Nex 3S PD1950|Nex S PD1805|Pad DPD2106|Pad 2 Pro DPD2329|Pad 3 DPD2345|Pad 3 Pro DPD2329|Pad 5 DPD2437|Pad 5 Pro PD2429|Pad SE DPD2424|PD2170F|PD2171|PD2271F|PD2280F|S1 1907 PD1913F|S1 PD1913F|S1 Prime PD1945GF|S1 Pro PD1832|S1 Pro PD1945F|S1 Pro PD2245|S5 PD1932|S3 PD1110|S3 Plus|S6|S6 5G PD1962|S6T|S7|S7 PD1207W|S7 5G PD2020|S7i|S7T|S7W|S9|S9 PD2072|S9E PD2048|S9T|S10 5G PD2121|S11|S11T|S12|S12 Pro PD2163F|S15 PD2203|S15 PD2203B|S15 PD2203C|S15 Pro PD2207|S15 Pro PD2207B|S16 PD2244|S16E PD2239|S17 PD2283CF|S17 PD2283F|S17 Pro PD2284|S17E PD2285|S17T PD2282|S18 PD2323|S18E PD2334|S19 Pro PD2362|S20 PD2429|T1 PD2165F|T1 PD2201EF|T1 PD2201GF|T1 PD2201HF|T1 PD2201KF|T1 PD2201MF|T1 PD2201NF|T1 Pro 5G PD2193F|T1 5G PD2165F|T1 5G PD2193F|T1 44W PD2201IF|T1 44W PD2201JF|T1 44W PD2201OF|T1x PD2142F|T2 Pro PD2285DF|T2 Pro 5G PD2285BF|T2 Pro 5G PD2285F|T2X PD2188|T2X 5G PD2230F|T3 Lite 5G PD2357F|T3 Pro 5G PD2404F|T3 Ultra PD2362F|T3X 5G PD2353F|T4 5G PD2456F|T4 Lite 5G PD2443F|T4 Pro 5G PD2503F|T4 Ultra 5G PD2430F|T4R 5G PD2438F|T4X 5G PD2445F|T5X PD2532F|T5 Lite 5G PD2542F|T5 Pro 5G PD2553F|U1 PD1818|U10 PD1928|U10 PD1928F|U20 PD1941F|V1 Max PD1503F|V1 Maxx PD1503F|V1 PD1502F|V1 PD1503F|V3 Max PD1503F|V3 Max PD1523F|V3MA PD1524B|V5 Lite PD1612BF|V5 PD1612DF|V5 PD1612F|V5 Plus PD1624F|V5S PD1612DF|V7 PD1718|V7 Plus PD1708|V7 Plus PD1708BF|V7 Plus PD1708F|V9 PD1730|V9 PD1730CF|V9 PD1730F|V9 Pro PD1730CF|V9 Youth PD1730BF|V11 PD1813F|V11 Pro PD1814F|V15 1819|V15 PD1831F|V15 Pro PD1832F|V17 1919|V17 PD1948BF|V17 PD1948CF|V17 PD1948F|V17 Pro PD1931F|V19 PD1969F|V20 2021 PD2067F|V20 PD2038F|V20 PD2039F|V20 Pro PD2020F|V20 Pro Plus PD2056F|V20 SE PD2038F|V21 5G PD2083F|V21E PD2102F|V21E PD2107F|V21e 5G PD2102F|V21E 5G PD2102BF|V21E V2061 PD2107F|V22S PD2228F|V23 PD2309DF|V23 Pro PD2163F|V23 Pro 5G PD2163F|V23 5G PD2167BF|V23 5G PD2167EF|V23 5G PD2167F|V23E PD2150F|V23E 5G PD2159F|V25 PD2215F|V25 PD2215ZF|V25 5G PD2215CF|V25 5G PD2215DF|V25 5G PD2215EF|V25 5G PD2215F|V25 5G PD2215GF|V25 5G PD2215HF|V25 5G PD2215KF|V25 Pro PD2204BF|V25 Pro PD2204F|V25E PD2214BF|V25E PD2214CF|V25E PD2214DF|V25E PD2214F|V27E PD2268DF|V27E PD2268EF|V27E PD2268F|V27E PD2268GF|V27E 5G PD2268F|V28S 5G PD2357F|V29 PD2283DF|V29 PD2283GF|V29 5G PD2283F|V29 Lite 5G PD2271F|V29 Pro 5G PD2284F|V29E PD2313BF|V29E PD2313F|V29E PD2325F|V29E PD2325BF|V30 Lite 5G PD2458F|V30 Pro 5G PD2332F|V30 SE 5G PD2341F|V30E 5G PD2343F|V40 5G PD2363F|V40 Lite PD2343F|V40 Lite 4G PD2531F|V40 Pro PD2362F|V40 Pro 5G PD2422F|V40 Pro 5G PD2365F|V40 SE 5G PD2341F|V40E 5G PD2406F|V50 PD2437F|V50 Lite 5G PD2448F|V50E 5G PD2438F|V60 5G PD2503F|V70 PD2529F|V70 FE PD2539F|V70 Lite 5G PD2539F|X Fold Plus PD2229|X Fold 3 Pro PD2337A|X1 PD1216|X1S|X1ST|X3F PD1227F|X3L PD1227L|X3SW PD1227BW|X3T PD1227T|X3V PD1227V|X5 Max F PD1408F|X5 Max L PD1408L|X5 Max PD1408F|X5 Max Plus PD1408BL|X5 Pro D PD1421D|X5 Pro PD1421F|X5 Pro PPD1421F|X5 Pro V PD1421V|X5F PD1401F|X5L PD1401L|X5M PD1401CL|X5S|X5SL P1401BL|X5V PD1401V|X6 Plus A PD1515A|X6 Plus D PD1501D|X6A PD1415A|X6D PD1415D|X6L|X6S A PD1415BA|X6S Plus A PD1515BD|X7 Plus PD1603|X9 PD1616|X9S PD1616B|X9S Plus PD1635|X20 Plus PD1710F|X21 PD1728F|X23 PD1809|X30 PD1938|X30 Pro PD1938|X50 Lite PD1982F|X50 Pro PD2005|X50 Pro PD2005F|X50 PD2001|X50 PD2001F|X50 PD2006F|X50 PD2066F|X50E 5G PD1968F|X60 PD2047|X60 PD2046F|X60 Pro PD2059F|X60 Pro Plus PD2056|X60 Pro Plus PD2056F|X60T PD2085|X70 Pro PD2133F|X70 Pro PD2135F|X70 Pro Plus PD2145F|X70 Pro Plus PD2186|X80 PD2183F|X80 Lite 5G PD2215F|X80 Pro PD2185F|X90 PD2241BF|X90 PD2241CF|X90 PD2241F|X90 Pro PD2242A|X90 Pro PD2242F|X100 PD2309BF|X100 PD2309CF|X100 PD2309F|X100 Pro PD2324F|X200 PD2415F|X200 FE PD2465F|X200 Pro PD2405|X200 Pro PD2405F|X200T PD2458F|X300 PD2502F|X510W PD1225W|X520 A PD1303AL|X520 B PD1303B|X520 PD1303A L|X520F PD1303F|Xplay 3S PD1303F|Xplay 3S X520L PD1303|XPlay 5A PD1522A|Xplay 5S PD1516A|Xplay 6 PD1610|Xplay X510T|Xplay X510W|Xplay X510W PD1225T|Xshot X710 PD1302|Xshot X710F PD1302F|Xshot X710L PD1302L|Y01 PD2140NF|Y01A PD2140NF|Y02 PD2216F|Y02 PD2236DF|Y02 PD2236EF|Y02 PD2236F|Y02 PD2236JF|Y02 PD2236LF|Y02 PD2236OF|Y02A PD2236HF|Y02T PD2236IF|Y02T PD2236MF|Y02T PD2236NF|Y03 PD2327F|Y03 PD2327HF|Y03 PD2327JF|Y03 PD2327MF|Y03 PD2327NF|Y03 PD2327PF|Y03 PD2327QF|Y03 PD2327TF|Y03T PD2420F|Y04 PD2442F|Y04 PD2510F|Y04E PD2442F|Y05 PD2541F|Y1S PD2014F|Y3S PD2074CF|Y3S PD2074F|Y11 PD1224BT|Y11 PD1224CW|Y11 PD1224T|Y11 PD1930|Y11 PD1930F|Y11 PD1930CF|Y11 5G PD2542F|Y11 2019 PD1906|Y11D PD2541F|Y11E PD2541F|Y11iT PD1224CT|Y11iW PD1224CWO|Y11S PD2042F|Y12 PD1901EF|Y12A PD2060EF|Y12A PD2139JF|Y12S PD2036BF|Y12S PD2036CF|Y12S PD2036EF|Y12S PD2036F|Y12S PD2036GF|Y12S PD2036HF|Y12S PD2060EF|Y12S PD2060F|Y12s 2021 PD2060F|Y12S V2026 PD2036|Y13iL PD1304DL|Y13L|Y13T PD1304CT|Y15 PD1901BF|Y15 PD1901F|Y15A PD2140F|Y15BW PD1304BW|Y15C PD2140F|Y15C PD2140JF|Y15C PD2140KF|Y15CW PD1304CW|Y15S PD1304DW|Y15S PD2140CF|Y15S PD2140EF|Y15S PD2140F|Y15S PD2140GF|Y15S PD2140HF|Y15S PD2140IF|Y15S PD2140JF|Y15S PD2140KF|Y15S PD2140NF|Y15S PD2140OF|Y15S V2120|Y15T|Y16 PD2216BF|Y16 PD2216CF|Y16 PD2216DF|Y16 PD2216F|Y16 PD2216GF|Y16 PD2216HF|Y16 PD2216LF|Y16 PD2216NF|Y16 PD2216SF|Y16 PD2216TF|Y16 PD2216UF|Y16 PD2216VF|Y16 PD2216WF|Y16 PD2216XF|Y16 PD2236BF|Y17 Neo PD1913F|Y17 PD1901BF|Y17 PD1901DF|Y17 PD1901F|Y17S PD2317F|Y17S 5G PD2317F|Y17T PD1222T|Y17W PD1222W|Y17W PD1222WO|Y18 PD2327F|Y18E PD2327F|Y18i PD2360F|Y18L PD1402L|Y18T PD2360F|Y19 PD1934F|Y19 5G PD2443F|Y19E PD2442F|Y19S PD2420UF|Y19T|Y20 PD2034F|Y20 PD2036DF|Y20A PD2060F|Y20i PD2034F|Y20G PD2066F|Y20S PD2034EF|Y20S PD2034F|Y20S PD2034MF|Y20T PD2093F|Y21 PD1309W|Y21 PD2139BF|Y21 PD2139F|Y21 5G PD2542F|Y21 2021 PD2139F|Y21A PD2139JF|Y21E PD2158F|Y21G PD2138F|Y21l PD1309F|Y21S PD2138F|Y21S PD2138GF|Y21s PD2138HF|Y21T PD2142F|Y21T PD2158F|Y22 PD1309T|Y22 PD1309W|Y22 PD2226BF|Y22 PD2226CF|Y22 PD2226DF|Y22 PD2226F|Y22 PD2226GF|Y22 PD2226HF|Y22 PD2226IF|Y22 PD2226JF|Y22 PD2226KF|Y22 PD2226LF|Y22iL PD1309BL|Y22L PD1309L|Y22S PD2228CF|Y22S PD2228DF|Y22S PD2228F|Y22S PD2228JF|Y22S PD2228KF|Y23L PD1419L|Y25 PD1309F|Y27 PD1410F|Y27 PD2281F|Y27L PD1410F|Y27S PD2280F|Y28 PD1403W|Y28E 5G PD2357F|Y28L|Y28S 5G PD2357F|Y29 4G PD2446F|Y29 5G PD2421F|Y29 PD2529F|Y29L PD1420L|Y29S 5G PD2443F|Y30 PD1987BF|Y30 PD1987F|Y30G PD2066B|Y30 5G PD2197F|Y31 PD1505W|Y31 2021 PD2050F|Y31 Pro 5G PD2445F|Y31A PD1505|Y31A PD1505F|Y31d PD2533F|Y31d Pro PD2533F|Y31i PD1505BW|Y31l PD1505F|Y31S PD2054|Y31S PD2068|Y32 PD2158|Y33 PD1422L|Y33E PD2232F|Y33S PD2147DF|Y33S PD2147F|Y33S PD2147GF|Y33S PD2147HF|Y33S PD2147IF|Y33S PD2147JF|Y33S PD2166|Y33S PD2270F|Y35 PD1502F|Y35 PD1502L|Y35 PD2225BF|Y35 PD2225DF|Y35 PD2225F|Y35 PD2225JF|Y35 PD2225KF|Y35A PD1502A|Y36 PD2280|Y36 PD2280BF|Y36 PD2280CF|Y36 PD2280DF|Y36 PD2280EF|Y36 PD2280F|Y36 PD2280HF|Y36 PD2280IF|Y36 PD2280KF|Y36 PD2280LF|Y36 PD2280NF|Y36 PD2280PF|Y36 PD2280QF|Y36 PD2280RF|Y36 PD2280SF|Y36 PD2280TF|Y36 PD2280UF|Y36 PD2280VF|Y36 PD2280WF|Y36 PD2280XF|Y36 5G PD2279F|Y37 PD1503|Y37 PD1503F|Y37A PD1503|Y38 5G PD2343|Y38 5G PD2343BF|Y38 5G PD2343F|Y38 5G PD2354F|Y39 5G PD2444F|Y3T PD1215|Y50 PD1965EF|Y50 PD1965F|Y51 LRX22G|Y51 PD1510F|Y51 PD2044F|Y51 2020 PD2044F|Y51 Pro 5G PD2532F|Y51A PD1510|Y51L PD1510F|Y51S PD2019|Y52 PD1510W|Y52S PD2106|Y53 PD1628|Y53 PD1628F|Y53S PD2103F|Y53S 5G PD2111|Y55 PD1613F|Y55 5G PD2166F|Y55l PD1613F|Y55S PD1613BF|Y55S 1610|Y56 5G PD2230BF|Y56 5G PD2230CF|Y56 5G PD2230DF|Y56 5G PD2230EF|Y56 5G PD2230F|Y56 5G PD2230HF|Y56 5G PD2230IF|Y56 5G PD2230JF|Y56 5G PD2230KF|Y56 5G PD2230LF|Y58 5G PD2354F|Y65 PD1621BF|Y66 PD1612BF|Y66 PD1621|Y66i PD1621B|Y66L PD1621|Y67 PD1612|Y67 PD1612D|Y69 PD1705F|Y70 PD2038F|Y70S PD2002|Y70S V2002A|Y71 PD1724|Y71 PD1731BF|Y71A PD1731F|Y71i PD1731BF|Y71i PD1731F|Y71S PD1731F|Y71T PD2102F|Y72 PD2069F|Y72 5G PD2069F|Y72 5G PD2112F|Y73 PD2078F|Y75 PD1718|Y75 4G PD2150F|Y75 5G PD2166F|Y75S PD1708C|Y76 5G PD2156F|Y77 PD2224F|Y77 PD2219|Y77 5G PD2224|Y77 5G PD2224BF|Y77 5G PD2224CF|Y77 5G PD2224GF|Y77 5G PD2224HF|Y77 5G PD2224IF|Y77T PD2278|Y78 Plus PD2271BF|Y78 Plus PD2271CF|Y78 Plus PD2271EF|Y78 Plus PD2271F|Y81 PD1732CF|Y81 PD1732F|Y81 Prime PD1732BF|Y81D PD1732F|Y81i PD1732CF|Y81i PD1732F|Y81S PD1732|Y83 PD1803BF|Y83 PD1803F|Y83 Pro PD1803F|Y83A PD1803F|Y85 PD1803F|Y90 PD1818GF|Y90 PD1917F|Y91 D1818F|Y91 PD1818BF|Y91 PD1818CF|Y91 PD1818E|Y91 PD1818EF|Y91 PD1818F|Y91 PD1818GF|Y91C PD1818HF|Y91i PD1818BF|Y91i PD1818EF|Y91i PD1818GF|Y91i PD1818HF|Y93 PD1818CF|Y93 PD1818F|Y93 Lite PD1818F|Y93i PD1818GF|Y93 V1818A|Y95 D1818F|Y95 PD1818BF|Y95 PD1818F|Y97 PD1813F|Y100 PD2257F|Y100 4G PD2358BF|Y100 4G PD2358CF|Y100 4G PD2358DF|Y100 4G PD2358EF|Y100 4G PD2358F|Y100A PD2251F|Y200 5G PD2326BF|Y200 5G PD2326F|Y200 Pro 5G PD2313F|Y200E 5G PD2341CF|Y200E 5G PD2341DF|Y200E 5G PD2341EF|Y200E 5G PD2341F|Y200E 5G PD2341IF|Y300 5G PD2418F|Y300 Plus 5G PD2422F|Y400 5G PD2469F|Y400 Pro 5G PD2451F|Y613 PD1304BW|Y613F PD1304CF|Y622 PD1309W|Y623 PD1419F|Y628 PD1403F|Y913 PD1304CV|Y923 PD1419V|Y927 PD1410BV|Y928|Z1 PD1730C|Z1 Pro PD1911F|Z1 Pro PD1921F|Z1X PD1921F|Z3i PD1813|Z3X PD1730G|Z5X PD1911|Z5X PD1990|Z5X V1911A|Z6 5G PD1963|Z10 PD1708F|Pad 5 Pro DPD2429",
 "Realme":"Realme 1|Realme 2|Realme 3|Realme 5|Realme 6|Realme 7|Realme 8|Realme 9|Realme 10|Realme 11|Realme 12|Realme 13|Realme 14|Realme 15|Realme C11|Realme C15|Realme C21|Realme C25|Realme C30|Realme C31|Realme C33|Realme C35|Realme C51|Realme C53|Realme C55|Realme C61|Realme C63|Realme C65|Realme C67|Realme C75|Realme C85|Realme Narzo 10|Realme Narzo 20|Realme Narzo 30|Realme Narzo 50|Realme Narzo 60|Realme Narzo 70|Realme Narzo 80|Realme GT|Realme GT 2|Realme GT 2 Pro|Realme GT 3|Realme GT 5|Realme GT 6|Realme GT 7|Realme X|Realme X2|Realme X3|Realme X7",
 "OnePlus":"OnePlus One|OnePlus 2|OnePlus 3|OnePlus 3T|OnePlus 5|OnePlus 5T|OnePlus 6|OnePlus 6T|OnePlus 7|OnePlus 7 Pro|OnePlus 7T|OnePlus 7T Pro|OnePlus 8|OnePlus 8 Pro|OnePlus 8T|OnePlus 9|OnePlus 9 Pro|OnePlus 9R|OnePlus 9RT|OnePlus 10 Pro|OnePlus 10T|OnePlus 10R|OnePlus 11|OnePlus 11R|OnePlus 12|OnePlus 12R|OnePlus 13|OnePlus 13R|OnePlus 15|OnePlus Nord|Nord 2|Nord 2T|Nord 3|Nord 4|Nord 5|Nord CE|Nord CE 2|Nord CE 3|Nord CE 4|Nord CE 5|Nord N10|Nord N20|Nord N30",
 "Honor":"Honor 6|Honor 7|Honor 8|Honor 9|Honor 10|Honor 20|Honor 30|Honor 50|Honor 60|Honor 70|Honor 80|Honor 90|Honor 100|Honor 200|Honor 300|Honor 400|Honor 500|Honor Magic|Magic 2|Magic 3|Magic 4|Magic 5|Magic 6|Magic 7|Magic 8|Magic V|Magic V2|Magic V3|Magic V5|Honor X5|Honor X6|Honor X7|Honor X8|Honor X9|Honor X10|Honor X20|Honor X30|Honor X40|Honor X50|Honor X60|Honor X70|Honor Play|Honor View 20",
 "Tecno":"Camon 11|Camon 12|Camon 15|Camon 16|Camon 17|Camon 18|Camon 19|Camon 20|Camon 20 Pro|Camon 30|Camon 30 Pro|Camon 40|Camon 40 Pro|Camon 50|Spark 4|Spark 5|Spark 6|Spark 7|Spark 8|Spark 9|Spark 10|Spark 20|Spark 20 Pro|Spark 30|Spark 40|Pova|Pova 2|Pova 3|Pova 4|Pova 5|Pova 6|Pova 7|Phantom X|Phantom X2|Phantom V Fold|Phantom V Flip|Pop 5|Pop 6|Pop 7|Pop 8|Pop 9",
 "Infinix":"Hot 8|Hot 9|Hot 10|Hot 11|Hot 12|Hot 20|Hot 30|Hot 40|Hot 50|Hot 60|Note 7|Note 8|Note 10|Note 11|Note 12|Note 30|Note 40|Note 50|Note 60|Zero 8|Zero 20|Zero 30|Zero 40|Zero Flip|GT 10 Pro|GT 20 Pro|Smart 5|Smart 6|Smart 7|Smart 8|Smart 9|Smart 10",
 "Google":"Pixel|Pixel XL|Pixel 2|Pixel 2 XL|Pixel 3|Pixel 3 XL|Pixel 3a|Pixel 3a XL|Pixel 4|Pixel 4 XL|Pixel 4a|Pixel 4a 5G|Pixel 5|Pixel 5a|Pixel 6|Pixel 6 Pro|Pixel 6a|Pixel 7|Pixel 7 Pro|Pixel 7a|Pixel 8|Pixel 8 Pro|Pixel 8a|Pixel 9|Pixel 9 Pro|Pixel 9 Pro XL|Pixel 9 Pro Fold|Pixel 9a|Pixel 10|Pixel 10 Pro|Pixel 10 Pro XL|Pixel 10 Pro Fold",
 "Motorola":"Moto G|Moto G2|Moto G3|Moto G4|Moto G5|Moto G5 Plus|Moto G6|Moto G7|Moto G8|Moto G9|Moto G10|Moto G20|Moto G30|Moto G31|Moto G32|Moto G40 Fusion|Moto G50|Moto G52|Moto G53|Moto G54|Moto G60|Moto G62|Moto G72|Moto G73|Moto G84|Moto G85|Moto G86|Moto E4|Moto E5|Moto E6|Moto E7|Moto E13|Moto E20|Moto E22|Moto E32|Moto E40|Moto Edge|Edge 20|Edge 20 Pro|Edge 30|Edge 30 Pro|Edge 30 Fusion|Edge 40|Edge 40 Neo|Edge 50|Edge 50 Pro|Edge 50 Ultra|Edge 60|Edge 60 Pro|Razr 2019|Razr 5G|Razr 40|Razr 40 Ultra|Razr 50|Razr 50 Ultra|Razr 60|Razr 60 Ultra",
 "Nokia":"Nokia 1|Nokia 1.3|Nokia 1.4|Nokia 2|Nokia 2.1|Nokia 2.2|Nokia 2.3|Nokia 2.4|Nokia 3|Nokia 3.1|Nokia 3.2|Nokia 3.4|Nokia 4.2|Nokia 5|Nokia 5.1|Nokia 5.3|Nokia 5.4|Nokia 6|Nokia 6.1|Nokia 6.2|Nokia 7|Nokia 7 Plus|Nokia 7.1|Nokia 7.2|Nokia 8|Nokia 8 Sirocco|Nokia 8.1|Nokia 8.3|Nokia 9 PureView|Nokia C1|Nokia C2|Nokia C3|Nokia C10|Nokia C20|Nokia C21|Nokia C22|Nokia C32|Nokia G10|Nokia G11|Nokia G20|Nokia G21|Nokia G22|Nokia G42|Nokia G50|Nokia G60|Nokia X10|Nokia X20|Nokia X30|Nokia XR20|Nokia XR21",
 "Sony":"Xperia 1|Xperia 1 II|Xperia 1 III|Xperia 1 IV|Xperia 1 V|Xperia 1 VI|Xperia 1 VII|Xperia 5|Xperia 5 II|Xperia 5 III|Xperia 5 IV|Xperia 5 V|Xperia 10|Xperia 10 II|Xperia 10 III|Xperia 10 IV|Xperia 10 V|Xperia 10 VI|Xperia X|Xperia X Compact|Xperia X Performance|Xperia XZ|Xperia XZ1|Xperia XZ2|Xperia XZ3|Xperia XA|Xperia XA1|Xperia XA2|Xperia L1|Xperia L2|Xperia L3|Xperia Ace|Xperia Ace II|Xperia Ace III|Xperia PRO|Xperia PRO-I",
 "ASUS":"Zenfone 2|Zenfone 3|Zenfone 4|Zenfone 5|Zenfone 5Z|Zenfone 6|Zenfone 7|Zenfone 7 Pro|Zenfone 8|Zenfone 8 Flip|Zenfone 9|Zenfone 10|Zenfone 11 Ultra|Zenfone 12 Ultra|ROG Phone|ROG Phone II|ROG Phone 3|ROG Phone 5|ROG Phone 5s|ROG Phone 6|ROG Phone 6D|ROG Phone 7|ROG Phone 8|ROG Phone 8 Pro|ROG Phone 9|ROG Phone 9 Pro",
 "Nothing":"Nothing Phone (1)|Nothing Phone (2)|Nothing Phone (2a)|Nothing Phone (2a) Plus|Nothing Phone (3)|Nothing Phone (3a)|Nothing Phone (3a) Pro|CMF Phone 1|CMF Phone 2 Pro",
 "ZTE":"Axon 7|Axon 9 Pro|Axon 10 Pro|Axon 11|Axon 20|Axon 30|Axon 40 Ultra|Axon 50 Ultra|Axon 60 Ultra|Axon 70 Ultra|Blade A3|Blade A5|Blade A7|Blade A31|Blade A51|Blade A71|Blade V8|Blade V9|Blade V10|Blade V20|Blade V30|Blade V40|Blade V50|Blade V60|Nubia Z17|Nubia Z18|Nubia Z20|Nubia Z30 Pro|Nubia Z40 Pro|Nubia Z50|Nubia Z60 Ultra|RedMagic 5G|RedMagic 6|RedMagic 7|RedMagic 8 Pro|RedMagic 9 Pro|RedMagic 10 Pro|RedMagic 11 Pro",
 "Black Shark":"Black Shark|Black Shark 2|Black Shark 2 Pro|Black Shark 3|Black Shark 3 Pro|Black Shark 4|Black Shark 4 Pro|Black Shark 5|Black Shark 5 Pro",
 "Apple":"iPhone 5|iPhone 5c|iPhone 5s|iPhone 6|iPhone 6 Plus|iPhone 6s|iPhone 6s Plus|iPhone SE (1st gen)|iPhone 7|iPhone 7 Plus|iPhone 8|iPhone 8 Plus|iPhone X|iPhone XR|iPhone XS|iPhone XS Max|iPhone 11|iPhone 11 Pro|iPhone 11 Pro Max|iPhone SE (2nd gen)|iPhone 12 mini|iPhone 12|iPhone 12 Pro|iPhone 12 Pro Max|iPhone 13 mini|iPhone 13|iPhone 13 Pro|iPhone 13 Pro Max|iPhone SE (3rd gen)|iPhone 14|iPhone 14 Plus|iPhone 14 Pro|iPhone 14 Pro Max|iPhone 15|iPhone 15 Plus|iPhone 15 Pro|iPhone 15 Pro Max|iPhone 16|iPhone 16 Plus|iPhone 16 Pro|iPhone 16 Pro Max|iPhone 16e|iPhone 17|iPhone 17 Pro|iPhone 17 Pro Max|iPhone Air"
};
const archiveEsc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const archiveCategory={firmware:"Firmware",eng:"ENG",imei:"IMEI",test_point:"Test Point",resistor:"Direnç",usb:"USB Sürücüleri",other:"Diğer"};
async function fetchSamFwCatalog(model,append=false,displayModel=null,csc="TUR"){
 const normalized=String(model||"").trim().toUpperCase();
 if(!/^SM-[A-Z0-9]+$/.test(normalized))throw new Error("Samsung model kodunu SM-A546E biçiminde girin.");
 const cfg=window.UZMANTECH_CONFIG||{};
 if(!cfg.apiBaseUrl||!cfg.publishableKey)throw new Error("Arşiv API yapılandırması bulunamadı.");
 const headers={apikey:cfg.publishableKey,Authorization:"Bearer "+cfg.publishableKey};
 const region=String(csc||"TUR").trim().toUpperCase();
 if(!/^[A-Z0-9]{3}$/.test(region))throw new Error("CSC kodu 3 karakter olmalıdır.");
 const url=cfg.apiBaseUrl+"/portal-api/samsung-firmware-search?q="+encodeURIComponent(normalized)+"&csc="+encodeURIComponent(region);
 const response=await fetch(url,{headers,signal:AbortSignal.timeout(30000)});
 const catalog=await response.json().catch(()=>({}));
 if(!response.ok||!catalog.success)throw new Error(catalog.message||"Samsung firmware kaynağına ulaşılamadı.");
 const firmwareItems=(Array.isArray(catalog.items)?catalog.items:[]).map(x=>({
  id:"samsungapi:"+x.model+":"+x.csc+":"+x.version,brand:"Samsung",model:displayModel||normalized,category:"firmware",
  title:"Samsung Firmware • "+x.csc+" • "+x.version,original_filename:x.version,
  description:"CSC: "+x.csc+(x.regionName?" ("+x.regionName+")":"")+" | "+(x.os||"Android sürümü belirtilmemiş")+" | Tarih: "+(x.buildDate||"-")+" | Güvenlik: "+(x.securityPatch||"-")+(x.verification?" | Doğrulama: "+x.verification:""),
  created_at:x.buildDate||null,source_url:/^https?:\/\//i.test(x.sourceUrl||"")?x.sourceUrl:"https://samsungfirmware.com/",is_samfrew:false,is_samsung_api:true
 }));
 if(!firmwareItems.length)throw new Error(normalized+" modeli için "+region+" CSC kodunda firmware kaydı bulunamadı.");
 archiveItems=[...archiveItems.filter(x=>append||!String(x.id||"").startsWith("samsungapi:")),...firmwareItems];
 selectedDevice=displayModel||normalized;selectedFolder="firmware";selectedFile=null;renderLiveArchive();return firmwareItems.length;
}

function downloadSamsungLocalHelper(file){
 const model=String(file?.id||"").split(":")[1]||"";
 const csc=String(file?.id||"").split(":")[2]||"";
 if(!/^SM-[A-Z0-9]{5,}$/i.test(model)||!/^[A-Z0-9]{3}$/i.test(csc)){
  toast("Samsung indirme bilgileri doğrulanamadı.");return;
 }
 const safeModel=model.toUpperCase(),safeCsc=csc.toUpperCase();
 const outName=safeModel+"_"+safeCsc;
 const zipUrl="https://github.com/topjohnwu/samloader-rs/releases/download/2.2.0/samloader-v2.2.0-windows-x86_64.zip";
 const sha256="0132de1b79e208138f980c467f9a7eaa2ffcb72aae14afc3ed13799803c9b9ed";
 const bat=[
 "@echo off",
 "setlocal",
 "chcp 65001 >nul",
 "title Uzmantech Samsung Firmware Downloader",
 "set \"MODEL="+safeModel+"\"",
 "set \"REGION="+safeCsc+"\"",
 "set \"WORK=%TEMP%\\UzmantechSamloader\"",
 "set \"ZIP=%WORK%\\samloader-v2.2.0-windows-x86_64.zip\"",
 "set \"TOOL_DIR=%WORK%\\tool\"",
 "set \"OUT_DIR=%~dp0Firmware\\"+outName+"\"",
 "echo.",
 "echo UZMANTECH - SAMSUNG FIRMWARE INDIRME",
 "echo Model: %MODEL%   CSC: %REGION%",
 "echo.",
 "if not exist \"%WORK%\" mkdir \"%WORK%\"",
 "if not exist \"%TOOL_DIR%\" mkdir \"%TOOL_DIR%\"",
 "echo [1/3] Ucretsiz acik kaynakli samloader araci indiriliyor...",
 "powershell -NoProfile -ExecutionPolicy Bypass -Command \"$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'; Invoke-WebRequest -Uri '"+zipUrl+"' -OutFile '%ZIP%'; $h=(Get-FileHash '%ZIP%' -Algorithm SHA256).Hash.ToLower(); if($h -ne '"+sha256+"'){throw 'SHA256 dogrulamasi basarisiz'}; Expand-Archive -LiteralPath '%ZIP%' -DestinationPath '%TOOL_DIR%' -Force\"",
 "if errorlevel 1 goto toolerror",
 "set \"SAMLOADER=\"",
 "for /r \"%TOOL_DIR%\" %%F in (samloader.exe) do set \"SAMLOADER=%%F\"",
 "if not defined SAMLOADER goto toolerror",
 "if not exist \"%OUT_DIR%\" mkdir \"%OUT_DIR%\"",
 "echo.",
 "echo [2/3] Firmware dogrudan Samsung sunucularindan indiriliyor...",
 "echo Dosya boyutuna ve internet hizina gore uzun surebilir.",
 "\"%SAMLOADER%\" download --model \"%MODEL%\" --region \"%REGION%\" --out-dir \"%OUT_DIR%\"",
 "if errorlevel 1 goto downloaderror",
 "echo.",
 "echo [3/3] Indirme tamamlandi. Dosyalar: %OUT_DIR%",
 "start \"\" \"%OUT_DIR%\"",
 "goto finish",
 ":toolerror",
 "echo Samloader araci indirilemedi veya SHA256 dogrulamasi basarisiz.",
 "echo Internet baglantisini kontrol edip tekrar deneyin.",
 "goto finish",
 ":downloaderror",
 "echo Firmware indirilemedi. Samsung bu surumu artik sunmuyor olabilir veya model/CSC uyusmuyor olabilir.",
 ":finish",
 "echo.",
 "pause",
 "endlocal"
 ].join("\r\n");
 const blob=new Blob(["\uFEFF",bat],{type:"application/octet-stream"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="Uzmantech_"+outName+"_Firmware_Indir.bat";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
 toast("Ücretsiz Windows indirme dosyası hazırlandı. Dosyayı çalıştırın.");
}
function normBrand(v){const x=String(v||"").toLocaleLowerCase("tr-TR");if(x==="redmi"||x==="poco"||x==="xiaomi")return "Xiaomi";if(x==="samsung")return "Samsung";if(x==="oppo")return "Oppo";if(x==="vivo")return "Vivo";if(x==="realme")return "Realme";if(x==="huawei")return "Huawei";if(x==="honor")return "Honor";if(x==="oneplus")return "OnePlus";if(x==="tecno")return "Tecno";if(x==="infinix")return "Infinix";if(x==="google")return "Google";if(x==="apple")return "Apple";if(x==="motorola")return "Motorola";if(x==="nokia"||x==="hmd")return "Nokia";if(x==="sony")return "Sony";if(x==="asus")return "ASUS";if(x==="nothing")return "Nothing";if(x==="zte"||x==="nubia")return "ZTE";if(x==="black shark"||x==="blackshark")return "Black Shark";return v;}
function getModels(brand){
 const base=(MODEL_CATALOG[brand]||"").split("|").filter(Boolean);
 const uploaded=archiveItems.filter(f=>normBrand(f.brand)===brand&&f.model&&f.is_active!==false).map(f=>String(f.model).trim()).filter(Boolean);
 // Samsung yazılımları model seçildikten sonra canlı CSC API'sinden sorgulanır.
 // Diğer markalarda yalnızca arşivde gerçekten yazılım kaydı bulunan modeller listelenir.
 const available=brand==="Samsung"?[...base,...uploaded]:uploaded;
 if(brand==="Samsung"&&/^SM-[A-Z0-9]+$/i.test(modelSearch))available.push(modelSearch.toUpperCase());
 return [...new Set(available)].sort((a,b)=>a.localeCompare(b,"tr",{numeric:true,sensitivity:"base"}));
}
function renderBrandArchiveCounts(stats={}){
 const normalizedStats={};
 Object.entries(stats&&typeof stats==="object"?stats:{}).forEach(([key,value])=>{
  const brand=normBrand(key);
  if(!brand||!value||typeof value!=="object")return;
  const row=normalizedStats[brand]||(normalizedStats[brand]={models:0,software:0});
  row.models+=Number(value.models??value.modelCount??value.model_count)||0;
  row.software+=Number(value.software??value.softwareCount??value.software_count??value.firmware)||0;
 });
 const cards=document.querySelectorAll(".archive-brand-card[data-brand]");
 cards.forEach(card=>{
  const brand=normBrand(card.dataset.brand||"");
  const row=normalizedStats[brand]||stats[brand]||{};
  const modelCount=Number(row.models??row.modelCount??row.model_count)||0;
  const softwareCount=Number(row.software??row.softwareCount??row.software_count??row.firmware)||0;
  let counts=card.querySelector(".archive-brand-counts");
  if(!counts){counts=document.createElement("span");counts.className="archive-brand-counts";card.appendChild(counts);}
  counts.textContent=modelCount.toLocaleString("tr-TR")+" model · "+softwareCount.toLocaleString("tr-TR")+" yazılım";
  counts.setAttribute("aria-label",modelCount+" model, "+softwareCount+" yazılım kaydı");
 });
}
function renderRecentSoftware(){
 const track=$("#archiveRecentTrack"),count=$("#archiveRecentCount");if(!track||!count)return;
 const sorted=[...archiveItems].filter(f=>f&&f.is_active!==false&&String(f.model||"").trim()).sort((a,b)=>{const dateDiff=new Date(b.created_at||0)-new Date(a.created_at||0);return dateDiff||String(b.id||"").localeCompare(String(a.id||""));});
 // En yeni kayıt havuzundan her yenilemede farklı cihaz modelleri seçilir.
 const pool=sorted.slice(0,Math.min(sorted.length,60));
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
 const recent=[],seenModels=new Set(),seenBrands=new Set();
 for(const file of pool){
  const brand=normBrand(file.brand||""),model=String(file.model||"").trim();
  const key=brand+"|"+model.toLocaleLowerCase("tr-TR");
  if(!model||seenModels.has(key))continue;
  // Önce farklı markaları ve modelleri dengeli göster.
  if(brand&&seenBrands.has(brand)&&recent.length<8)continue;
  recent.push(file);seenModels.add(key);if(brand)seenBrands.add(brand);
  if(recent.length>=12)break;
 }
 for(const file of sorted){if(recent.length>=12)break;const key=normBrand(file.brand||"")+"|"+String(file.model||"").trim().toLocaleLowerCase("tr-TR");if(!seenModels.has(key)){recent.push(file);seenModels.add(key);}}
 count.textContent=recent.length+" DOSYA";
 const cards=recent.map(f=>'<a class="archive-recent-folder" href="models.html?brand='+encodeURIComponent(normBrand(f.brand)||"")+'&model='+encodeURIComponent(f.model||"")+'"><span class="archive-recent-folder-icon">📁</span><span class="archive-recent-folder-info"><strong>'+archiveEsc(f.title||f.original_filename||"Teknik dosya")+'</strong><small>'+archiveEsc((f.brand||"")+" "+(f.model||""))+'</small></span><em>'+archiveEsc(archiveCategory[f.category]||f.category||"Diğer")+'</em></a>').join("");
 track.innerHTML=recent.length?'<div class="archive-recent-marquee">'+cards+cards+'</div>':'<p class="archive-live-empty">Henüz arşive dosya eklenmemiş.</p>';
 track.classList.toggle("is-static",recent.length<4);
}
function renderLiveArchive(){
 const grid=$("#archiveLiveGrid"),count=$("#archiveFileCount"),head=$(".archive-live-head");
 if(!grid||!count||!head)return;
 const brand=selectedBrand;
 if(!brand){
  head.querySelector("h2").textContent="Cihaz markaları";
  head.querySelector("p").textContent="Başlamak için üst menüden bir marka seçin.";
  count.textContent=Object.keys(MODEL_CATALOG).length+" MARKA";
  grid.innerHTML='<p class="archive-live-empty">Bir marka seçerek cihaz modellerini görüntüleyin.</p>';
  return;
 }
 if(selectedDevice){
  const deviceItems=archiveItems.filter(f=>normBrand(f.brand)===brand&&f.model&&(f.model===selectedDevice||selectedDevice.endsWith(" "+f.model)||f.model.endsWith(" "+selectedDevice)));
  if(selectedFile){
   const file=deviceItems.find(f=>f.id===selectedFile);
   if(!file){selectedFile=null;renderLiveArchive();return;}
   count.textContent="DOSYA DETAYI";
   head.querySelector("h2").textContent=file.title||file.original_filename||"Yazılım dosyası";
   head.querySelector("p").textContent=brand+" • "+selectedDevice+" • "+(archiveCategory[file.category]||file.category||"Diğer");
   if(!archiveHasDownloadAccess){
    grid.innerHTML='<button type="button" class="archive-back-devices" id="archiveBackFile">← Dosya klasörüne dön</button><article class="archive-file-detail archive-file-detail-locked"><div class="archive-file-detail-icon">📁</div><span class="archive-file-detail-category">'+archiveEsc(archiveCategory[file.category]||file.category||"Diğer")+'</span><h3>'+archiveEsc(file.title||file.original_filename||"Yazılım dosyası")+'</h3><p>'+archiveEsc(file.description||"Bu dosya için açıklama eklenmemiş.")+'</p><div class="archive-file-detail-meta"><span>Marka: <b>'+archiveEsc(brand)+'</b></span><span>Model: <b>'+archiveEsc(selectedDevice)+'</b></span><span>Dosya: <b>'+archiveEsc(file.original_filename||"Teknik dosya")+'</b></span><span>Eklenme: <b>'+archiveEsc(file.created_at?new Date(file.created_at).toLocaleDateString("tr-TR"):"-")+'</b></span></div><div class="archive-download-locked-panel"><span class="archive-download-locked-icon">🔒</span><strong>İndirme erişimi paket üyeliği gerektirir</strong><p>Dosya bilgileri görüntülenebilir. İndirme bağlantısı, aktif ve onaylanmış paketiniz olduğunda açılır.</p><button type="button" class="archive-access-button" id="archivePackageContinue">Paketleri Görüntüle <span aria-hidden="true">→</span></button></div></article>';
    return;
   }
   grid.innerHTML='<button type="button" class="archive-back-devices" id="archiveBackFile">← Dosya klasörüne dön</button><article class="archive-file-detail"><div class="archive-file-detail-icon">📁</div><span class="archive-file-detail-category">'+archiveEsc(archiveCategory[file.category]||file.category||"Diğer")+'</span><h3>'+archiveEsc(file.title||file.original_filename||"Yazılım dosyası")+'</h3><p>'+archiveEsc(file.description||"Bu dosya için açıklama eklenmemiş.")+'</p><div class="archive-file-detail-meta"><span>Marka: <b>'+archiveEsc(brand)+'</b></span><span>Model: <b>'+archiveEsc(selectedDevice)+'</b></span><span>Dosya: <b>'+archiveEsc(file.original_filename||"Teknik dosya")+'</b></span><span>Eklenme: <b>'+archiveEsc(file.created_at?new Date(file.created_at).toLocaleDateString("tr-TR"):"-")+'</b></span></div>'+(file.is_samsung_api?'<div class="samsung-local-download-box"><p>Ücretsiz samloader aracı, seçtiğiniz model ve CSC için Samsung sunucusunda mevcut en güncel firmware paketini bilgisayarınıza indirir. IMEI gerekmez; dosya Uzmantech sunucusuna yüklenmez. FirmwareIndex sürüm bilgisi referanstır, eski sürümlerin birebir indirilmesi garanti edilmez.</p><details class="samsung-download-guide"><summary>Nasıl indirilir? Adım adım anlatım</summary><ol><li><b>İndirme dosyasını hazırlayın.</b> Aşağıdaki mavi butona basın. Bilgisayarınıza <code>.bat</code> uzantılı küçük bir yardımcı dosya iner. Bu dosya firmware değildir; indirme işlemini başlatır.</li><li><b>İnen dosyayı bulun.</b> Tarayıcınızın İndirilenler klasörünü açın ve <code>Uzmantech_MODEL_CSC_Firmware_Indir.bat</code> adlı dosyayı bulun. Dosya adı seçtiğiniz modele ve CSC koduna göre değişir.</li><li><b>Dosyayı çalıştırın.</b> Windows 64-bit bilgisayarda dosyaya çift tıklayın. Açılan siyah komut penceresini kapatmayın. Gerekli ücretsiz araç indirilir, SHA256 kontrolü yapılır ve firmware Samsung sunucularından indirilir.</li><li><b>İndirme bitene kadar bekleyin.</b> İnternet hızına ve firmware boyutuna göre işlem birkaç dakika veya daha uzun sürebilir. Pencerede tamamlandığı yazana kadar bekleyin.</li><li><b>Firmware klasörünü açın.</b> İndirme tamamlanınca klasör otomatik açılır. Ayrıca yardımcı dosyanın bulunduğu yerde <code>Firmware</code> klasörü, onun içinde de model ve CSC adına ait klasör oluşur.</li></ol><p class="samsung-guide-note"><b>Önemli:</b> Bu yöntem Windows 64-bit içindir. İlk dosya yalnızca indirme aracını çalıştırır. Samsung sunucusundan model ve CSC için mevcut en güncel sürüm indirilir; listede görünen eski sürümün birebir indirilmesi garanti edilmez. Windows güvenlik uyarısı çıkarsa uyarıyı okumadan korumayı devre dışı bırakmayın veya dosyayı zorla çalıştırmayın.</p></details><button type="button" class="archive-live-download" data-samsung-local-download="'+archiveEsc(file.id)+'">ÜCRETSİZ İNDİRME DOSYASINI HAZIRLA</button><a class="samsung-tool-link" href="https://github.com/topjohnwu/samloader-rs/releases/latest" target="_blank" rel="noopener noreferrer">Açık kaynak aracın GitHub sayfası</a></div>':(file.is_honor_free||file.is_oneplus_free||file.is_realme_free||file.is_tecno_free||file.is_infinix_free||file.is_google_free||file.is_nokia_free)&&file.external_url?'<a class="archive-live-download" href="'+archiveEsc(file.external_url)+'" target="_blank" rel="noopener noreferrer">ÜCRETSİZ İNDİRME BAĞLANTISINI AÇ</a>':file.is_motorola_source&&file.external_url?'<a class="archive-live-download" href="'+archiveEsc(file.external_url)+'" target="_blank" rel="noopener noreferrer">MOTOROLA FIRMWARE DETAY SAYFASINI AÇ</a>':(file.is_engineer_rom||file.is_samfw)?'<a class="archive-live-download" href="'+archiveEsc(file.source_url)+'" target="_blank" rel="noopener noreferrer">KAYNAK İNDİRME SAYFASINI AÇ</a>':file.external_url&&/^https:\/\/(www\.)?firmwarefile\.com\//i.test(file.external_url)?'<a class="archive-live-download" href="'+archiveEsc(file.external_url)+'" target="_blank" rel="noopener noreferrer">FIRMWAREFILE FREE LİNKİNİ AÇ</a>':file.external_url&&/^https:\/\/(www\.)?vivofirmware\.com\//i.test(file.external_url)?'<a class="archive-live-download" href="'+archiveEsc(file.external_url)+'" target="_blank" rel="noopener noreferrer">FREE / PAID İNDİRME SEÇENEKLERİNİ AÇ</a>':file.external_url&&/^https:\/\/[a-z0-9.-]*vivoglobal\.com\//i.test(file.external_url)?'<a class="archive-live-download" href="'+archiveEsc(file.external_url)+'" target="_blank" rel="noopener noreferrer">RESMİ VIVO FIRMWARE İNDİR</a>':file.external_url&&/^https:\/\/(www\.)?sammobile\.com\//i.test(file.external_url)?'<a class="archive-live-download" href="'+archiveEsc(file.external_url)+'" target="_blank" rel="noopener noreferrer">SAMMOBILE FIRMWARE SAYFASINI AÇ</a>':'<button type="button" class="archive-live-download" data-archive-download="'+archiveEsc(file.id)+'">İNDİRMEYİ BAŞLAT</button>')+'</article>';
   return;
  }
  if(selectedFolder){
   const folderItems=deviceItems.filter(f=>(f.category||"other")===selectedFolder);
   count.textContent=folderItems.length+" DOSYA";
   head.querySelector("h2").textContent=selectedFolder==="other"?"Diğer dosyalar":(archiveCategory[selectedFolder]||selectedFolder);
   head.querySelector("p").textContent=selectedDevice+" • "+brand+" yazılımları";
   grid.innerHTML='<button type="button" class="archive-back-devices" id="archiveBackFolder">← Klasörlere dön</button>'+folderItems.map(f=>'<button type="button" class="archive-folder-card archive-file-folder-card" data-archive-file="'+archiveEsc(f.id)+'"><span class="archive-folder-icon" aria-hidden="true">📁</span><strong>'+archiveEsc(f.title||f.original_filename||"Yazılım dosyası")+'</strong><small>'+archiveEsc(f.original_filename||"Dosya")+'</small></button>').join("")||'<p class="archive-live-empty">Bu klasörde henüz dosya bulunmuyor.</p>';
   return;
  }
  const folders=[...new Set(deviceItems.map(f=>f.category||"other"))].sort((x,y)=>(archiveCategory[x]||x).localeCompare(archiveCategory[y]||y,"tr"));
  count.textContent=folders.length+" KLASÖR";
  head.querySelector("h2").textContent=selectedDevice;
  head.querySelector("p").textContent=brand+" cihazının yazılım klasörleri";
  const vivoSourceLink=brand==="Vivo"?'<a class="archive-live-download" href="https://vivofirmware.com/?s='+encodeURIComponent(selectedDevice)+'" target="_blank" rel="noopener noreferrer">FREE / PAID FİRMWARE SEÇENEKLERİNİ AÇ</a>':"";
  grid.innerHTML='<button type="button" class="archive-back-devices" id="archiveBackDevices">← '+archiveEsc(brand)+' modellerine dön</button>'+vivoSourceLink+(folders.length?folders.map(cat=>'<button type="button" class="archive-folder-card" data-archive-folder="'+archiveEsc(cat)+'"><span class="archive-folder-icon" aria-hidden="true">📁</span><strong>'+archiveEsc(archiveCategory[cat]||cat)+'</strong><small>'+deviceItems.filter(f=>(f.category||"other")===cat).length+' dosya</small></button>').join(""):'<p class="archive-live-empty">Bu modele ait yazılım henüz yüklenmemiştir.</p>');
  return;
 }
 head.querySelector("h2").textContent=brand+" cihaz modelleri";
 const isSamsung=brand==="Samsung";
 head.querySelector("p").textContent=isSamsung?"Samsung modelleri listelenir. Yazılım aramak için CSC Ara bölümünü kullanın.":"Modeli arayın veya listeden seçin.";
 if(isSamsung){modelSearch="";count.textContent="";count.hidden=true;}else{count.hidden=false;}
 const models=getModels(brand).filter(m=>isSamsung||m.toLocaleLowerCase("tr-TR").includes(modelSearch.toLocaleLowerCase("tr-TR")));
 if(!isSamsung)count.textContent=models.length+" MODEL";
 const visibleModels=models.slice(0,modelVisibleLimit);
 const fileCounts=new Map();
 for(const file of archiveItems){if(normBrand(file.brand)!==brand||!file.model)continue;fileCounts.set(file.model,(fileCounts.get(file.model)||0)+1);}
 const cscSearch=isSamsung?'<section class="samsung-csc-search"><form id="samsungCscSearchForm" class="samsung-csc-inline-form"><input id="samsungModelCode" type="search" list="samsungModelSuggestions" placeholder="Model kodu (Örn. A135F veya SM-A546E)" aria-label="Samsung model kodu" autocomplete="off" required><datalist id="samsungModelSuggestions"></datalist><select id="samsungCscCode" aria-label="CSC bölge kodu"><option value="TUR" selected>TUR · Türkiye</option><option value="EUX">EUX · Avrupa</option><option value="DBT">DBT · Almanya</option><option value="BTU">BTU · Birleşik Krallık</option><option value="XSG">XSG · Birleşik Arap Emirlikleri</option><option value="INS">INS · Hindistan</option><option value="XEO">XEO · Polonya</option><option value="ILO">ILO · İsrail</option><option value="KOO">KOO · Güney Kore</option><option value="XAA">XAA · ABD</option><option value="ATT">ATT · AT&amp;T ABD</option><option value="TMB">TMB · T-Mobile ABD</option></select><button type="submit">Ara</button></form></section>':'';
 const cards=visibleModels.map(model=>'<div class="archive-model-card-wrap"><'+(isSamsung?'div':'button type="button"')+' class="archive-device-card" '+(isSamsung?'':'data-device-model="'+archiveEsc(model)+'"')+'><span class="archive-device-icon" aria-hidden="true">▦</span><strong>'+archiveEsc(model)+'</strong><small>'+archiveEsc(brand)+'</small><em>'+(fileCounts.get(model)||0)+' dosya</em></'+(isSamsung?'div':'button')+'><button type="button" class="archive-model-report" data-report-model="'+archiveEsc(model)+'" data-report-brand="'+archiveEsc(brand)+'" aria-label="'+archiveEsc(brand+' '+model)+' için hatalı bağlantı bildir">Hatalı link bildir</button></div>').join("");
 const more=models.length>visibleModels.length?'<button type="button" class="archive-load-more-models" data-load-more-models>+'+(models.length-visibleModels.length)+' model daha göster</button>':'';
 grid.innerHTML=cscSearch+(!isSamsung?'<div class="archive-model-search-wrap"><input id="archiveModelSearch" type="search" value="'+archiveEsc(modelSearch)+'" placeholder="'+archiveEsc(brand)+' model adı ara..." aria-label="Model ara"></div>':'')+(cards||'<p class="archive-live-empty">Bu arama için model bulunamadı.</p>')+more;
}
async function loadLiveArchive(){
 const isModelPage=!!$("#archiveModelsPage");
 // Statik katalog önce çizilir; ağ yanıtı gelene kadar boş ekran bekletilmez.
 if(isModelPage){archiveItems=[];const loadingGrid=$("#archiveLiveGrid"),loadingCount=$("#archiveFileCount");if(loadingCount)loadingCount.textContent="Yükleniyor…";if(loadingGrid)loadingGrid.innerHTML='<div class="archive-loading-state" role="status" aria-live="polite" aria-label="Modeller yükleniyor"><div class="archive-loading-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div><strong>MODELLER YÜKLENİYOR BEKLEYİNİZ</strong></div>';}
 try{
  const archivePromise=UzmantechAPI.archiveFiles();
  const honorPromise=(!isModelPage||normBrand(selectedBrand)==="Honor")?UzmantechAPI.archiveHonorFirmware():Promise.resolve(null);
  const oneplusPromise=UzmantechAPI.archiveOnePlusFirmware();
  const realmePromise=UzmantechAPI.archiveRealmeFirmware();
  const tecnoPromise=(!isModelPage||normBrand(selectedBrand)==="Tecno")?UzmantechAPI.archiveTecnoFirmware():Promise.resolve(null);
  const infinixPromise=(!isModelPage||normBrand(selectedBrand)==="Infinix")?UzmantechAPI.archiveInfinixFirmware():Promise.resolve(null);
  const googlePromise=(!isModelPage||normBrand(selectedBrand)==="Google")?UzmantechAPI.archiveGoogleFirmware():Promise.resolve(null);
  const motorolaPromise=(!isModelPage||normBrand(selectedBrand)==="Motorola")?UzmantechAPI.archiveMotorolaFirmware():Promise.resolve(null);
  const nokiaPromise=(!isModelPage||normBrand(selectedBrand)==="Nokia")?UzmantechAPI.archiveNokiaFirmware():Promise.resolve(null);
  const engineerPromise=isModelPage?Promise.resolve(null):(async()=>{
   const cfg=window.UZMANTECH_CONFIG||{};
   const headers={apikey:cfg.publishableKey,Authorization:"Bearer "+cfg.publishableKey};
   const response=await fetch(cfg.apiBaseUrl+"/portal-api/engineer-roms",{headers,signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw new Error("Engineer ROM kataloğu alınamadı");
   return response.json();
  })();
  const [archiveResult,engineerResult,honorResult,oneplusResult,realmeResult,tecnoResult,infinixResult,googleResult,motorolaResult,nokiaResult]=await Promise.allSettled([archivePromise,engineerPromise,honorPromise,oneplusPromise,realmePromise,tecnoPromise,infinixPromise,googlePromise,motorolaPromise,nokiaPromise]);
  if(archiveResult.status==="fulfilled"){
   const payload=archiveResult.value;
   const statsCandidates=[payload?.brandStats,payload?.data?.brandStats,payload?.result?.brandStats,payload?.stats?.brandStats];
   archiveBrandStats=statsCandidates.find(value=>value&&typeof value==="object"&&!Array.isArray(value))||{};
   const candidates=[payload?.files,payload?.data?.files,payload?.result?.files,payload?.items,payload?.data?.items];
   archiveItems=candidates.find(Array.isArray)||[];
   if(!archiveItems.length)console.warn("Arşiv API yanıtında dosya listesi boş veya beklenen alanın dışında:",payload);
  }else console.warn("Arşiv dosyaları yüklenemedi:",archiveResult.reason);
  if(honorResult.status==="fulfilled"&&honorResult.value?.success&&Array.isArray(honorResult.value.firmware)){
   const honorModels=Array.isArray(honorResult.value.models)?honorResult.value.models:[];
   if(honorModels.length)MODEL_CATALOG.Honor=[...new Set([...(MODEL_CATALOG.Honor||"").split("|").filter(Boolean),...honorModels])].join("|");
   const honorItems=honorResult.value.firmware.map((row,index)=>{
    if(!Array.isArray(row)||String(row[0]||"").toUpperCase()!=="HONOR"||!row[1]||!/^https:\/\//i.test(String(row[4]||"")))return null;
    const description=String(row[3]||"");
    const fileNameMatch=description.match(/Dosya:\s*(.*?)\s*•\s*Boyut:/);
    const version=String(row[5]||"").trim();
    return {
     id:"honor-free:"+String(row[1])+":"+version+":"+index,
     brand:"Honor",model:String(row[1]),category:"firmware",
     title:String(row[1])+" • "+(version||"Stock Firmware"),
     original_filename:fileNameMatch?.[1]||"Honor stock firmware",
     description,created_at:null,source_url:String(row[4]),external_url:String(row[4]),
     is_honor_free:true
    };
   }).filter(Boolean);
   archiveItems=[...archiveItems.filter(x=>normBrand(x.brand)!=="Honor"),...honorItems];
  }else if(honorResult.status==="rejected")console.warn("Honor ücretsiz firmware kataloğu yüklenemedi:",honorResult.reason);
  if(oneplusResult.status==="fulfilled"&&oneplusResult.value?.success&&Array.isArray(oneplusResult.value.firmware)){
   const oneplusModels=Array.isArray(oneplusResult.value.models)?oneplusResult.value.models:[];
   if(oneplusModels.length)MODEL_CATALOG.OnePlus=[...new Set([...(MODEL_CATALOG.OnePlus||"").split("|").filter(Boolean),...oneplusModels])].join("|");
   const oneplusItems=oneplusResult.value.firmware.map((row,index)=>{
    if(!Array.isArray(row)||String(row[0]||"").toUpperCase()!=="ONEPLUS"||!row[1]||!/^https:\/\//i.test(String(row[4]||"")))return null;
    const description=String(row[3]||"");
    const fileNameMatch=description.match(/Dosya:\s*(.*?)\s*•\s*Boyut:/);
    return {
     id:"oneplus-free:"+String(row[1])+":"+index,
     brand:"OnePlus",model:String(row[1]),category:"firmware",
     title:String(row[1])+" • Stock Firmware",
     original_filename:fileNameMatch?.[1]||"OnePlus stock firmware",
     description,created_at:null,source_url:String(row[4]),external_url:String(row[4]),
     is_oneplus_free:true
    };
   }).filter(Boolean);
   archiveItems=[...archiveItems.filter(x=>normBrand(x.brand)!=="OnePlus"),...oneplusItems];
  }else if(oneplusResult.status==="rejected")console.warn("OnePlus ücretsiz firmware kataloğu yüklenemedi:",oneplusResult.reason);
  if(realmeResult.status==="fulfilled"&&realmeResult.value?.success&&Array.isArray(realmeResult.value.firmware)){
   const realmeModels=Array.isArray(realmeResult.value.models)?realmeResult.value.models:[];
   if(realmeModels.length)MODEL_CATALOG.Realme=[...new Set([...(MODEL_CATALOG.Realme||"").split("|").filter(Boolean),...realmeModels])].join("|");
   const realmeItems=realmeResult.value.firmware.map((row,index)=>{
    if(!Array.isArray(row)||String(row[0]||"").toUpperCase()!=="REALME"||!row[1]||!/^https:\/\//i.test(String(row[4]||"")))return null;
    const description=String(row[3]||"");
    const fileNameMatch=description.match(/Dosya:\s*(.*?)\s*•\s*Boyut:/);
    return {
     id:"realme-free:"+String(row[1])+":"+index,
     brand:"Realme",model:String(row[1]),category:"firmware",
     title:String(row[1])+" • Stock Firmware",
     original_filename:fileNameMatch?.[1]||"Realme stock firmware",
     description,created_at:null,source_url:String(row[4]),external_url:String(row[4]),
     is_realme_free:true
    };
   }).filter(Boolean);
   archiveItems=[...archiveItems.filter(x=>normBrand(x.brand)!=="Realme"),...realmeItems];
  }else if(realmeResult.status==="rejected")console.warn("Realme ücretsiz firmware kataloğu yüklenemedi:",realmeResult.reason);
  if(tecnoResult.status==="fulfilled"&&tecnoResult.value?.success&&Array.isArray(tecnoResult.value.firmware)){
   const tecnoModels=Array.isArray(tecnoResult.value.models)?tecnoResult.value.models:[];
   if(tecnoModels.length)MODEL_CATALOG.Tecno=[...new Set([...(MODEL_CATALOG.Tecno||"").split("|").filter(Boolean),...tecnoModels])].join("|");
   const tecnoItems=tecnoResult.value.firmware.map((row,index)=>{
    if(!Array.isArray(row)||String(row[0]||"").toUpperCase()!=="TECNO"||!row[1]||!/^https:\/\//i.test(String(row[4]||"")))return null;
    const description=String(row[3]||"");
    const fileNameMatch=description.match(/Dosya:\s*(.*?)\s*•\s*(?:Boyut:|Kaynak:)/);
    return {id:"tecno-free:"+String(row[1])+":"+index,brand:"Tecno",model:String(row[1]),category:"firmware",title:String(row[1])+" • Stock Firmware",original_filename:fileNameMatch?.[1]||"Tecno stock firmware",description,created_at:null,source_url:String(row[4]),external_url:String(row[4]),is_tecno_free:true};
   }).filter(Boolean);
   archiveItems=[...archiveItems.filter(x=>normBrand(x.brand)!=="Tecno"),...tecnoItems];
  }else if(tecnoResult.status==="rejected")console.warn("Tecno firmware kataloğu yüklenemedi:",tecnoResult.reason);
  if(infinixResult.status==="fulfilled"&&infinixResult.value?.success&&Array.isArray(infinixResult.value.firmware)){
   const infinixModels=Array.isArray(infinixResult.value.models)?infinixResult.value.models:[];
   if(infinixModels.length)MODEL_CATALOG.Infinix=[...new Set([...(MODEL_CATALOG.Infinix||"").split("|").filter(Boolean),...infinixModels])].join("|");
   const infinixItems=infinixResult.value.firmware.map((row,index)=>{
    if(!Array.isArray(row)||String(row[0]||"").toUpperCase()!=="INFINIX"||!row[1]||!/^https:\/\//i.test(String(row[4]||"")))return null;
    const description=String(row[3]||"");
    const fileNameMatch=description.match(/Dosya:\s*(.*?)\s*•\s*(?:Boyut:|Kaynak:)/);
    return {id:"infinix-free:"+String(row[1])+":"+index,brand:"Infinix",model:String(row[1]),category:"firmware",title:String(row[1])+" • Stock Firmware",original_filename:fileNameMatch?.[1]||"Infinix stock firmware",description,created_at:null,source_url:String(row[4]),external_url:String(row[4]),is_infinix_free:true};
   }).filter(Boolean);
   archiveItems=[...archiveItems.filter(x=>normBrand(x.brand)!=="Infinix"),...infinixItems];
  }else if(infinixResult.status==="rejected")console.warn("Infinix firmware kataloğu yüklenemedi:",infinixResult.reason);
  if(googleResult.status==="fulfilled"&&googleResult.value?.success&&Array.isArray(googleResult.value.firmware)){
   const googleModels=Array.isArray(googleResult.value.models)?googleResult.value.models:[];
   if(googleModels.length)MODEL_CATALOG.Google=[...new Set([...(MODEL_CATALOG.Google||"").split("|").filter(Boolean),...googleModels])].join("|");
   const googleItems=googleResult.value.firmware.map((row,index)=>{
    if(!Array.isArray(row)||String(row[0]||"").toUpperCase()!=="GOOGLE"||!row[1]||!/^https:\/\//i.test(String(row[4]||"")))return null;
    return {id:"google-free:"+String(row[1])+":"+String(row[2]||"")+":"+index,brand:"Google",model:String(row[1]),category:"firmware",title:String(row[1])+" • "+String(row[2]||"Stock Firmware"),original_filename:String(row[2]||"Google stock firmware"),description:String(row[3]||""),created_at:null,source_url:String(row[4]),external_url:String(row[4]),is_google_free:true};
   }).filter(Boolean);
   archiveItems=[...archiveItems.filter(x=>normBrand(x.brand)!=="Google"),...googleItems];
  }else if(googleResult.status==="rejected")console.warn("Google firmware kataloğu yüklenemedi:",googleResult.reason);
  if(motorolaResult.status==="fulfilled"&&motorolaResult.value?.success&&Array.isArray(motorolaResult.value.firmware)){
   const motorolaItems=motorolaResult.value.firmware.map((row,index)=>({id:"motorola-source:"+String(row[1])+":"+index,brand:"Motorola",model:String(row[1]),category:"firmware",title:String(row[1])+" • Stock ROM sayfası",original_filename:"Motorola Stock ROM detay sayfası",description:String(row[3]||""),created_at:null,source_url:String(row[4]),external_url:String(row[4]),is_motorola_source:true}));
   archiveItems.push(...motorolaItems);
  }else if(motorolaResult.status==="rejected")console.warn("Motorola firmware kataloğu yüklenemedi:",motorolaResult.reason);
  if(nokiaResult.status==="fulfilled"&&nokiaResult.value?.success&&Array.isArray(nokiaResult.value.firmware)){
   const nokiaItems=nokiaResult.value.firmware.map((row,index)=>({id:"nokia-free:"+String(row[1])+":"+String(row[2]||"")+":"+index,brand:"Nokia",model:String(row[1]),category:"firmware",title:String(row[1])+" • "+String(row[2]||"Stock Firmware"),original_filename:String(row[2]||"Nokia stock firmware"),description:String(row[3]||""),created_at:null,source_url:String(row[4]),external_url:String(row[4]),is_nokia_free:true}));
   archiveItems.push(...nokiaItems);
  }else if(nokiaResult.status==="rejected")console.warn("Nokia firmware kataloğu yüklenemedi:",nokiaResult.reason);
  if(engineerResult.status==="fulfilled"&&engineerResult.value&&engineerResult.value.success&&Array.isArray(engineerResult.value.items)){
   const catalog=engineerResult.value;
   const engineerItems=catalog.items.filter(x=>x&&x.model&&x.codename&&/^https:\/\/(www\.)?xiaomitools\.com\//i.test(x.sourceUrl||"")).map(x=>({id:"engineer-rom:"+x.codename,brand:"Xiaomi",model:x.model,category:"eng",title:"Engineer ROM • "+x.model,original_filename:x.codename+" • Engineer ROM",description:"Engineer ROM indirme sayfası XiaomiTools üzerinden açılır. Günlük kullanım için uygun değildir.",created_at:catalog.updated_at||null,source_url:x.sourceUrl,is_engineer_rom:true}));
   archiveItems=[...archiveItems.filter(x=>!String(x.id||"").startsWith("engineer-rom:")),...engineerItems];
  }
  if(!isModelPage&&normBrand(selectedBrand)==="Samsung"&&selectedDevice&&/^SM-[A-Z0-9]+$/i.test(selectedDevice)){
   try{await fetchSamFwCatalog(selectedDevice,false);}catch(samError){console.warn("Samsung firmware kataloğu yüklenemedi:",samError);}
  }
 }catch(err){console.error("Arşiv kataloğu yüklenemedi:",err);}
 renderBrandArchiveCounts(archiveBrandStats);renderRecentSoftware();renderLiveArchive();
}

$("#archiveSearchForm")?.addEventListener("submit",e=>{e.preventDefault();const q=($("#archiveQuery")?.value||"").trim().toLocaleLowerCase("tr-TR");const found=Object.keys(MODEL_CATALOG).find(b=>b.toLocaleLowerCase("tr-TR").includes(q));if(found){location.href="models.html?brand="+encodeURIComponent(found);return;}const match=Object.keys(MODEL_CATALOG).find(b=>getModels(b).some(m=>m.toLocaleLowerCase("tr-TR").includes(q)));if(match){location.href="models.html?brand="+encodeURIComponent(match)+"&q="+encodeURIComponent(q);return;}toast("Marka veya model bulunamadı.");});
$("#archiveQuery")?.addEventListener("input",()=>{if(!$("#archiveQuery").value.trim()){selectedBrand=null;selectedDevice=null;selectedFolder=null;modelSearch="";renderLiveArchive();}});
document.addEventListener("click",e=>{const btn=e.target.closest("[data-brand]");if(!btn)return;const label=normBrand(btn.dataset.brand||"");if(MODEL_CATALOG[label])location.href="models.html?brand="+encodeURIComponent(label);});
// Samsung model variants reference: KHwang9883/MobileModels (international models since 2019; not exhaustive)
const SAMSUNG_MODEL_CODE_CATALOG="SM-A013F|SM-A013G|SM-A013M|SM-A015A|SM-A015AZ|SM-A015F|SM-A015FN|SM-A015G|SM-A015M|SM-A015T1|SM-A015U|SM-A015U1|SM-A015V|SM-A022F|SM-A022G|SM-A022M|SM-A025A|SM-A025AZ|SM-A025F|SM-A025G|SM-A025M|SM-A025U|SM-A025U1|SM-A025V|SM-A032F|SM-A032M|SM-A035F|SM-A035G|SM-A035M|SM-A037F|SM-A037G|SM-A037M|SM-A037U|SM-A037U1|SM-A037W|SM-A042F|SM-A042M|SM-A045F|SM-A045M|SM-A047F|SM-A047M|SM-A055F|SM-A055M|SM-A057F|SM-A057G|SM-A057M|SM-A065F|SM-A065M|SM-A066B|SM-A066E|SM-A066M|SM-A075F|SM-A075M|SM-A076B|SM-A076E|SM-A076M|SM-A077F|SM-A077M|SM-A085F|SM-A085M|SM-A102N|SM-A102U|SM-A102U1|SM-A102W|SM-A105F|SM-A105M|SM-A105N|SM-A107F|SM-A107M|SM-A115A|SM-A115AP|SM-A115AZ|SM-A115F|SM-A115M|SM-A115U|SM-A115U1|SM-A115W|SM-A125F|SM-A125M|SM-A125N|SM-A125U|SM-A125U1|SM-A125W|SM-A127F|SM-A127M|SM-A135F|SM-A135M|SM-A135N|SM-A135U|SM-A135U1|SM-A136B|SM-A136M|SM-A136U|SM-A136U1|SM-A136W|SM-A137F|SM-A145F|SM-A145FB|SM-A145M|SM-A145MB|SM-A145P|SM-A145R|SM-A146B|SM-A146M|SM-A146P|SM-A146U|SM-A146U1|SM-A146W|SM-A155F|SM-A155M|SM-A155N|SM-A1560|SM-A156B|SM-A156E|SM-A156M|SM-A156U|SM-A156U1|SM-A156W|SM-A165F|SM-A165M|SM-A165N|SM-A1660|SM-A166B|SM-A166E|SM-A166M|SM-A166P|SM-A166U|SM-A166U1|SM-A166W|SM-A175F|SM-A175N|SM-A1760|SM-A176B|SM-A176U|SM-A176U1|SM-A176W|SM-A185F|SM-A185G|SM-A185N|SM-A202F|SM-A205F|SM-A205FN|SM-A205G|SM-A205GN|SM-A205U|SM-A205U1|SM-A205W|SM-A205YN|SM-A2070|SM-A207F|SM-A207W|SM-A215U|SM-A215U1|SM-A215W|SM-A217F|SM-A217M|SM-A217N|SM-A225F|SM-A225M|SM-A226B|SM-A226BR|SM-A233C|SM-A235E|SM-A235F|SM-A235M|SM-A235N|SM-A2360|SM-A236B|SM-A236M|SM-A236U|SM-A236U1|SM-A236V|SM-A245F|SM-A245M|SM-A245N|SM-A253Q|SM-A253Z|SM-A2560|SM-A256B|SM-A256E|SM-A256N|SM-A256U|SM-A256U1|SM-A260F|SM-A260G|SM-A266B|SM-A266M|SM-A266U|SM-A266U1|SM-A2760|SM-A276B|SM-A276U|SM-A276U1|SM-A3050|SM-A3051|SM-A3058|SM-A305F|SM-A305FN|SM-A305G|SM-A305GN|SM-A305GT|SM-A305N|SM-A305YN|SM-A307FN|SM-A307G|SM-A307GN|SM-A307GT|SM-A315F|SM-A315G|SM-A315N|SM-A325F|SM-A325M|SM-A325N|SM-A326B|SM-A326BR|SM-A326U|SM-A326U1|SM-A326W|SM-A3360|SM-A336B|SM-A336E|SM-A336M|SM-A336N|SM-A3460|SM-A346B|SM-A346E|SM-A346M|SM-A346N|SM-A3560|SM-A356B|SM-A356E|SM-A356N|SM-A356U|SM-A356U1|SM-A356W|SM-A3660|SM-A366B|SM-A366E|SM-A366N|SM-A366U|SM-A366U1|SM-A366W|SM-A3760|SM-A376B|SM-A376E|SM-A376U|SM-A376U1|SM-A376W|SM-A405FM|SM-A405FN|SM-A405S|SM-A415F|SM-A4260|SM-A426B|SM-A426N|SM-A426U|SM-A426U1|SM-A505F|SM-A505FM|SM-A505FN|SM-A505G|SM-A505GN|SM-A505GT|SM-A505N|SM-A505U|SM-A505U1|SM-A505W|SM-A505YN|SM-A5070|SM-A507FN|SM-A515F|SM-A515U|SM-A515U1|SM-A515W|SM-A515X|SM-A5160|SM-A516B|SM-A516N|SM-A516U|SM-A516U1|SM-A516V|SM-A525F|SM-A525M|SM-A5260|SM-A526B|SM-A526N|SM-A526U|SM-A526U1|SM-A526W|SM-A528B|SM-A528N|SM-A5360|SM-A536B|SM-A536E|SM-A536N|SM-A536U|SM-A536U1|SM-A536V|SM-A536W|SM-A5460|SM-A546B|SM-A546E|SM-A546S|SM-A546U|SM-A546U1|SM-A546V|SM-A546W|SM-A5560|SM-A556B|SM-A556E|SM-A556S|SM-A5660|SM-A566B|SM-A566E|SM-A566S|SM-A566U1|SM-A5760|SM-A576B|SM-A576Q|SM-A576U1|SM-A576W|SM-A576Z|SM-A6060|SM-A606F|SM-A606Y|SM-A7050|SM-A705F|SM-A705FN|SM-A705GM|SM-A705MN|SM-A705U|SM-A705U1|SM-A705W|SM-A705YN|SM-A7070|SM-A707F|SM-A715F|SM-A715W|SM-A715X|SM-A7160|SM-A716B|SM-A716U|SM-A716U1|SM-A716V|SM-A725F|SM-A725M|SM-A736B|SM-A8050|SM-A805F|SM-A805N|SM-A826S|SM-A9080|SM-A908B|SM-A908N|SM-C5560|SM-E025F|SM-E045F|SM-E055F|SM-E066B|SM-E075F|SM-E076B|SM-E085F|SM-E135F|SM-E145F|SM-E146B|SM-E156B|SM-E166P|SM-E176B|SM-E176E|SM-E225F|SM-E236B|SM-E346B|SM-E366B|SM-E426B|SM-E476B|SM-E5260|SM-E546B|SM-E556B|SM-E566B|SM-E625F|SM-F127G|SM-F415F|SM-F7000|SM-F700F|SM-F700N|SM-F700U|SM-F700U1|SM-F700W|SM-F7070|SM-F707B|SM-F707N|SM-F707U|SM-F707U1|SM-F707W|SM-F7110|SM-F711B|SM-F711N|SM-F711U|SM-F711U1|SM-F711W|SM-F7210|SM-F721B|SM-F721C|SM-F721N|SM-F721U|SM-F721U1|SM-F721W|SM-F7310|SM-F731B|SM-F731N|SM-F731Q|SM-F731U|SM-F731U1|SM-F731W|SM-F7410|SM-F741B|SM-F741N|SM-F741Q|SM-F741U|SM-F741U1|SM-F741W|SM-F7610|SM-F761B|SM-F761N|SM-F761U|SM-F761U1|SM-F7660|SM-F766B|SM-F766N|SM-F766Q|SM-F766U|SM-F766U1|SM-F766W|SM-F766Z|SM-F7760|SM-F776B|SM-F776C|SM-F776N|SM-F776Q|SM-F776U|SM-F776U1|SM-F776W|SM-F776Z|SM-F9000|SM-F900F|SM-F900U|SM-F900U1|SM-F900W|SM-F907B|SM-F907N|SM-F9160|SM-F916B|SM-F916N|SM-F916Q|SM-F916U|SM-F916U1|SM-F916W|SM-F9260|SM-F926B|SM-F926N|SM-F926U|SM-F926U1|SM-F926W|SM-F9360|SM-F936B|SM-F936N|SM-F936U|SM-F936U1|SM-F936W|SM-F9460|SM-F946B|SM-F946N|SM-F946Q|SM-F946U|SM-F946U1|SM-F946W|SM-F9560|SM-F956B|SM-F956N|SM-F956Q|SM-F956U|SM-F956U1|SM-F956W|SM-F958N|SM-F9660|SM-F966B|SM-F966N|SM-F966Q|SM-F966U|SM-F966U1|SM-F966W|SM-F966Z|SM-F9680|SM-F968B|SM-F968N|SM-F968U1|SM-F9710|SM-F971B|SM-F971C|SM-F971N|SM-F971Q|SM-F971U|SM-F971U1|SM-F971W|SM-F971Z|SM-F9760|SM-F976B|SM-F976C|SM-F976N|SM-F976Q|SM-F976U|SM-F976U1|SM-F976W|SM-F976Z|SM-G770F|SM-G770U1|SM-G780F|SM-G780G|SM-G7810|SM-G781B|SM-G781N|SM-G781U|SM-G781U1|SM-G781V|SM-G781W|SM-G9700|SM-G9708|SM-G970F|SM-G970N|SM-G970U|SM-G970U1|SM-G970W|SM-G9730|SM-G9738|SM-G973C|SM-G973F|SM-G973N|SM-G973U|SM-G973U1|SM-G973W|SM-G9750|SM-G9758|SM-G975F|SM-G975N|SM-G975U|SM-G975U1|SM-G975W|SM-G977B|SM-G977N|SM-G977P|SM-G977T|SM-G977U|SM-G980F|SM-G9810|SM-G981B|SM-G981N|SM-G981U|SM-G981U1|SM-G981V|SM-G981W|SM-G985F|SM-G9860|SM-G986B|SM-G986N|SM-G986U|SM-G986U1|SM-G986W|SM-G9880|SM-G988B|SM-G988N|SM-G988Q|SM-G988U|SM-G988U1|SM-G988W|SM-G9900|SM-G990B|SM-G990B2|SM-G990E|SM-G990U|SM-G990U1|SM-G990U2|SM-G990U3|SM-G990W|SM-G990W2|SM-G9910|SM-G991B|SM-G991N|SM-G991U|SM-G991U1|SM-G991W|SM-G9960|SM-G996B|SM-G996N|SM-G996U|SM-G996U1|SM-G996W|SM-G9980|SM-G998B|SM-G998N|SM-G998U|SM-G998U1|SM-G998W|SM-M013F|SM-M015F|SM-M015G|SM-M022F|SM-M022G|SM-M022M|SM-M025F|SM-M045F|SM-M055F|SM-M066B|SM-M075F|SM-M076B|SM-M085F|SM-M105F|SM-M105G|SM-M105M|SM-M105Y|SM-M107F|SM-M115F|SM-M115M|SM-M127F|SM-M127G|SM-M127N|SM-M135F|SM-M135FU|SM-M135M|SM-M136B|SM-M145F|SM-M146B|SM-M156B|SM-M166P|SM-M176B|SM-M205F|SM-M205FN|SM-M205G|SM-M205M|SM-M205N|SM-M215F|SM-M215G|SM-M225FV|SM-M236B|SM-M236Q|SM-M305F|SM-M305M|SM-M3070|SM-M307F|SM-M307FN|SM-M315F|SM-M317F|SM-M325F|SM-M325FV|SM-M326B|SM-M336B|SM-M336BU|SM-M346B|SM-M346B1|SM-M346B2|SM-M356B|SM-M366B|SM-M405F|SM-M426B|SM-M476B|SM-M515F|SM-M526B|SM-M526BR|SM-M536B|SM-M536S|SM-M546B|SM-M556B|SM-M556E|SM-M558B|SM-M566B|SM-M625F|SM-N770F|SM-N770X|SM-N9600|SM-N9608|SM-N960F|SM-N960N|SM-N960U|SM-N960U1|SM-N960W|SM-N9700|SM-N970F|SM-N970U|SM-N970U1|SM-N970W|SM-N971N|SM-N9750|SM-N975C|SM-N975F|SM-N975U|SM-N975U1|SM-N975W|SM-N9760|SM-N976B|SM-N976N|SM-N976Q|SM-N976U|SM-N976V|SM-N980F|SM-N9810|SM-N981B|SM-N981N|SM-N981U|SM-N981U1|SM-N981W|SM-N985F|SM-N9860|SM-N986B|SM-N986N|SM-N986U|SM-N986U1|SM-N986W|SM-S102DL|SM-S111DL|SM-S115DL|SM-S124DL|SM-S127DL|SM-S134DL|SM-S136DL|SM-S146VL|SM-S156V|SM-S166V|SM-S176V|SM-S205DL|SM-S215DL|SM-S236DL|SM-S237VL|SM-S256VL|SM-S266V|SM-S276V|SM-S326DL|SM-S356V|SM-S366V|SM-S376V|SM-S426DL|SM-S506DL|SM-S515DL|SM-S536DL|SM-S546VL|SM-S7110|SM-S711B|SM-S711N|SM-S711U|SM-S711U1|SM-S711W|SM-S7210|SM-S721B|SM-S721N|SM-S721Q|SM-S721U|SM-S721U1|SM-S721W|SM-S731B|SM-S731N|SM-S731U|SM-S731U1|SM-S731W|SM-S741B|SM-S741N|SM-S741U|SM-S741U1|SM-S741W|SM-S9010|SM-S901B|SM-S901E|SM-S901N|SM-S901U|SM-S901U1|SM-S901W|SM-S9060|SM-S906B|SM-S906E|SM-S906N|SM-S906U|SM-S906U1|SM-S906W|SM-S9080|SM-S908B|SM-S908E|SM-S908N|SM-S908U|SM-S908U1|SM-S908W|SM-S9110|SM-S911B|SM-S911C|SM-S911N|SM-S911U|SM-S911U1|SM-S911W|SM-S9160|SM-S916B|SM-S916N|SM-S916U|SM-S916U1|SM-S916W|SM-S9180|SM-S918B|SM-S918N|SM-S918Q|SM-S918U|SM-S918U1|SM-S918W|SM-S9210|SM-S921B|SM-S921N|SM-S921Q|SM-S921U|SM-S921U1|SM-S921W|SM-S9260|SM-S926B|SM-S926N|SM-S926U|SM-S926U1|SM-S926W|SM-S9280|SM-S928B|SM-S928N|SM-S928Q|SM-S928U|SM-S928U1|SM-S928W|SM-S9310|SM-S931B|SM-S931N|SM-S931Q|SM-S931U|SM-S931U1|SM-S931W|SM-S931Z|SM-S9360|SM-S936B|SM-S936N|SM-S936U|SM-S936U1|SM-S936W|SM-S9370|SM-S937B|SM-S937N|SM-S937U|SM-S937U1|SM-S937W|SM-S9380|SM-S938B|SM-S938N|SM-S938Q|SM-S938U|SM-S938U1|SM-S938W|SM-S938Z|SM-S9420|SM-S942B|SM-S942C|SM-S942N|SM-S942Q|SM-S942U|SM-S942U1|SM-S942W|SM-S942Z|SM-S9470|SM-S947B|SM-S947C|SM-S947N|SM-S947Q|SM-S947U|SM-S947U1|SM-S947W|SM-S947Z|SM-S9480|SM-S948B|SM-S948C|SM-S948N|SM-S948Q|SM-S948U|SM-S948U1|SM-S948W|SM-S948Z".split("|");
const SAMSUNG_MODEL_ALIASES={
 "A13":["SM-A135F","SM-A137F","SM-A136B"],"GALAXY A13":["SM-A135F","SM-A137F","SM-A136B"],"A13 4G":["SM-A135F","SM-A137F"],"GALAXY A13 4G":["SM-A135F","SM-A137F"],"A13 5G":["SM-A136B"],"GALAXY A13 5G":["SM-A136B"],
 "A14":["SM-A145F","SM-A146B","SM-A146P","SM-A146U","SM-A146U1"],"GALAXY A14":["SM-A145F","SM-A146B","SM-A146P","SM-A146U","SM-A146U1"],"A14 5G":["SM-A146B","SM-A146P","SM-A146U","SM-A146U1"],
 "A15":["SM-A155F","SM-A155M","SM-A156B","SM-A156E","SM-A156U","SM-A156U1"],"GALAXY A15":["SM-A155F","SM-A155M","SM-A156B","SM-A156E","SM-A156U","SM-A156U1"],"A15 5G":["SM-A156B","SM-A156E","SM-A156U","SM-A156U1"],
 "A24":["SM-A245F"],"GALAXY A24":["SM-A245F"],"A25":["SM-A256B","SM-A256E","SM-A256U"],"GALAXY A25":["SM-A256B","SM-A256E","SM-A256U"],
 "A34":["SM-A346B","SM-A346E","SM-A346M","SM-A346N"],"GALAXY A34":["SM-A346B","SM-A346E","SM-A346M","SM-A346N"],"A34 5G":["SM-A346B","SM-A346E","SM-A346M","SM-A346N"],
 "A35":["SM-A356B","SM-A356E","SM-A356U","SM-A356U1"],"GALAXY A35":["SM-A356B","SM-A356E","SM-A356U","SM-A356U1"],"A35 5G":["SM-A356B","SM-A356E","SM-A356U","SM-A356U1"],
 "A54":["SM-A546B","SM-A546E","SM-A546U","SM-A546U1","SM-A546W","SM-A5460","SM-A546V","SM-A546S","SM-S546VL"],"GALAXY A54":["SM-A546B","SM-A546E","SM-A546U","SM-A546U1","SM-A546W","SM-A5460","SM-A546V","SM-A546S","SM-S546VL"],"A54 5G":["SM-A546B","SM-A546E","SM-A546U","SM-A546U1","SM-A546W","SM-A5460","SM-A546V","SM-A546S","SM-S546VL"],"GALAXY A54 5G":["SM-A546B","SM-A546E","SM-A546U","SM-A546U1","SM-A546W","SM-A5460","SM-A546V","SM-A546S","SM-S546VL"],
 "A55":["SM-A556B","SM-A556E","SM-A5560","SM-A556U"],"GALAXY A55":["SM-A556B","SM-A556E","SM-A5560","SM-A556U"],"A55 5G":["SM-A556B","SM-A556E","SM-A5560","SM-A556U"],
 "A56":["SM-A566B","SM-A566E","SM-A566U","SM-A566U1","SM-A566W"],"GALAXY A56":["SM-A566B","SM-A566E","SM-A566U","SM-A566U1","SM-A566W"],"A56 5G":["SM-A566B","SM-A566E","SM-A566U","SM-A566U1","SM-A566W"],
 "S21":["SM-G991B","SM-G991U","SM-G991U1","SM-G991W","SM-G991N"],"GALAXY S21":["SM-G991B","SM-G991U","SM-G991U1","SM-G991W","SM-G991N"],
 "S21 ULTRA":["SM-G998B","SM-G998U","SM-G998U1","SM-G998W","SM-G998N"],"GALAXY S21 ULTRA":["SM-G998B","SM-G998U","SM-G998U1","SM-G998W","SM-G998N"],
 "S22":["SM-S901B","SM-S901U","SM-S901U1","SM-S901W","SM-S901N"],"GALAXY S22":["SM-S901B","SM-S901U","SM-S901U1","SM-S901W","SM-S901N"],
 "S22 ULTRA":["SM-S908B","SM-S908U","SM-S908U1","SM-S908W","SM-S908N"],"GALAXY S22 ULTRA":["SM-S908B","SM-S908U","SM-S908U1","SM-S908W","SM-S908N"],
 "S23":["SM-S911B","SM-S911U","SM-S911U1","SM-S911W","SM-S911N"],"GALAXY S23":["SM-S911B","SM-S911U","SM-S911U1","SM-S911W","SM-S911N"],
 "S23 ULTRA":["SM-S918B","SM-S918U","SM-S918U1","SM-S918W","SM-S918N"],"GALAXY S23 ULTRA":["SM-S918B","SM-S918U","SM-S918U1","SM-S918W","SM-S918N"],
 "S24":["SM-S921B","SM-S921U","SM-S921U1","SM-S921W","SM-S921N"],"GALAXY S24":["SM-S921B","SM-S921U","SM-S921U1","SM-S921W","SM-S921N"],
 "S24 ULTRA":["SM-S928B","SM-S928U","SM-S928U1","SM-S928W","SM-S928N"],"GALAXY S24 ULTRA":["SM-S928B","SM-S928U","SM-S928U1","SM-S928W","SM-S928N"],
 "S25":["SM-S931B","SM-S931U","SM-S931U1","SM-S931W","SM-S931N"],"GALAXY S25":["SM-S931B","SM-S931U","SM-S931U1","SM-S931W","SM-S931N"],
 "S25 ULTRA":["SM-S938B","SM-S938U","SM-S938U1","SM-S938W","SM-S938N"],"GALAXY S25 ULTRA":["SM-S938B","SM-S938U","SM-S938U1","SM-S938W","SM-S938N"]
};
function getSamsungModelSuggestions(query){const q=String(query||"").trim().toUpperCase().replace(/^SAMSUNG\s+/,"").replace(/^GALAXY\s+/,"").replace(/\s+/g,"");const modelPart=q.startsWith("SM-")?q.slice(3):q;if(modelPart.length<2)return [];const prefix="SM-"+modelPart;return SAMSUNG_MODEL_CODE_CATALOG.filter(code=>code.startsWith(prefix)).slice(0,20);}
function resolveSamsungModelCodes(query){const q=String(query||"").trim().toUpperCase().replace(/^SAMSUNG\s+/,"").replace(/^GALAXY\s+/,"").replace(/\s+/g,"");const alias=SAMSUNG_MODEL_ALIASES[q]||SAMSUNG_MODEL_ALIASES["GALAXY "+q]||[];if(alias.length)return alias;const code=q.startsWith("SM-")?q:/^[A-Z]\d/.test(q)?"SM-"+q:"";if(/^SM-[A-Z0-9]{5,}$/.test(code))return [code];return [];}
document.addEventListener("input",e=>{if(e.target.id!=="samsungModelCode")return;const list=$("#samsungModelSuggestions");if(!list)return;const query=e.target.value.trim().toUpperCase();const matches=getSamsungModelSuggestions(query);list.replaceChildren(...matches.map(code=>{const option=document.createElement("option");option.value=query.startsWith("SM-")?code:code.slice(3);option.label=code;return option;}));});
document.addEventListener("submit",async e=>{if(e.target.id!=="samsungCscSearchForm")return;e.preventDefault();const query=$("#samsungModelCode")?.value||"",csc=$("#samsungCscCode")?.value||"TUR",codes=resolveSamsungModelCodes(query);const submit=e.target.querySelector('button[type="submit"]');if(!codes.length){toast("Model kodu bulunamadı. Önerilerden tam varyantı seçin. Örnek: A135F.");return;}if(submit){submit.disabled=true;submit.textContent="CSC aranıyor...";}let total=0,errors=[];try{for(let i=0;i<codes.length;i++){try{total+=await fetchSamFwCatalog(codes[i],i>0,query.toUpperCase(),csc);}catch(err){errors.push(codes[i]+": "+err.message);}}if(total){renderLiveArchive();toast(csc+" CSC için "+total+" firmware kaydı listelendi.");}else toast(errors[0]||"Bu CSC için firmware bulunamadı.");}finally{if(submit){submit.disabled=false;submit.textContent="Seçilen CSC için ara";}}});
document.addEventListener("input",e=>{if(e.target.id==="archiveModelSearch"){modelSearch=e.target.value;modelVisibleLimit=48;const pos=e.target.selectionStart;renderLiveArchive();const next=$("#archiveModelSearch");next?.focus();next?.setSelectionRange(pos,pos);}});
document.addEventListener("click",e=>{if(e.target.closest("[data-load-more-models]")){modelVisibleLimit+=48;renderLiveArchive();}});
document.addEventListener("click",e=>{
 const report=e.target.closest("[data-report-model]");
 if(!report)return;
 const modal=$("#modal");
 if(!modal)return;
 modal.dataset.locked="true";
 $("#modalClose").hidden=false;
 $("#modalTitle").textContent="Hatalı bağlantı bildir";
 $("#modalBody").innerHTML='<form id="archiveModelReportForm" class="archive-report-form"><p><strong>'+archiveEsc(report.dataset.reportBrand)+' '+archiveEsc(report.dataset.reportModel)+'</strong> için bildirim gönderiyorsunuz.</p><label class="field"><span>Bildirim nedeni</span><select name="reason" required><option value="Kırık veya açılmayan bağlantı">Kırık veya açılmayan bağlantı</option><option value="Yanlış modele ait yazılım">Yanlış modele ait yazılım</option><option value="Yanlış sürüm veya bölge">Yanlış sürüm veya bölge</option><option value="Diğer">Diğer</option></select></label><label class="field"><span>Ek açıklama (isteğe bağlı)</span><textarea name="details" rows="3" maxlength="1200" placeholder="Sorunu kısaca açıklayın..."></textarea></label><button class="button button-primary" type="submit" style="width:100%">Bildirimi gönder</button></form>';
 modal.classList.add("open");
 $("#archiveModelReportForm").dataset.brand=report.dataset.reportBrand;
 $("#archiveModelReportForm").dataset.model=report.dataset.reportModel;
});
document.addEventListener("submit",async e=>{
 const form=e.target.closest("#archiveModelReportForm");
 if(!form)return;
 e.preventDefault();
 const submit=form.querySelector('button[type="submit"]');
 if(submit){submit.disabled=true;submit.textContent="Gönderiliyor...";}
 const data=new FormData(form);
 try{
  const result=await UzmantechAPI.archiveLinkReport({brand:form.dataset.brand,model:form.dataset.model,reason:data.get("reason"),details:data.get("details"),page_url:location.href});
  $("#modal").classList.remove("open");
  toast(result.message||"Bildiriminiz alındı.");
 }catch(err){
  toast(err.message||"Bildirim gönderilemedi.");
  if(/giriş|oturum|üyelik/i.test(err.message||"")){ $("#modal").classList.remove("open");showLogin(); }
 }finally{if(submit){submit.disabled=false;submit.textContent="Bildirimi gönder";}}
});
document.addEventListener("click",async e=>{
 const device=e.target.closest("[data-device-model]");
 if(device){selectedDevice=device.dataset.deviceModel;selectedFolder=null;selectedFile=null;if(normBrand(selectedBrand)==="Samsung"&&/^SM-[A-Z0-9]+$/i.test(selectedDevice)){try{await fetchSamFwCatalog(selectedDevice,false);}catch(err){toast(err.message||"SamFrew listesi yüklenemedi.");}}renderLiveArchive();return;}
 const folder=e.target.closest("[data-archive-folder]");if(folder){selectedFolder=folder.dataset.archiveFolder;renderLiveArchive();return;}
 if(e.target.id==="archiveBackFolder"){selectedFolder=null;selectedFile=null;renderLiveArchive();return;}
 const fileCard=e.target.closest("[data-archive-file]");if(fileCard){selectedFile=fileCard.dataset.archiveFile;renderLiveArchive();if(!archiveHasDownloadAccess)showPackageRequired();return;}
 if(e.target.id==="archiveBackFile"){selectedFile=null;renderLiveArchive();return;}
 if(e.target.id==="archiveBackDevices"){selectedDevice=null;location.href="models.html?brand="+encodeURIComponent(selectedBrand||"");return;}
 const localSamsungBtn=e.target.closest("[data-samsung-local-download]");
 if(localSamsungBtn){const file=archiveItems.find(x=>String(x.id)===localSamsungBtn.dataset.samsungLocalDownload);if(file)downloadSamsungLocalHelper(file);else toast("Firmware kaydı bulunamadı.");return;}
 const btn=e.target.closest("[data-archive-download]");if(!btn)return;
 const id=btn.dataset.archiveDownload;btn.disabled=true;const tab=window.open("about:blank","_blank");
 try{const result=await UzmantechAPI.archiveFileDownload(id);if(tab)tab.location=result.url;else window.location.href=result.url;}
 catch(err){if(tab)tab.close();if(err?.code==="PACKAGE_REQUIRED"||/paket/i.test(err.message||""))showPackageRequired();else{toast(err.message||"İndirme bağlantısı alınamadı.");if(/giriş|üyelik/i.test(err.message||""))showLogin();}}
 finally{btn.disabled=false;}
});
if($("#archiveModelsPage")){if(!selectedBrand||!MODEL_CATALOG[selectedBrand]){location.replace("archive.html");}else{const label=$("#archiveModelBrandLabel");if(label)label.textContent=selectedBrand.toLocaleUpperCase("tr-TR")+" MODEL KATALOĞU";const title=$("#archiveModelPageTitle");if(title)title.textContent=selectedBrand+" Cihaz Modelleri";}}
function showPackageRequired(){
 document.body.classList.add("archive-download-gated");
 $("#modal").dataset.locked="true";
 $("#modalClose").hidden=true;
 $("#modalTitle").textContent="Dosya Arşivi";
 $("#modalBody").innerHTML=`<section class="archive-vault-gate" aria-labelledby="archiveVaultTitle">
  <div class="archive-vault-backdrop" aria-hidden="true"></div>
  <header class="archive-vault-header"><div class="archive-vault-brand"><span class="archive-vault-brand-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14M5 8a2 2 0 1 0 0-4h14a2 2 0 1 0 0 4M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8m-9 4h4"/></svg></span><strong>Dosya Arşivi</strong></div><span class="archive-vault-status"><i></i>KİLİTLİ ERİŞİM</span></header>
  <div class="archive-vault-content">
   <div class="archive-vault-lock" aria-hidden="true"><div class="archive-vault-lock-halo"></div><div class="archive-vault-lock-core"><svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="vaultShackle" x1="14" y1="6" x2="34" y2="22"><stop offset="0" stop-color="#FDE68A"/><stop offset=".5" stop-color="#F59E0B"/><stop offset="1" stop-color="#B45309"/></linearGradient><linearGradient id="vaultBody" x1="10" y1="20" x2="38" y2="42"><stop offset="0" stop-color="#FBBF24"/><stop offset=".55" stop-color="#F59E0B"/><stop offset="1" stop-color="#B45309"/></linearGradient></defs><path d="M16 21V15a8 8 0 1 1 16 0v6" stroke="url(#vaultShackle)" stroke-width="3.8" stroke-linecap="round"/><rect x="11" y="20" width="26" height="21" rx="5" fill="url(#vaultBody)"/><rect x="12" y="21" width="24" height="2" rx="1" fill="#FEF3C7" fill-opacity=".55"/><circle cx="24" cy="28.5" r="2.6" fill="#090A0F"/><path d="M24 30v4.5" stroke="#090A0F" stroke-width="2.6" stroke-linecap="round"/></svg></div></div>
   <span class="archive-vault-eyebrow">UZMANTOOL DOSYA ARŞİVİ</span>
   <h3 id="archiveVaultTitle">İndirme için paket gerekli</h3>
   <p class="archive-vault-copy">Dosyaları görüntüleyebilirsiniz. İndirme bağlantısını açmak için aktif ve yönetici tarafından onaylanmış bir üyelik paketine ihtiyacınız var.</p>
   <a class="archive-vault-cta" id="archivePackageContinue" href="paketler.html"><span>Paketleri Görüntüle</span><b aria-hidden="true">→</b></a>
   <div class="archive-vault-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.6-4A12 12 0 0 1 12 3a12 12 0 0 1-8.6 3A12 12 0 0 0 3 9c0 5.6 3.8 10.3 9 11.6 5.2-1.3 9-6 9-11.6 0-1-.1-2-.4-3Z"/></svg><span>Satın alma işleminiz yönetici tarafından onaylandığında erişiminiz açılır.</span></div>
  </div>
  <footer class="archive-vault-footer"><span>UZMANTOOL • SECURE FILE VAULT</span><b>VIP ACCESS</b></footer>
 </section>`;
 $("#modal").classList.add("open");
}
function syncArchiveHeader(user){
 const auth=$("#headerAuth");if(!auth)return;
 if(user){
  const name=String(user.username||user.email||"Kullanıcı").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const role=user.role==="admin"?"Yönetici":user.role==="member"?"Premium Üye":"Üye";
  auth.innerHTML='<div class="profile-menu-wrap"><button class="top-profile logged-in-profile" type="button" id="profileBtn" title="Kullanıcı menüsü" aria-haspopup="true" aria-expanded="false" aria-controls="profileDropdown"><span class="avatar"><svg viewBox="0 0 24 24"><use href="#i-user"/></svg></span><span class="top-account"><b>'+name+'</b><small>'+role+'</small></span><svg class="top-chevron" viewBox="0 0 24 24"><use href="#i-chevron"/></svg></button><div class="profile-dropdown" id="profileDropdown" hidden><button type="button" data-archive-profile-action="account"><span>Hesabım</span></button>'+(user.role==="admin"?'<button type="button" data-archive-profile-action="management"><span>Yönetim</span></button>':'')+'<div class="profile-language-row"><label for="languageSelect"><span>🌐</span><span>Dil Seçimi</span></label><select id="languageSelect" aria-label="Dil seçimi"><option value="tr">🇹🇷 Türkçe</option><option value="en">🇬🇧 English</option></select></div><button type="button" data-archive-profile-action="logout"><span>Çıkış</span></button></div></div>';
 }else{
  auth.innerHTML='<div class="profile-menu-wrap"><button class="top-profile logged-in-profile guest-profile" type="button" id="profileBtn" aria-haspopup="true" aria-expanded="false" aria-controls="profileDropdown"><span class="avatar"><svg viewBox="0 0 24 24"><use href="#i-user"/></svg></span><span class="top-account"><b>Misafir</b><small>Portal Ziyaretçisi</small></span><svg class="top-chevron" viewBox="0 0 24 24"><use href="#i-chevron"/></svg></button><div class="profile-dropdown" id="profileDropdown" hidden><div class="profile-language-row"><label for="languageSelect"><span>🌐</span><span>Dil Seçimi</span></label><select id="languageSelect" aria-label="Dil seçimi"><option value="tr">🇹🇷 Türkçe</option><option value="en">🇬🇧 English</option></select></div><button type="button" data-open="login">Giriş Yap</button><a class="profile-menu-link" href="kayit.html">Üye Ol</a></div></div>';
 }
 const languageSelect=$("#profileDropdown #languageSelect");
 if(languageSelect){let saved="tr";try{saved=localStorage.getItem("uzmantech_portal_language")||"tr";}catch{}languageSelect.value=saved;}
}
function applyLockedArchivePreview(){
 document.querySelectorAll(".archive-global-search,.archive-brand-catalog-head,.archive-brand-search").forEach(el=>{el.hidden=true;el.style.setProperty("display","none","important");});
}
async function enforceArchiveLicense(){
 archiveCurrentUser=null;archiveHasDownloadAccess=false;
 const gate=$("#archiveLicenseGate"),stage=$(".archive-stage");
 if(stage)stage.hidden=true;

 // Oturum kontrolü sadece session isteğine bağlıdır.
 // Arşiv verisi yükleme hatası kullanıcıyı Misafir durumuna düşürmemelidir.
 let user=null,lastSessionError=null;
 for(let attempt=0;attempt<3;attempt++){
  try{
   const result=await UzmantechAPI.session();
   if(result?.user){user=result.user;break;}
   lastSessionError=new Error("Oturum bilgisi sunucudan alınamadı.");
  }catch(error){lastSessionError=error;}
  if(attempt<2)await new Promise(resolve=>setTimeout(resolve,350*(attempt+1)));
 }
 if(!user){
  // Dosya arşivi herkese açık: misafir kullanıcılar da katalog ve dosya listesini görebilir.
  syncArchiveHeader(null);
  document.body.classList.remove("archive-preview-locked");
  document.body.classList.add("archive-authorized","archive-public");
  if(stage)stage.hidden=false;
  if(gate)gate.hidden=true;
  try {
   await loadLiveArchive();
  } catch(error) {
   console.error("Herkese açık arşiv verileri yüklenemedi:",error);
   const grid=$("#archiveLiveGrid");
   const detail=String(error?.message||error||"Bilinmeyen hata").slice(0,240);
   if(grid)grid.innerHTML='<div class="archive-live-empty">Model kataloğu oluşturulamadı: '+archiveEsc(detail)+'</div>';
  }
  return;
 }

 // İndirme yetkisi: yönetici veya ücretli plan sahibi.
 archiveCurrentUser=user;
 const paidArchivePlans=new Set(["trial_7","weekly","monthly","half_year","annual","365","full_365"]);
 archiveHasDownloadAccess=String(user.role||"").toLowerCase()==="admin"||paidArchivePlans.has(String(user.license_plan||"").toLowerCase());
 // Oturum doğrulandı. Yönetici kimliği veri yükleme sürecinden bağımsız korunur.
 syncArchiveHeader(user);
 // Oturum açmış ücretsiz üyeler de katalog ve dosya listesini görüntüleyebilir.
 // Paket kontrolü indirme bağlantısı oluşturulurken sunucu tarafında uygulanır.


 document.body.classList.remove("archive-preview-locked");
 document.body.classList.add("archive-authorized");
 if(stage)stage.hidden=false;
 if(gate)gate.hidden=true;

 // Model/arşiv API hatası yalnızca yükleme mesajı üretir; oturumu kapatmaz.
 try{
  await loadLiveArchive();
 }catch(error){
  console.error("Arşiv verileri yüklenemedi:",error);
  const grid=$("#archiveLiveGrid");
  const detail=String(error?.message||error||"Bilinmeyen hata").slice(0,240);
  if(grid)grid.innerHTML='<div class="archive-live-empty">Model kataloğu oluşturulamadı: '+archiveEsc(detail)+'</div>';
 }
}
enforceArchiveLicense();
document.addEventListener("click",e=>{const b=e.target.closest(".site-mobile-nav-toggle");if(!b)return;const nav=document.querySelector(".site-global-nav");const open=nav?.classList.toggle("is-open")||false;b.setAttribute("aria-expanded",String(open));});
})();