import { describe, expect, it } from "vitest";
import { api, as, getToken, UNKNOWN_ID } from "./helpers.js";

async function makeNote(token, body = {}) {
  const res = await api
    .post("/notes")
    .set(as(token))
    .send({ title: "Buy groceries", ...body });
  return res.body;
}

describe("notes", () => {
  it("lists notes for anyone, pinned ones first", async () => {
    const token = await getToken();
    await makeNote(token, { title: "Pinned", pinned: true });
    await makeNote(token, { title: "Newer" });
    const res = await api.get("/notes");
    expect(res.status).toBe(200);
    expect(res.body.map((n) => n.title)).toEqual(["Pinned", "Newer"]);
  });

  it("can list only pinned notes", async () => {
    const token = await getToken();
    await makeNote(token, { title: "Pinned", pinned: true });
    await makeNote(token);
    const res = await api.get("/notes?pinned=true");
    expect(res.body).toHaveLength(1);
  });

  it("creates a note that belongs to the user", async () => {
    const token = await getToken();
    const me = await api.get("/auth/me").set(as(token));
    const res = await api.post("/notes").set(as(token)).send({ title: "Mine", category: "work" });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: "Mine", category: "work", ownerId: me.body.id });
  });

  it("needs a login to add a note", async () => {
    const res = await api.post("/notes").send({ title: "Nope" });
    expect(res.status).toBe(401);
  });

  it("answers 400 when the title is missing or too short", async () => {
    const auth = as(await getToken());
    expect((await api.post("/notes").set(auth).send({ body: "x" })).status).toBe(400);
    expect((await api.post("/notes").set(auth).send({ title: "ab" })).status).toBe(400);
  });

  it("gives the same plain sentence when an edit makes the title too short", async () => {
    const token = await getToken();
    const note = await makeNote(token);
    const res = await api.patch(`/notes/${note._id}`).set(as(token)).send({ title: "ab" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Title must be at least 3 characters");
  });

  it("changes only what was sent, and never the owner", async () => {
    const token = await getToken();
    const note = await makeNote(token, { body: "Milk" });
    const change = { title: "New title", ownerId: UNKNOWN_ID };
    const res = await api.patch(`/notes/${note._id}`).set(as(token)).send(change);
    expect(res.body).toMatchObject({ title: "New title", body: "Milk", ownerId: note.ownerId });
  });

  it("flips the pin", async () => {
    const token = await getToken();
    const note = await makeNote(token);
    const res = await api.patch(`/notes/${note._id}/pin`).set(as(token));
    expect(res.body.pinned).toBe(true);
  });

  it("does not let someone else change, pin or delete a note", async () => {
    const note = await makeNote(await getToken());
    const kofi = as(await getToken("kofi@example.com"));
    const path = `/notes/${note._id}`;
    expect((await api.patch(path).set(kofi).send({ title: "Taken" })).status).toBe(403);
    expect((await api.patch(`${path}/pin`).set(kofi)).status).toBe(403);
    expect((await api.delete(path).set(kofi)).status).toBe(403);
  });

  it("deletes a note for its owner", async () => {
    const token = await getToken();
    const note = await makeNote(token);
    expect((await api.delete(`/notes/${note._id}`).set(as(token))).status).toBe(204);
    expect((await api.get(`/notes/${note._id}`)).status).toBe(404);
  });

  it("answers 400 for a broken id and 404 for a missing note", async () => {
    expect((await api.get("/notes/not-an-id")).status).toBe(400);
    expect((await api.get(`/notes/${UNKNOWN_ID}`)).status).toBe(404);
  });
});
