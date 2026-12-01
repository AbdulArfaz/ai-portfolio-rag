import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import portfolioRoutes from "./src/routes/portfolioRoutes.js";
import ingestionRoutes from "./src/routes/ingestionRoutes.js";
import chatRoutes from "./src/routes/chatRoutes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://ai-portfolio-rag-beige.vercel.app"
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/portfolio", portfolioRoutes);
app.use("/api/ingestion", ingestionRoutes);
app.use("/api/chat", chatRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the Portfolio API",
  });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  if (statusCode !== 401) {
    console.log(err);
  }

  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors: err.errors || [],
  });
});

export { app };
