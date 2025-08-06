import express from "express";
import bcrypt from "bcryptjs";
import { getToken } from "../util.js";
import { pool } from "../db.js";

const router = express.Router();

// Input validation middleware
const validateSignin = (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).send({ message: "Email and password are required." });
    }
    if (password.length < 4) {
        return res.status(400).send({ message: "Password must be at least 4 characters." });
    }
    next();
};

const validateRegister = (req, res, next) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).send({ message: "Name, email and password are required." });
    }
    if (password.length < 4) {
        return res.status(400).send({ message: "Password must be at least 4 characters." });
    }
    if (name.length < 2) {
        return res.status(400).send({ message: "Name must be at least 2 characters." });
    }
    next();
};

router.post("/signin", validateSignin, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        
        const [rows] = await connection.execute(
            'SELECT * FROM users WHERE email = ?',
            [req.body.email]
        );
        
        connection.release();

        if (rows.length > 0) {
            const user = rows[0];
            const isPasswordValid = await bcrypt.compare(req.body.password, user.password_hash);
            
            if (isPasswordValid) {
                res.send({
                    _id: user.id,
                    name: user.full_name,
                    email: user.email,
                    isAdmin: user.role === 'admin',
                    token: getToken(user)
                });
            } else {
                res.status(401).send({ message: "Invalid Email or Password." });
            }
        } else {
            res.status(401).send({ message: "Invalid Email or Password." });
        }
    } catch (error) {
        console.error('Signin error:', error);
        if (error.code === 'ECONNREFUSED' || error.code === 'ER_ACCESS_DENIED_ERROR') {
            res.status(503).send({ message: "Database connection unavailable. Please try again later." });
        } else {
            res.status(500).send({ message: "Server error during signin." });
        }
    }
});

router.post("/register", validateRegister, async (req, res) => {
    try {
        const connection = await pool.getConnection();
        
        // Check if user already exists
        const [existingUsers] = await connection.execute(
            'SELECT id FROM users WHERE email = ?',
            [req.body.email]
        );

        if (existingUsers.length > 0) {
            connection.release();
            return res.status(400).send({ message: "User with this email already exists." });
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

        // Insert new user
        const [result] = await connection.execute(
            'INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)',
            [req.body.name, req.body.email, hashedPassword, 'user']
        );

        connection.release();

        if (result.insertId) {
            const newUser = {
                id: result.insertId,
                full_name: req.body.name,
                email: req.body.email,
                role: 'user'
            };

            res.status(201).send({
                _id: newUser.id,
                name: newUser.full_name,
                email: newUser.email,
                isAdmin: false,
                token: getToken(newUser)
            });
        } else {
            res.status(500).send({ message: "Error creating user." });
        }
    } catch (error) {
        console.error('Register error:', error);
        if (error.code === 'ECONNREFUSED' || error.code === 'ER_ACCESS_DENIED_ERROR') {
            res.status(503).send({ message: "Database connection unavailable. Please try again later." });
        } else {
            res.status(500).send({ message: "Server error during registration." });
        }
    }
});

router.get("/createadmin", async (req, res) => {
    try {
        const connection = await pool.getConnection();
        
        // Check if admin already exists
        const [rows] = await connection.execute(
            'SELECT id FROM users WHERE email = ?',
            ['admin@trendthreads.com']
        );

        if (rows.length === 0) {
            // Create admin user with hashed password
            const hashedPassword = await bcrypt.hash('Admin@1234', 10);
            
            const [result] = await connection.execute(
                'INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)',
                ['Admin User', 'admin@trendthreads.com', hashedPassword, 'admin']
            );
            
            connection.release();
            res.send({ message: "Admin user created successfully", id: result.insertId });
        } else {
            connection.release();
            res.send({ message: "Admin user already exists." });
        }
    } catch (error) {
        console.error('Create admin error:', error);
        res.status(500).send({ message: error.message });
    }
});

export default router;
