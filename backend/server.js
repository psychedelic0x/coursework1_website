import express from "express";
import config from "./config.js";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import userRoute from "./routes/userRoute.js";
import productRoute from "./routes/productRoute.js";
import orderRoute from "./routes/orderRoute.js";
import { initialize } from "./db.js";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const PORT = config.PORT;

// Rate limiting
const limiter = rateLimit({
    windowMs: config.RATE_LIMIT_WINDOW,
    max: config.RATE_LIMIT_MAX,
    message: "Too many requests from this IP, please try again later."
});

const app = express();

// Trust proxy for rate limiting
app.set('trust proxy', 1);

// Security middleware
app.use(cors({
    origin: config.CORS_ORIGIN,
    credentials: true
}));
app.use(limiter);
app.use(bodyParser.json());

// Routes
app.use("/api/users", userRoute);
app.use("/api/products", productRoute);
app.use("/api/orders", orderRoute);

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.json({ status: "OK", message: "TrendThreads API is running" });
});

// Serve static assets if in production
if (process.env.NODE_ENV === "production") {
    app.use(express.static("client/build"));

    app.get("*", (req, res) => {
        res.sendFile(path.resolve(__dirname, "client", "build", "index.html"));
    });
}

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: "Something went wrong!", 
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 5000;

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`🚀 Server is running on port ${port}`);
  });
  server.on('error', err => {
    if (err.code === 'EADDRINUSE') {
      if (port < 5010) {
        console.warn(`⚠️ Port ${port} in use, trying ${port + 1}...`);
        startServer(port + 1);
      } else {
        console.error('❌ All fallback ports (5000-5010) are in use. Exiting.');
        process.exit(1);
      }
    } else {
      throw err;
    }
  });
}

startServer(DEFAULT_PORT);
