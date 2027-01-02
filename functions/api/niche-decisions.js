export async function onRequestGet() {
  const upstream = await fetch("https://5kmvp-ai-growth-engine.moobechikanda20.workers.dev/api/v1/public/niche-decisions", {
    headers: { "Accept": "application/json" }
  });
  const headers = new Headers(upstream.headers);
  headers.set("Cache-Control", "public, max-age=300, stale-while-revalidate=600");
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(upstream.body, { status: upstream.status, headers });
}
