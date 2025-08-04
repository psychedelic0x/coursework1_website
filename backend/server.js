import express from "express";
import config from "./config.js";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import userRoute from "./routes/userRoute.js";
import productRoute from "./routes/productRoute.js";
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

// Start server
const startServer = async () => {
    try {
        // Initialize database
        await initialize();
        
        app.listen(PORT, () => {
            console.log("**************************************************");
            console.log(`🚀 TrendThreads Server started at: http://localhost:${PORT}`);
            console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
            console.log("**************************************************");
        });
    } catch (error) {
        console.error("❌ Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
