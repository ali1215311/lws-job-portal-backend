import { AppError } from "../../errors/AppError";
import { ROLE } from "../../types";
import type { IRegPayload } from "./auth.interface";

export const validateRegisterPayload = (payload: IRegPayload) => {
  const { email, password, role } = payload;
  const allowedRoles = Object.values(ROLE);

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof role !== "string"
  ) {
    throw new AppError(400, "Invalid request payload");
  }

  const normalizedEmail = email.toLowerCase().trim();

  if (!normalizedEmail || !password.trim() || !role.trim()) {
    throw new AppError(400, "Required fields are missing", {
      email: !normalizedEmail ? "Email is required" : undefined,
      password: !password.trim() ? "Password is required" : undefined,
      role: !role.trim() ? "Role is required" : undefined,
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalizedEmail)) {
    throw new AppError(400, "Invalid email format");
  }

  if (password.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters long");
  }

  if (!allowedRoles.includes(role)) {
    throw new AppError(400, `Provided role: '${role}' is invalid`);
  }
};
