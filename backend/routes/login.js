import express from "express";
import { handlerLoginUser } from "../api/handlerLogin.js";

const router = express.Router();

router.post("/", handlerLoginUser);

export default router;
