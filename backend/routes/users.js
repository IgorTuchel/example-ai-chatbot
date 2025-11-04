import express from "express";
import { handlerMakeUser } from "../api/handlerMakeUser.js";
import { protectedRouted } from "../auth/authEndpoint.js";
import { handlerGetUserInfo } from "../api/handlerGetUser.js";
import {
  handlerUpdateUser,
  handlerUpdateUserPassword,
} from "../api/handlerUpdateUser.js";
import { handlerDeleteUser } from "../api/handlerDeleteUser.js";

const router = express.Router();

router.post("/", handlerMakeUser);

// Auth
router.get("/", protectedRouted, handlerGetUserInfo);

// Auth
router.put("/", protectedRouted, handlerUpdateUser);

//Auth
router.put("/reset-password", protectedRouted, handlerUpdateUserPassword);

// Auth
router.delete("/", protectedRouted, handlerDeleteUser);

export default router;
