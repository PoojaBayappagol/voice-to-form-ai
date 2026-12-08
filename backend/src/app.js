import express from "express";
import cors from "cors";
import voiceRoutes from "./routes/voiceRoutes.js";
import formRoutes from "./routes/formRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Voice-to-Form API is running"
  });
});

app.use("/api/voice", voiceRoutes);
app.use("/api/forms", formRoutes);

export default app;