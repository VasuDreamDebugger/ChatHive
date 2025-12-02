import mongoose from "mongoose";

const relationshipSchema = new mongoose.Schema(
  {
    user1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    user2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
    actionUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// Unique compound index to prevent duplicate relationships
// user1 should always be smaller than user2 for consistency
relationshipSchema.index({ user1: 1, user2: 1 }, { unique: true });

// Query optimization indexes
relationshipSchema.index({ user1: 1, status: 1 });
relationshipSchema.index({ user2: 1, status: 1 });

const Relationship = mongoose.model("Relationship", relationshipSchema);

export default Relationship;
