import { AppError } from "../../errors/AppError";
import { ROLE } from "../../types";
import type { ILoginPayload, IRegisterPayload } from "./auth.interface";

export const validateRegisterPayload = (payload: IRegisterPayload) => {
  const { email, password, role } = payload;
  const allowedRoles = Object.values(ROLE);

  if (
    (email !== undefined && typeof email !== "string") ||
    (password !== undefined && typeof password !== "string") ||
    (role !== undefined && typeof role !== "string")
  ) {
    throw new AppError(400, "Invalid request payload");
  }

  const normalizedEmail = email?.toLowerCase().trim();

  if (!normalizedEmail || !password?.trim() || !role?.trim()) {
    throw new AppError(400, "Required fields are missing", {
      email: !normalizedEmail ? "Email is required" : undefined,
      password: !password?.trim() ? "Password is required" : undefined,
      role: !role?.trim() ? "Role is required" : undefined,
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

export const validateLoginPayload = (payload: ILoginPayload) => {
  const { email, password } = payload;

  if (
    (email !== undefined && typeof email !== "string") ||
    (password !== undefined && typeof password !== "string")
  ) {
    throw new AppError(400, "Invalid request payload");
  }

  // if (!email || !email.trim() || !password || !password.trim()) {
  //   throw new AppError(400, "Required fields are missing", {
  //     email: !email || (email && !email.trim()) ? "Email is required" : undefined,
  //     password: !password || (password && !password.trim()) ? "Password is required" : undefined,
  //   });
  // }

  if (!email?.trim() || !password?.trim()) {
    throw new AppError(400, "Required fields are missing", {
      email: !email?.trim() ? "Email is required" : undefined,
      password: !password?.trim() ? "Password is required" : undefined,
    });
  }

  const normalizedEmail = email.toLowerCase().trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalizedEmail)) {
    throw new AppError(400, "Invalid email format");
  }

  if (password.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters long");
  }
};
