import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3 },
    body: { type: String, default: "" },
    pinned: { type: Boolean, default: false },
    category: { type: String, enum: ["personal", "study", "work"], default: "personal" },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Note", noteSchema);
