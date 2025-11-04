import RefreshToken from "../database/models/refresh.model.js";
import { randomBytes } from "crypto";

export async function makeRefreshToken(email) {
  const expiresIn = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds
  const token = randomBytes(64).toString("hex");
  const expiryDate = new Date(Date.now() + expiresIn);

  const refreshToken = new RefreshToken({
    token: token,
    email: email,
    expiryDate: expiryDate,
  });
  await refreshToken.save();
  console.log(token);
  return token;
}
export async function verifyRefreshToken(token) {
  const dbToken = await RefreshToken.findOne({ token: token });
  if (!dbToken) {
    return "";
  }

  if (dbToken.expiryDate < new Date()) {
    return "";
  }

  return dbToken.email;
}

export async function revokeRefreshToken(token) {
  await RefreshToken.findOneAndUpdate(
    { token: token },
    { expiryDate: new Date(Date.now()) }
  );
}
