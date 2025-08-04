import dotenv from "dotenv";

dotenv.config();

export default {
    // Database configuration
    DB_HOST: process.env.DB_HOST || "localhost",
    DB_USER: process.env.DB_USER || "trendthreads",
    DB_PASSWORD: process.env.DB_PASSWORD || "trendthreads123",
    DB_NAME: process.env.DB_NAME || "trendthreads",
    DB_PORT: process.env.DB_PORT || 3306,
    
    // JWT configuration
    JWT_SECRET: process.env.JWT_SECRET || "trendthreads_jwt_secret_key_2024",
    
    // Server configuration
    PORT: process.env.PORT || 5000,
    
    // CORS configuration
    CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:3000",
    
    // Rate limiting
    RATE_LIMIT_WINDOW: process.env.RATE_LIMIT_WINDOW || 15 * 60 * 1000, // 15 minutes
    RATE_LIMIT_MAX: process.env.RATE_LIMIT_MAX || 100
};
