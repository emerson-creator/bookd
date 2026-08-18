import { Request, Response, NextFunction } from "express";
import { RequestValidationError } from "../errors/request-validation-error";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log("Something went wrong", err);

  console.error(err);

  res.status(400).send({
    message: err.message || "Something went wrong",
  });
};
