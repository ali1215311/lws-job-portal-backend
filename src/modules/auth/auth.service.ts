import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../../config";
import { pool } from "../../db/pool";
import { AppError } from "../../errors/AppError";
import type {
  ILoginPayload,
  IRegisterPayload,
  IRegResponse,
  IUserWithPassword,
} from "./auth.interface";

const registerUser = async (payload: IRegisterPayload) => {
  const { email, password, role } = payload;
  const normalizedEmail = email.toLowerCase().trim();

  const hashedPassword = await bcrypt.hash(password, 10);

  const createdUserResult = await pool.query(
    `
    INSERT INTO users (email, password, role)
    VALUES ($1, $2, $3)
    RETURNING id, email, role;
    `,
    [normalizedEmail, hashedPassword, role],
  );

  const createdUser = createdUserResult.rows[0] as IRegResponse;

  const tokenPayload = {
    id: createdUser.id,
    email: createdUser.email,
    role: createdUser.role,
  };

  const token = jwt.sign(tokenPayload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });

  return { token, createdUser };
};

const loginUser = async (payload: ILoginPayload) => {
  const { email, password } = payload;
  const normalizedEmail = email.toLowerCase().trim();

  const userResult = await pool.query(
    `
    SELECT id, email, password, role FROM users
    WHERE email = $1;
    `,
    [normalizedEmail],
  );

  if (userResult.rowCount === 0) {
    throw new AppError(401, "Invalid credentials");
  }

  const existingUser = userResult.rows[0] as IUserWithPassword;

  const passwordMatched = await bcrypt.compare(password, existingUser.password);

  if (!passwordMatched) {
    throw new AppError(401, "Invalid Credentials");
  }

  const authenticatedUser = {
    id: existingUser.id,
    email: existingUser.email,
    role: existingUser.role,
  };

  const tokenPayload = {
    id: authenticatedUser.id,
    email: authenticatedUser.email,
    role: authenticatedUser.role,
  };

  const token = jwt.sign(tokenPayload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });

  return { token, user: authenticatedUser };
};

export const authService = {
  registerUser,
  loginUser,
};
