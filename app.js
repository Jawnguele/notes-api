import express from "express";
import cors from "cors";
import { corsOptions } from "./middleware/corsOptions.js";
import { logger } from "./middleware/logger.js";
import { countRequests, getStats } from "./middleware/stats.js";
import { notFound, errorHandler } from "./middleware/errors.js";
import { requireDb } from "./middleware/requireDb.js";
import { health } from "./controllers/health.js";
import authRouter from "./routes/auth.js";
import notesRouter from "./routes/notes.js";

export const app = express();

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
