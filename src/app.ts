import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to LWS Job Portal",
  });
});

export default app;
