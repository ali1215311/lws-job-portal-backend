import type { NextFunction, Request, Response } from "express";
import { ROLE } from "../../types";
import type { IRegPayload } from "./auth.interface";
import { authService } from "./auth.service";

const registerUser = async (
  req: Request<{}, {}, IRegPayload>,
  res: Response,
  next: NextFunction,
): Promise<void | Response> => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Missing fields are required",
        errors: {
          email: !email ? "Email is required" : undefined,
          password: !password ? "Password is required" : undefined,
          role: !role ? "Role is required" : undefined,
        },
      });
    }

    if (role && ![ROLE.COMPANY, ROLE.JOB_SEEKER].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
        errors: "Role is not valid",
      });
    }

    const registrationResult = await authService.registerIntoDB(req.body);
    const { createdUser: user, token } = registrationResult;

    return res.status(201).json({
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
