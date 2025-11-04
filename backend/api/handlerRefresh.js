import express from "express";
import { revokeRefreshToken, verifyRefreshToken } from "../auth/refresh.js";
import { respondWithErrorJson, respondWithJson } from "../utils/json.js";
import { makeJWT } from "../auth/jwt.js";

export async function handlerRefreshToken(req, res) {
  const refreshToken = req.cookies.refreshToken;
  const email = await verifyRefreshToken(refreshToken);
  if (email === "") {
    return respondWithErrorJson(
      res,
      401,
      "Refresh token invalid or expired..."
    );
  }

  const jwt = await makeJWT(email, 3600, process.env.JWT_SECRET);
  return respondWithJson(res, 200, { token: jwt });
}

export async function handlerRevokeRefreshToken(req, res) {
  const refreshEmail = await verifyRefreshToken(req.cookies.refreshToken);
  if (refreshEmail === "") {
    return respondWithErrorJson(res, 401, "Invalid refresh token");
  }

  if (refreshEmail !== req.params.email) {
    return respondWithErrorJson(res, 403, "Forbidden: Token email mismatch");
  }

  await revokeRefreshToken(req.cookies.refreshToken);

  res.clearCookie("refreshToken");
  return respondWithJson(res, 200, { message: "Refresh token revoked" });
}
