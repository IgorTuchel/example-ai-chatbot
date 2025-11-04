import mongoose from "mongoose";
import User from "../database/models/user.model.js";
import { comparedHashedPassword } from "../auth/auth.js";
import { makeJWT } from "../auth/jwt.js";
import { respondWithErrorJson, respondWithJson } from "../utils/json.js";
import { makeRefreshToken } from "../auth/refresh.js";

export async function handlerLoginUser(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return respondWithErrorJson(res, 400, "Missing required fields");
  }

  const dbUser = await User.findOne({ email });
  if (!dbUser) {
    return respondWithErrorJson(res, 401, "Invalid email or password");
  }

  const isPasswordValid = await comparedHashedPassword(
    password,
    dbUser.password
  );
  if (!isPasswordValid) {
    return respondWithErrorJson(res, 401, "Invalid email or password");
  }

  const refreshToken = await makeRefreshToken(dbUser.email);
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
  });

  const token = await makeJWT(email, 3600, process.env.JWT_SECRET);
  return respondWithJson(res, 200, {
    email: dbUser.email,
    username: dbUser.username,
    token: token,
  });
}
