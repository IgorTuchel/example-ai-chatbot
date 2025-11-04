import express from "express";
import { handlerRefreshToken } from "../api/handlerRefresh.js";
import { protectedRouted } from "../auth/authEndpoint.js";
import { handlerRevokeRefreshToken } from "../api/handlerRefresh.js";

const router = express.Router();

router.post("/", handlerRefreshToken);

router.post("/revoke", protectedRouted, handlerRevokeRefreshToken);

export default router;
