// Adds one test user and one sample note. Safe to run twice.
// Usage: SEED_EMAIL=... SEED_PASSWORD=... npm run seed
import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { connectDB } from "../data/connectDB.js";
import User from "../models/User.js";
import Note from "../models/Note.js";

const { SEED_EMAIL, SEED_PASSWORD } = process.env;
if (!SEED_EMAIL || !SEED_PASSWORD) {
  console.error("Set SEED_EMAIL and SEED_PASSWORD first");
  process.exit(1);
}

await connectDB();
const email = SEED_EMAIL.toLowerCase();
let user = await User.findOne({ email });
user ??= await User.create({ email, passwordHash: await bcrypt.hash(SEED_PASSWORD, 10) });

const title = "Welcome to Notes";
if (!(await Note.exists({ title, ownerId: user.id }))) {
  await Note.create({
    title,
    body: "This note came from the seed script.",
    pinned: true,
    ownerId: user.id,
  });
}
console.log(`Seeded "${mongoose.connection.name}"`);
await mongoose.disconnect();
