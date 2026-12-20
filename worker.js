// Cloudflare Worker: NVIDIA API için CORS aracısı.
// Sadece NVIDIA sohbet adresine istek iletir ve yalnızca aşağıdaki siteden gelen tarayıcı isteklerine izin verir.
const ALLOW = "https://yuppi007.github.io";
const TARGET = "https://integrate.api.nvidia.com/v1/chat/completions";

export default {
  async fetch(req) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOW,
      "Access-Control-Allow-Headers": "authorization, content-type, accept",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("ok", { headers: cors });
    if (req.headers.get("Origin") !== ALLOW) return new Response("forbidden", { status: 403, headers: cors });

    const r = await fetch(TARGET, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "accept": "application/json",
        "authorization": req.headers.get("authorization") || "",
      },
      body: req.body,
    });
    return new Response(r.body, {
      status: r.status,
      headers: { ...cors, "content-type": r.headers.get("content-type") || "application/json" },
    });
  },
};
