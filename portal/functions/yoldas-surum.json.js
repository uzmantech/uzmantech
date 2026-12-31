const COUNTER = "https://iutehccebzqnhqkevawz.supabase.co/functions/v1/yoldas-sayac";

// Yoldaş uygulaması bu dosyaya günde bir kez bakar. İstek sayılır, kim olduğu tutulmaz.
// Sayaç çalışmasa bile sürüm dosyası olduğu gibi verilir.
export async function onRequest(context) {
  const { request, next, waitUntil } = context;
  const response = await next();
  const agent = request.headers.get("User-Agent") || "";
  if (request.method === "GET" && agent.startsWith("Yoldas/") && response.ok) {
    waitUntil(fetch(COUNTER, { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"is":"say"}' }).catch(() => {}));
  }
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "no-store"); // her cihazın isteği buraya ulaşsın
  return new Response(response.body, { status: response.status, headers });
}
