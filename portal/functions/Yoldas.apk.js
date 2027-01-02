// Yoldaş APK'sını GitHub'daki güncel sürümden alıp "Yoldas.apk" adıyla verir.
const KAYNAK = 'https://github.com/uzmantech/uzmantech/releases/download/v6.0.1/yoldas_v6.0.1.apk';

export async function onRequest({ request }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  const istek = new Headers();
  for (const ad of ['Range', 'If-Range']) if (request.headers.get(ad)) istek.set(ad, request.headers.get(ad));
  let r;
  try { r = await fetch(KAYNAK, { method: request.method, headers: istek }); } catch (e) { return Response.redirect(KAYNAK, 302); }
  if (r.status !== 200 && r.status !== 206 && r.status !== 416) return Response.redirect(KAYNAK, 302);
  const h = new Headers({
    'Content-Type': 'application/vnd.android.package-archive',
    'Content-Disposition': 'attachment; filename="Yoldas.apk"',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  for (const ad of ['Content-Length', 'Content-Range', 'Accept-Ranges', 'ETag', 'Last-Modified']) if (r.headers.get(ad)) h.set(ad, r.headers.get(ad));
  return new Response(r.body, { status: r.status, headers: h });
}