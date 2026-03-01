import express from "express";
import cors from "cors";
import morgan from "morgan";
import createError from "http-errors";

import referenceRoutes from "./routes/reference.routes.js";
import projectRoutes from "./routes/project.routes.js";
import serviceRoutes from "./routes/service.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

// middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// routes
app.use("/api/references", referenceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/users", userRoutes);

// test route
app.get("/", (req, res) => {
  res.json({ success: true, message: "API is running" });
});

// 404
app.use((req, res, next) => {
  next(createError(404, "Route not found"));
});

// global error handler (MUST be last)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server error"
  });
});

export default app;