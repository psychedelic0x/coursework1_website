import express from "express";
import { isAuth, isAdmin } from "../util.js";
import { pool } from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const { category, searchKeyword, sortOrder } = req.query;
        let query = "SELECT * FROM products WHERE 1=1";
        const params = [];

        // Add category filter
        if (category && category !== "all") {
            query += " AND category = ?";
            params.push(category);
        }

        // Add search filter
        if (searchKeyword) {
            query += " AND (name LIKE ? OR description LIKE ?)";
            params.push(`%${searchKeyword}%`, `%${searchKeyword}%`);
        }

        // Add sorting
        if (sortOrder) {
            switch (sortOrder) {
                case "lowest":
                    query += " ORDER BY price ASC";
                    break;
                case "highest":
                    query += " ORDER BY price DESC";
                    break;
                default:
                    query += " ORDER BY created_at DESC";
            }
        } else {
            query += " ORDER BY created_at DESC";
        }

        const [products] = await pool.execute(query, params);
        res.send(products);
    } catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ER_ACCESS_DENIED_ERROR') {
            res.status(503).send({ message: "Database connection unavailable. Please try again later." });
        } else {
            res.status(500).send({ message: error.message });
        }
    }
});

router.get("/:id", async (req, res) => {
    try {
        const productId = req.params.id;
        const [products] = await pool.execute(
            "SELECT * FROM products WHERE id = ?",
            [productId]
        );

        if (products.length === 0) {
            res.status(404).send({ message: "Product Not Found." });
        } else {
            res.send(products[0]);
        }
    } catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ER_ACCESS_DENIED_ERROR') {
            res.status(503).send({ message: "Database connection unavailable. Please try again later." });
        } else {
            res.status(500).send({ message: error.message });
        }
    }
});

router.post("/", isAuth, isAdmin, async (req, res) => {
    try {
        const { name, price, description, image_url, category, stock } = req.body;
        
        const [result] = await pool.execute(
            "INSERT INTO products (name, price, description, image_url, category, stock) VALUES (?, ?, ?, ?, ?, ?)",
            [name, price, description, image_url, category, stock]
        );

        const [newProduct] = await pool.execute(
            "SELECT * FROM products WHERE id = ?",
            [result.insertId]
        );

        res.status(201).send(newProduct[0]);
    } catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ER_ACCESS_DENIED_ERROR') {
            res.status(503).send({ message: "Database connection unavailable. Please try again later." });
        } else {
            res.status(500).send({ message: error.message });
        }
    }
});

router.put("/:id", isAuth, isAdmin, async (req, res) => {
    try {
        const productId = req.params.id;
        const { name, price, description, image_url, category, stock } = req.body;

        await pool.execute(
            "UPDATE products SET name = ?, price = ?, description = ?, image_url = ?, category = ?, stock = ? WHERE id = ?",
            [name, price, description, image_url, category, stock, productId]
        );

        const [updatedProduct] = await pool.execute(
            "SELECT * FROM products WHERE id = ?",
            [productId]
        );

        if (updatedProduct.length === 0) {
            res.status(404).send({ message: "Product Not Found." });
        } else {
            res.send(updatedProduct[0]);
        }
    } catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ER_ACCESS_DENIED_ERROR') {
            res.status(503).send({ message: "Database connection unavailable. Please try again later." });
        } else {
            res.status(500).send({ message: error.message });
        }
    }
});

router.delete("/:id", isAuth, isAdmin, async (req, res) => {
    try {
        const productId = req.params.id;
        
        const [result] = await pool.execute(
            "DELETE FROM products WHERE id = ?",
            [productId]
        );

        if (result.affectedRows === 0) {
            res.status(404).send({ message: "Product Not Found." });
        } else {
            res.send({ message: "Product Deleted." });
        }
    } catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ER_ACCESS_DENIED_ERROR') {
            res.status(503).send({ message: "Database connection unavailable. Please try again later." });
        } else {
            res.status(500).send({ message: error.message });
        }
    }
});

export default router;
