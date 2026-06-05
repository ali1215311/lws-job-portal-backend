import { configDotenv } from "dotenv";

configDotenv({ quiet: true });

const { PORT, DATABASE_URL } = process.env;

const parsedPort = Number(PORT);

if (
  PORT &&
  (Number.isNaN(parsedPort) || parsedPort < 1 || parsedPort > 65535)
) {
  throw new Error("Port must be a valid port number");
}

const port = PORT ? parsedPort : 5000;
const dbString = DATABASE_URL;

if (!dbString) {
  throw new Error("No Database connection string found!");
}

export const config = {
  port,
  dbString,
};

// console.log(port);
