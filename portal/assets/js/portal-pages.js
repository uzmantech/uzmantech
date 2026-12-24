(()=>{const $=s=>document.querySelector(s);const main=$(".dash-content");if(!main)return;
const layout=$(".dash-layout"),download=$("#download"),account=$("#accountPage");
const primary=$(".dash-primary"),license=$("#license"),support=$("#support"),announcements=$("#announcements"),premium=$("#premium"),packages=$("#packages"),welcome=$(".welcome-card");
const make=(id,title,sub)=>{const el=document.createElement("section");el.className="portal-page";el.dataset.pageView=id;el.innerHTML='<div class="portal-page-heading"><span class="eyebrow">UZMANTOOL PORTAL</span><h1>'+title+'</h1><p>'+sub+'</p></div>';const footer=main.querySelector(".dash-footer");if(footer)main.insertBefore(el,footer);else main.appendChild(el);return el;};
const home=make("home","Ana Sayfa","Hesabınızın ve Uzmantool hizmetlerinin genel görünümü.");home.querySelector(".portal-page-heading")?.remove();home.prepend(layout);
const guide=main.querySelector(".portal-content-guide");if(guide)home.appendChild(guide);
const downloadPage=make("download","İndir","Uzmantool masaüstü uygulamasını indirin ve kurulum bilgilerine ulaşın.");if(download)downloadPage.appendChild(download);
const ann=make("announcements","Duyurular","Uzmantool ve Uzmantech ile ilgili önemli bilgilendirmeler.");if(announcements)ann.appendChild(announcements);
const help=make("help","Destek","Bağımsız destek merkezi.");
help.classList.add("help-center-page");
help.innerHTML='<div class="notice">Destek merkezine yönlendiriliyorsunuz...</div>';
const pages=[...main.querySelectorAll("[data-page-view]")];
function show(id,update=true){const key=pages.some(p=>p.dataset.pageView===id)?id:"home";pages.forEach(p=>{p.hidden=p.dataset.pageView!==key;p.style.display=p.hidden?"none":"";});document.body.classList.toggle("account-view",key==="account");document.querySelectorAll(".dash-nav [data-page],.activation-site-header [data-page]").forEach(a=>a.classList.toggle("active",a.dataset.page===key));try{sessionStorage.setItem("uzmantech_portal_active_page",key);}catch{}if(update){history.replaceState(null,"",location.pathname+location.search);}window.scrollTo({top:0,behavior:"instant"});}
document.addEventListener("click",e=>{const a=e.target.closest("[data-page]");if(!a)return;e.preventDefault();show(a.dataset.page);});
document.addEventListener("portal:show-account",()=>show("account"));
document.addEventListener("click",e=>{if(e.target.closest("#activationAccountLink"))document.dispatchEvent(new CustomEvent("portal:show-account"));});
document.addEventListener("click",function(e){
  if(e.target.closest("#licenseActivateBtn")){
    const input=document.getElementById("licenseKeyInput");
    const note=document.getElementById("activationNote");
    if(!input||!note)return;
    if(!input.value.trim()){note.textContent="Lütfen lisans anahtarınızı girin.";input.focus();return;}
    note.textContent="Lisans anahtarı doğrulama servisi henüz portala bağlanmadı. Mevcut lisans işlemleri için hesabınıza giriş yapabilirsiniz.";
  }
});
window.UzmantoolPages={show};
const forceHome=new URLSearchParams(location.search).get("view")==="home";let initialPage="home";if(forceHome){try{sessionStorage.removeItem("uzmantech_portal_active_page");}catch{}initialPage="home";}else{try{initialPage=location.hash.slice(1)||sessionStorage.getItem("uzmantech_portal_active_page")||"home";}catch{initialPage=location.hash.slice(1)||"home";}}
show(initialPage,false);
if(initialPage==="account") document.dispatchEvent(new CustomEvent("portal:show-account"));
window.addEventListener("hashchange",()=>{
 const target=location.hash.slice(1)||"home";
 show(target,false);
 if(target==="account") document.dispatchEvent(new CustomEvent("portal:show-account"));
});
})();