import { Router } from "express";
import authRouter from "./authRouter.js";
import profilesRouter from "./profilesRouter.js";
import chatsRouter from "./chatsRouter.js";
import messagesRouter from "./messagesRouter.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/profiles", profilesRouter);
router.use("/chats", chatsRouter);
router.use("/messages", messagesRouter);

export default router;
