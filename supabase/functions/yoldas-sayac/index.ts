// Yoldaş'ın günlük açılış sayacı. POST {"is":"say"} bir artırır; POST {"is":"rapor"} yalnızca yöneticiye son 30 günü verir.
// Kişi, cihaz ya da IP bilgisi okunmaz ve saklanmaz.
const URL_ = Deno.env.get("SUPABASE_URL")!;
const KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ORIGINS = new Set(["https://uzmantool.com.tr", "https://www.uzmantool.com.tr"]);

function reply(req: Request, status: number, body: unknown): Response {
  const origin = req.headers.get("origin") ?? "";
  const h: Record<string, string> = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", Vary: "Origin" };
  if (ORIGINS.has(origin)) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Headers"] = "authorization, apikey, content-type";
    h["Access-Control-Allow-Methods"] = "POST, OPTIONS";
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers: h });
}

function db(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(URL_ + "/rest/v1/" + path, { ...init, headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" } });
}

/** Oturumu sitenin kendi servisi doğrular; burada ayrı bir giriş yoktur. */
async function admin(req: Request): Promise<boolean> {
  const auth = req.headers.get("authorization") ?? "", key = req.headers.get("apikey") ?? "";
  if (!auth.startsWith("Bearer ") || !key || auth === "Bearer " + key) return false;
  const r = await fetch(URL_ + "/functions/v1/portal-api", {
    method: "POST", headers: { apikey: key, Authorization: auth, "Content-Type": "application/json" }, body: JSON.stringify({ action: "session" }),
  });
  if (!r.ok) return false;
  const d = await r.json().catch(() => null);
  return d?.success !== false && d?.user?.role === "admin";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return reply(req, 204, null);
  if (req.method !== "POST") return reply(req, 405, { success: false });
  try {
    const body = await req.json().catch(() => ({}));
    if (body?.is === "say") {
      const r = await db("rpc/yoldas_say", { method: "POST", body: "{}" });
      return reply(req, r.ok ? 200 : 502, { success: r.ok });
    }
    if (body?.is === "rapor") {
      if (!await admin(req)) return reply(req, 403, { success: false, message: "Yönetici girişi gerekli." });
      const r = await db("yoldas_gunluk?select=gun,adet&order=gun.desc&limit=30");
      if (!r.ok) return reply(req, 502, { success: false, message: "Sayaç okunamadı." });
      return reply(req, 200, { success: true, gunler: await r.json() });
    }
    return reply(req, 400, { success: false });
  } catch (e) {
    console.error("yoldas-sayac", e instanceof Error ? e.message : "hata");
    return reply(req, 500, { success: false });
  }
});
