import express from "express";
import { globalErrorHandler } from "./middlewares/globalErrorHandler";
import { authRoute } from "./modules/auth/auth.route";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to LWS Job Portal",
  });
});

app.use("/api/auth", authRoute);

app.use(globalErrorHandler);

export default app;
