import type { NextFunction, Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import type { IRegPayload } from "./auth.interface";
import { authService } from "./auth.service";
import { validateRegisterPayload } from "./auth.validation";

const registerUser = async (
  req: Request<{}, {}, IRegPayload>,
  res: Response,
  next: NextFunction,
): Promise<void | Response> => {
  try {
    validateRegisterPayload(req.body);

    const registrationResult = await authService.registerUser(req.body);
    const { createdUser: user, token } = registrationResult;

    return sendResponse(res, 201, {
      success: true,
      message: "User registered successfully",
      data: { user, token },
    });
  } catch (error) {
    return next(error);
  }
};

export const authController = {
  registerUser,
};
