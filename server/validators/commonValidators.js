import { param } from "express-validator";

export const emptyMessage = "must not be empty.";
export const numberMessage = "must be a number.";

export const idRules = (name = "id", type = param) =>
  type(name)
    .trim()
    .notEmpty()
    .withMessage(`Id ${emptyMessage}`)
    .isNumeric()
    .withMessage("Id must be numeric")
    .toInt();
