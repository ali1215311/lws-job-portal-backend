import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../../config";
import { pool } from "../../db/pool";
import type { IRegPayload, IRegResponse } from "./auth.interface";

const registerUser = async (payload: IRegPayload) => {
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

export const authService = {
  registerUser,
};
