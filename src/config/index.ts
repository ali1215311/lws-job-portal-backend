import { configDotenv } from "dotenv";
import type { SignOptions } from "jsonwebtoken";

configDotenv({ quiet: true });

const { PORT, DATABASE_URL, JWT_SECRET, JWT_EXPIRY, NODE_ENV } = process.env;

const parsedPort = Number(PORT);

if (
  PORT &&
  (Number.isNaN(parsedPort) || parsedPort < 1 || parsedPort > 65535)
) {
  throw new Error("Port must be a valid port number");
}

const port = PORT ? parsedPort : 5000;
const dbString = DATABASE_URL;
const jwtSecret = JWT_SECRET;
const jwtExpiresIn = (JWT_EXPIRY as SignOptions["expiresIn"]) || "1d";
const nodeEnv = NODE_ENV;

if (!dbString) {
  throw new Error("No Database connection string found!");
}

if (!jwtSecret) {
  throw new Error("No JWT secret found!");
}

export const config = {
  port,
  dbString,
  jwtSecret,
  jwtExpiresIn,
  nodeEnv,
};

// console.log(port);
