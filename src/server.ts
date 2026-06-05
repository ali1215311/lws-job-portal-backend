import app from "./app";
import { config } from "./config";

const PORT = config.port;

const main = async () => {
  app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
  });
};

main();
