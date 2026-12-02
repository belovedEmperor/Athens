import { body } from "express-validator";
import { emptyMessage } from "./commonValidators.js";

const lengthMessage = "must be less than 5000 characters.";

export const textRule = () =>
  body("text")
    .trim()
    .notEmpty()
    .withMessage(`Text ${emptyMessage}`)
    .isLength({ max: 5000 })
    .withMessage(`Text ${lengthMessage}`);

export const createRules = () => [textRule()];

export const updateRules = () =>
  body("text")
    .optional({ values: "falsy" })
    .isLength({ max: 5000 })
    .withMessage(`Text ${lengthMessage}`);
