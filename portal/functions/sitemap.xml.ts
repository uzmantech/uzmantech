interface Env {}
interface Context { request: Request; env: Env }

export async function onRequest(): Promise<Response> {
  // Keep the sitemap focused on public pages with substantive, indexable content.
  // Member-only archives, utility screens, and syndicated news URLs are excluded.
  const paths = [
    "/",
    "/rehberler.html",
    "/rehberler/cihaz-kimligi-servis-on-kontrolu.html",
    "/rehberler/adb-cihaz-algilama.html",
    "/rehberler/fastboot-cihaz-algilama.html",
    "/rehberler/firmware-dosya-secimi.html",
    "/rehberler/xiaomi-temproot-uyumluluk.html",
    "/rehberler/kirilmaz-cam-model-uyumlulugu.html",
    "/hakkimizda.html",
    "/destek.html",
    "/gizlilik-politikasi.html",
    "/kullanim-sartlari.html"
  ];

  const urls = paths.map((path) =>
    '<url><loc>https://uzmantool.com.tr' + path + '</loc></url>'
  );
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.join("") +
    '</urlset>';

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300"
    }
  });
}
