import mongoose from "mongoose";

const refreshSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: false },
    expiryDate: { type: Date, required: true },
  },
  { timestamps: true }
);

const RefreshToken = mongoose.model("RefreshToken", refreshSchema);
export default RefreshToken;
