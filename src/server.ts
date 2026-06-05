import app from "./app";
import { config } from "./config";
import { pool } from "./db/pool";

const PORT = config.port;

const startServer = async () => {
  try {
    await pool.query(`SELECT NOW()`);
    console.log("DB connected!");

    app.listen(PORT, () => {
      console.log(`Server is running at port: ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server: ", error);
    process.exit(1);
  }
};

startServer();
