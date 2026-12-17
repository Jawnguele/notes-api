import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./data/connectDB.js";
import { corsOptions } from "./middleware/corsOptions.js";
import { logger } from "./middleware/logger.js";
import { countRequests, getStats } from "./middleware/stats.js";
import { notFound, errorHandler } from "./middleware/errors.js";
import { requireDb } from "./middleware/requireDb.js";
import { health } from "./controllers/health.js";
import authRouter from "./routes/auth.js";
import notesRouter from "./routes/notes.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors(corsOptions));
app.use(express.json());
app.use(logger);
app.use(countRequests);

app.get("/stats", getStats);
app.get("/health", health);
app.use(requireDb);
app.use("/auth", authRouter);
app.use("/notes", notesRouter);

app.use(notFound);
app.use(errorHandler);

await connectDB();
app.listen(PORT, () => console.log(`Notes API on http://localhost:${PORT}`));
