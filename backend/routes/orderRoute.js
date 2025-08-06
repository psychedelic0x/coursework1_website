import express from "express";
import { pool } from "../db.js";
import { isAuth } from "../util.js";

const router = express.Router();

// Create a new order
router.post("/", isAuth, async (req, res) => {
    try {
        const userId = req.user._id || req.user.id;
        const {
            orderItems,
            address,
            city,
            postalCode,
            country,
            paymentMethod,
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice
        } = req.body;

        // Insert order into DB
        const [result] = await pool.execute(
            `INSERT INTO orders (user_id, order_items, shipping_address, payment_method, items_price, shipping_price, tax_price, total_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                userId,
                JSON.stringify(orderItems),
                JSON.stringify({ address, city, postalCode, country }),
                paymentMethod,
                itemsPrice,
                shippingPrice,
                taxPrice,
                totalPrice
            ]
        );

        // Fetch the created order
        const [rows] = await pool.execute(
            `SELECT * FROM orders WHERE id = ?`,
            [result.insertId]
        );
        const order = rows[0];
        order._id = order.id; // for frontend compatibility
        res.status(201).send({ data: order });
    } catch (error) {
        console.error("Order creation error:", error);
        res.status(500).send({ message: error.message });
    }
});

export default router;