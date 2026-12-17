// Calls every route on a running server and checks the status code.
// Usage: npm run dev in one terminal, npm run smoke in another.
const base = process.env.API_URL || "http://localhost:4000";
let failed = 0;
let token = "";

async function check(label, expected, path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(base + path, { ...options, headers });
  const text = await res.text();
  const ok = res.status === expected;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${res.status} (wanted ${expected}) ${label}`);
  return text ? JSON.parse(text) : null;
}
function expectTrue(label, value) {
  if (!value) failed++;
  console.log(`${value ? "ok  " : "FAIL"} ${label}`);
}
const send = (method, body) => ({ method, body: JSON.stringify(body) });
const idOf = (item) => item._id ?? item.id;

const details = { email: `smoke-${Date.now()}@example.com`, password: "smoke-test-only" };

await check("GET /notes is public", 200, "/notes");
await check("POST /notes without a token", 401, "/notes", send("POST", { title: "Nope" }));
await check("register", 201, "/auth/register", send("POST", details));
await check("register same email", 409, "/auth/register", send("POST", details));
await check(
  "login, wrong password",
  401,
  "/auth/login",
  send("POST", { ...details, password: "x" }),
);
({ token } = await check("login", 200, "/auth/login", send("POST", details)));
const me = await check("GET /auth/me", 200, "/auth/me");
expectTrue(
  "me shows the email and no password",
  me.email === details.email && !("passwordHash" in me),
);

await check("POST /notes short title", 400, "/notes", send("POST", { title: "ab" }));
const made = await check("POST /notes", 201, "/notes", send("POST", { title: "Smoke test" }));
expectTrue(
  "note belongs to the user",
  String(made.ownerId?._id ?? made.ownerId) === String(idOf(me)),
);
await check("GET /notes/:id", 200, `/notes/${idOf(made)}`);
await check("PATCH /notes/:id", 200, `/notes/${idOf(made)}`, send("PATCH", { pinned: true }));
const unpinned = await check("PATCH /notes/:id/pin", 200, `/notes/${idOf(made)}/pin`, {
  method: "PATCH",
});
expectTrue("pin toggles", unpinned.pinned === false);
await check("PATCH /notes/:id/pin again", 200, `/notes/${idOf(made)}/pin`, { method: "PATCH" });
const pinned = await check("GET /notes?pinned=true", 200, "/notes?pinned=true");
expectTrue("pinned filter", pinned.length > 0 && pinned.every((n) => n.pinned));
await check("DELETE /notes/:id", 204, `/notes/${idOf(made)}`, { method: "DELETE" });
await check("GET deleted note", 404, `/notes/${idOf(made)}`);
await check("GET bad id", 400, "/notes/not-an-id");
await check("GET /stats", 200, "/stats");
await check("GET /nothing", 404, "/nothing");

await check("GET /health", 200, "/health");

console.log(failed ? `${failed} failed` : "All routes answered as expected");
process.exit(failed ? 1 : 0);
