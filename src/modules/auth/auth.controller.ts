import type { NextFunction, Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import type { ILoginPayload, IRegisterPayload } from "./auth.interface";
import { authService } from "./auth.service";
import {
  validateLoginPayload,
  validateRegisterPayload,
} from "./auth.validation";

const registerUser = async (
  req: Request<{}, {}, IRegisterPayload>,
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

const loginUser = async (
  req: Request<{}, {}, ILoginPayload>,
  res: Response,
  next: NextFunction,
): Promise<void | Response> => {
  try {
    validateLoginPayload(req.body);

    const loginResult = await authService.loginUser(req.body);

    return sendResponse(res, 200, {
      success: true,
      message: "Login successful",
      data: loginResult,
    });
  } catch (error) {
    return next(error);
  }
};

export const authController = {
  registerUser,
  loginUser,
};
