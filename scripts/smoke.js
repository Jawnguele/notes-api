// Calls every route on a running server and checks the status code.
// Usage: npm run dev in one terminal, npm run smoke in another.
const base = process.env.API_URL || "http://localhost:4000";
let failed = 0;

async function check(label, expected, path, options = {}) {
  const res = await fetch(base + path, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const text = await res.text();
  const ok = res.status === expected;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${res.status} (wanted ${expected}) ${label}`);
  return text ? JSON.parse(text) : null;
}
const send = (method, body) => ({ method, body: JSON.stringify(body) });

await check("GET /notes", 200, "/notes");
const pinned = await check("GET /notes?pinned=true", 200, "/notes?pinned=true");
if (!pinned.every((n) => n.pinned)) {
  failed++;
  console.log("FAIL pinned filter let an unpinned note through");
}
await check("POST /notes short title", 400, "/notes", send("POST", { title: "ab" }));
const made = await check("POST /notes", 201, "/notes", send("POST", { title: "Smoke test" }));
await check("GET /notes/:id", 200, `/notes/${made.id}`);
await check("PATCH /notes/:id", 200, `/notes/${made.id}`, send("PATCH", { pinned: true }));
await check("DELETE /notes/:id", 204, `/notes/${made.id}`, { method: "DELETE" });
await check("GET deleted note", 404, `/notes/${made.id}`);
await check("PATCH unknown id", 404, "/notes/9999", send("PATCH", { pinned: true }));
await check("DELETE unknown id", 404, "/notes/9999", { method: "DELETE" });

const stats = await check("GET /stats", 200, "/stats");
if (!(stats.total > 0)) failed++;
await check("GET /nothing", 404, "/nothing");

console.log(failed ? `${failed} failed` : "All routes answered as expected");
process.exit(failed ? 1 : 0);
