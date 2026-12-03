import { body, matchedData } from "express-validator";
import { emptyMessage, idRules } from "./commonValidators.js";
import { prisma } from "../lib/prisma.js";

const lengthMessage = "must be less than 5000 characters.";

export const textRule = () =>
  body("text")
    .trim()
    .notEmpty()
    .withMessage(`Text ${emptyMessage}`)
    .isLength({ max: 5000 })
    .withMessage(`Text ${lengthMessage}`);

export const createRules = () => [
  idRules("chatId", body),
  async (req, res, next) => {
    try {
      const { chatId } = matchedData(req);
      const membership = await prisma.chatMember.findUnique({
        where: {
          chatId_userId: { chatId, userId: req.user.id },
        },
      });
      if (!membership) return res.sendStatus(404);
      req.memberRole = membership.role;
      return next();
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  textRule(),
];

export const updateRules = () =>
  body("text")
    .optional({ values: "falsy" })
    .isLength({ max: 5000 })
    .withMessage(`Text ${lengthMessage}`);
