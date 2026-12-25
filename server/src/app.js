import express from "express";
import cors from "cors";
import connectDB from "./config/database.config.js";
import { initializeKnowledgeBase } from "./services/rag.service.js";
import authRoutes from "./routes/auth.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import errorHandler from "./middleware/error-handler.middleware.js";

const app = express();

// Same-project Vercel services share the public origin, so CLIENT_URL is optional.
// Set CLIENT_URL only if you intentionally call this API from another frontend origin.
const clientUrl = process.env.CLIENT_URL?.trim().replace(/\/+$/, "");

app.use(cors(
  clientUrl
    ? { origin: clientUrl, credentials: true }
    : { origin: true, credentials: true }
));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Serverless-safe: reuse successful initialization across warm invocations.
// Retry automatically on a later request if MongoDB/RAG initialization fails.
let backendInitialization;
const initializeBackend = () => {
  if (!backendInitialization) {
    backendInitialization = (async () => {
      await connectDB();
      await initializeKnowledgeBase();
    })().catch((error) => {
      backendInitialization = null;
      throw error;
    });
  }
  return backendInitialization;
};

app.use(async (_req, res, next) => {
  try {
    await initializeBackend();
    next();
  } catch (error) {
    console.error("Backend initialization failed:", error);
    res.status(503).json({
      success: false,
      message: "Backend initialization failed. Check MONGODB_URI, GOOGLE_API_KEY, and server logs.",
    });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "IIITDMK API is running",
    database: "connected",
    knowledgeBase: "initialized",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});
app.use(errorHandler);

export default app;
