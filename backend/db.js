import mysql from 'mysql2/promise';
import config from './config.js';

// Create connection pool
const pool = mysql.createPool({
    host: config.DB_HOST,
    user: config.DB_USER,
    password: config.DB_PASSWORD,
    database: config.DB_NAME,
    port: config.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test database connection
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ MariaDB connected successfully');
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        return false;
    }
};

// Initialize database tables
const initializeDatabase = async () => {
    try {
        const connection = await pool.getConnection();
        
        // Create users table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                full_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                role ENUM('user', 'admin') DEFAULT 'user',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create products table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10,2) NOT NULL,
                stock INT DEFAULT 0,
                image_url VARCHAR(500),
                category VARCHAR(50) DEFAULT 'general',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create cart_items table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS cart_items (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                product_id INT,
                quantity INT DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            )
        `);

        // Create orders table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                order_items JSON,
                shipping_address JSON,
                payment_method VARCHAR(100),
                items_price DECIMAL(10,2),
                shipping_price DECIMAL(10,2),
                tax_price DECIMAL(10,2),
                total_price DECIMAL(10,2),
                status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Create payments table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS payments (
                id INT AUTO_INCREMENT PRIMARY KEY,
                order_id INT,
                payment_method VARCHAR(100),
                amount DECIMAL(10,2),
                status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
                transaction_id VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
            )
        `);

        connection.release();
        console.log('✅ Database tables initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ Database initialization failed:', error.message);
        return false;
    }
};

// Seed admin user
const seedAdminUser = async () => {
    try {
        const connection = await pool.getConnection();
        
        // Check if admin user exists
        const [rows] = await connection.execute(
            'SELECT id FROM users WHERE email = ?',
            ['admin@trendthreads.com']
        );

        if (rows.length === 0) {
            // Create admin user with hashed password
            const bcrypt = await import('bcryptjs');
            const hashedPassword = await bcrypt.default.hash('Admin@1234', 10);
            
            await connection.execute(
                'INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)',
                ['Admin User', 'admin@trendthreads.com', hashedPassword, 'admin']
            );
            console.log('✅ Admin user created successfully');
        } else {
            console.log('ℹ️ Admin user already exists');
        }

        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Admin user seeding failed:', error.message);
        return false;
    }
};

// Initialize everything
const initialize = async () => {
    const connectionOk = await testConnection();
    if (!connectionOk) {
        throw new Error('Database connection failed');
    }

    const tablesOk = await initializeDatabase();
    if (!tablesOk) {
        throw new Error('Database tables initialization failed');
    }

    const adminOk = await seedAdminUser();
    if (!adminOk) {
        throw new Error('Admin user seeding failed');
    }

    console.log('🎉 Database setup completed successfully');
};

export { pool, initialize, testConnection }; 