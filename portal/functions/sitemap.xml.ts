interface Env {}
interface Context { request: Request; env: Env }
const xml=(v:unknown)=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
export async function onRequest():Promise<Response>{
 const fixed=["/","/archive.html","/models.html","/imei-araclari.html","/cam-uyumluluk.html","/mediatek-temp-root.html","/engineer-roms.html","/yazilimci-tv.html","/paketler.html","/hakkimizda.html","/destek.html","/gizlilik-politikasi.html","/kullanim-sartlari.html"];
 const urls=fixed.map(path=>'<url><loc>https://uzmantool.com.tr'+path+'</loc><changefreq>weekly</changefreq><priority>'+(path==="/"?"1.0":"0.6")+'</priority></url>');
 const body='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join("")+'</urlset>';
 return new Response(body,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=300"}});
}
