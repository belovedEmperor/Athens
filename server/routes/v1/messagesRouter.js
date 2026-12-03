import { Router } from "express";
import validateAuth from "../../middleware/validateAuth.js";
import validateUserOwnsMessage from "../../middleware/validateUserOwnsMessage.js";
import {
  create,
  get,
  getMine,
  remove,
  update,
} from "../../controllers/messagesController.js";

const router = Router();

router.get("/me", validateAuth, getMine);
router.get("/:id", validateAuth, validateUserOwnsMessage, get);
router.post("/", validateAuth, create);
router.patch("/:id", validateAuth, validateUserOwnsMessage, update);
router.delete("/:id", validateAuth, validateUserOwnsMessage, remove);

export default router;
