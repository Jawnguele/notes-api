import mongoose from "mongoose";

export const MIN_TITLE_LENGTH = 3;
export const TITLE_ERROR = `Title must be at least ${MIN_TITLE_LENGTH} characters`;

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, TITLE_ERROR],
      trim: true,
      minlength: [MIN_TITLE_LENGTH, TITLE_ERROR],
    },
    body: { type: String, default: "" },
    pinned: { type: Boolean, default: false },
    category: { type: String, enum: ["personal", "study", "work"], default: "personal" },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Note", noteSchema);
