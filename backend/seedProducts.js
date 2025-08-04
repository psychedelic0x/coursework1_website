import { pool } from './db.js';

const sampleProducts = [
    // MEN'S CATEGORY (9 products)
    {
        name: "Men's Classic Denim Jeans",
        description: "High-quality denim jeans with perfect fit and durability. Features a classic blue wash and comfortable stretch fabric.",
        price: 2500.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
        category: "mens"
    },
    {
        name: "Men's Formal Dress Shirt",
        description: "Elegant formal shirt suitable for professional settings. Made from premium cotton with a crisp finish.",
        price: 1500.00,
        stock: 40,
        image_url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
        category: "mens"
    },
    {
        name: "Men's Casual Hoodie",
        description: "Warm and cozy hoodie perfect for cool weather. Made from soft fleece material with a comfortable fit.",
        price: 1800.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
        category: "mens"
    },
    {
        name: "Men's Premium Leather Jacket",
        description: "Stylish leather jacket with premium finish. Perfect for a bold fashion statement and cold weather protection.",
        price: 8500.00,
        stock: 15,
        image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        category: "mens"
    },
    {
        name: "Men's Athletic Sneakers",
        description: "Comfortable athletic sneakers for sports and casual wear. Features cushioned sole and breathable mesh upper.",
        price: 3200.00,
        stock: 35,
        image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "mens"
    },
    {
        name: "Men's Business Suit",
        description: "Professional business suit for formal occasions. Made from premium wool blend with perfect tailoring.",
        price: 12000.00,
        stock: 20,
        image_url: "https://images.unsplash.com/photo-1593032466175-5ae363369e27?w=400",
        category: "mens"
    },
    {
        name: "Men's Cotton T-Shirt",
        description: "Comfortable and stylish cotton t-shirt perfect for everyday wear. Made from 100% organic cotton.",
        price: 800.00,
        stock: 50,
        image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        category: "mens"
    },
    {
        name: "Men's Winter Sweater",
        description: "Warm and cozy knit sweater for chilly weather. Perfect for layering or as a standalone piece.",
        price: 2800.00,
        stock: 20,
        image_url: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400",
        category: "mens"
    },
    {
        name: "Men's Sports Shorts",
        description: "Comfortable sports shorts for workouts and casual wear. Features quick-dry fabric and elastic waistband.",
        price: 1200.00,
        stock: 45,
        image_url: "https://images.unsplash.com/photo-1579751625665-f2c316192d7d?w=400",
        category: "mens"
    },

    // WOMEN'S CATEGORY (9 products)
    {
        name: "Women's Summer Dress",
        description: "Light and breezy summer dress perfect for warm weather. Features a floral pattern and comfortable fit.",
        price: 2200.00,
        stock: 20,
        image_url: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
        category: "women"
    },
    {
        name: "Women's Designer Handbag",
        description: "Elegant designer handbag with multiple compartments. Made from high-quality materials with gold hardware.",
        price: 4500.00,
        stock: 20,
        image_url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
        category: "women"
    },
    {
        name: "Women's Evening Gown",
        description: "Stunning evening gown perfect for special occasions and parties. Features intricate detailing and a flattering silhouette.",
        price: 8000.00,
        stock: 10,
        image_url: "https://images.unsplash.com/photo-1581044777550-4cfa607037dc?w=400",
        category: "women"
    },
    {
        name: "Women's Blouse",
        description: "Elegant blouse for professional and casual wear. Made from silk blend with a flattering cut.",
        price: 1800.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
        category: "women"
    },
    {
        name: "Women's High Heels",
        description: "Stylish high heels for formal occasions. Features comfortable padding and elegant design.",
        price: 3500.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400",
        category: "women"
    },
    {
        name: "Women's Skinny Jeans",
        description: "Trendy skinny jeans with stretch fabric for a perfect fit. Available in multiple washes.",
        price: 2800.00,
        stock: 35,
        image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
        category: "women"
    },
    {
        name: "Women's Cardigan",
        description: "Soft and warm cardigan perfect for layering. Features a comfortable fit and multiple color options.",
        price: 1600.00,
        stock: 40,
        image_url: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400",
        category: "women"
    },
    {
        name: "Women's Yoga Pants",
        description: "Comfortable yoga pants for workouts and casual wear. Features high-waist design and stretch fabric.",
        price: 1400.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1579751625665-f2c316192d7d?w=400",
        category: "women"
    },
    {
        name: "Women's Jewelry Set",
        description: "Beautiful jewelry set including necklace, earrings, and bracelet. Made from sterling silver.",
        price: 2200.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
        category: "women"
    },

    // UNISEX CATEGORY (9 products)
    {
        name: "Unisex Hoodie",
        description: "Comfortable unisex hoodie perfect for any gender. Features a relaxed fit and soft fabric.",
        price: 2000.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
        category: "unisex"
    },
    {
        name: "Unisex T-Shirt",
        description: "Classic unisex t-shirt with a comfortable fit. Made from 100% cotton in various colors.",
        price: 900.00,
        stock: 60,
        image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        category: "unisex"
    },
    {
        name: "Unisex Sneakers",
        description: "Versatile sneakers suitable for all genders. Features comfortable cushioning and durable construction.",
        price: 2800.00,
        stock: 40,
        image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "unisex"
    },
    {
        name: "Unisex Backpack",
        description: "Durable backpack perfect for school, work, or travel. Features multiple compartments and comfortable straps.",
        price: 1800.00,
        stock: 35,
        image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        category: "unisex"
    },
    {
        name: "Unisex Sunglasses",
        description: "Stylish sunglasses with UV protection. Features a timeless design suitable for all face shapes.",
        price: 1200.00,
        stock: 50,
        image_url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
        category: "unisex"
    },
    {
        name: "Unisex Watch",
        description: "Elegant watch with a minimalist design. Features a durable strap and water resistance.",
        price: 3500.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        category: "unisex"
    },
    {
        name: "Unisex Cap",
        description: "Classic baseball cap with adjustable fit. Features embroidered logo and breathable fabric.",
        price: 600.00,
        stock: 70,
        image_url: "https://images.unsplash.com/photo-1556306535-38febf6782e7?w=400",
        category: "unisex"
    },
    {
        name: "Unisex Scarf",
        description: "Warm and soft scarf perfect for cold weather. Made from premium wool blend in various colors.",
        price: 800.00,
        stock: 45,
        image_url: "https://images.unsplash.com/photo-1578932750294-f507555175bc?w=400",
        category: "unisex"
    },
    {
        name: "Unisex Socks",
        description: "Comfortable socks made from cotton blend. Features cushioned sole and elastic top.",
        price: 300.00,
        stock: 100,
        image_url: "https://images.unsplash.com/photo-1583743814966-8936f5b7ed15?w=400",
        category: "unisex"
    },

    // CHILDREN'S CATEGORY (9 products)
    {
        name: "Kids T-Shirt",
        description: "Comfortable cotton t-shirt for children. Features fun designs and soft fabric.",
        price: 600.00,
        stock: 80,
        image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        category: "children"
    },
    {
        name: "Kids Jeans",
        description: "Durable jeans for children with adjustable waist. Features reinforced knees for durability.",
        price: 1200.00,
        stock: 50,
        image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
        category: "children"
    },
    {
        name: "Kids Hoodie",
        description: "Warm and cozy hoodie for children. Features a comfortable fit and fun colors.",
        price: 1000.00,
        stock: 40,
        image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
        category: "children"
    },
    {
        name: "Kids Sneakers",
        description: "Comfortable sneakers for children with velcro closure. Features durable sole and breathable upper.",
        price: 1800.00,
        stock: 35,
        image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "children"
    },
    {
        name: "Kids Dress",
        description: "Beautiful dress for special occasions. Features elegant design and comfortable fabric.",
        price: 1500.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
        category: "children"
    },
    {
        name: "Kids Backpack",
        description: "Colorful backpack for school with multiple compartments. Features comfortable straps and durable material.",
        price: 800.00,
        stock: 45,
        image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        category: "children"
    },
    {
        name: "Kids Cap",
        description: "Fun baseball cap for children with adjustable size. Features colorful designs and breathable fabric.",
        price: 400.00,
        stock: 60,
        image_url: "https://images.unsplash.com/photo-1556306535-38febf6782e7?w=400",
        category: "children"
    },
    {
        name: "Kids Socks",
        description: "Comfortable socks for children with fun patterns. Made from cotton blend with cushioned sole.",
        price: 200.00,
        stock: 120,
        image_url: "https://images.unsplash.com/photo-1583743814966-8936f5b7ed15?w=400",
        category: "children"
    },
    {
        name: "Kids Winter Jacket",
        description: "Warm winter jacket for children with hood. Features water-resistant material and comfortable lining.",
        price: 2500.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        category: "children"
    },

    // ELECTRONICS CATEGORY (9 products)
    {
        name: "Wireless Headphones",
        description: "Premium wireless headphones with noise cancellation. Features 30-hour battery life and crystal clear sound.",
        price: 3800.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        category: "electronics"
    },
    {
        name: "Smart Fitness Watch",
        description: "Advanced fitness tracking smartwatch with heart rate monitor, GPS, and water resistance up to 50m.",
        price: 6500.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        category: "electronics"
    },
    {
        name: "Portable Bluetooth Speaker",
        description: "Waterproof portable Bluetooth speaker with 360-degree sound. Features 20-hour battery life and built-in microphone.",
        price: 3200.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
        category: "electronics"
    },
    {
        name: "Gaming Mouse RGB",
        description: "High-precision gaming mouse with RGB lighting and programmable buttons. Features 16,000 DPI sensor for ultimate accuracy.",
        price: 2800.00,
        stock: 20,
        image_url: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
        category: "electronics"
    },
    {
        name: "Wireless Keyboard",
        description: "Slim wireless keyboard with quiet keys and long battery life. Compatible with all devices and features ergonomic design.",
        price: 1900.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400",
        category: "electronics"
    },
    {
        name: "Digital Camera",
        description: "Professional digital camera with 24MP sensor and 4K video recording. Features built-in WiFi and touchscreen display.",
        price: 45000.00,
        stock: 10,
        image_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
        category: "electronics"
    },
    {
        name: "Laptop Stand",
        description: "Adjustable aluminum laptop stand with cooling function. Features ergonomic design and foldable for easy storage.",
        price: 1200.00,
        stock: 45,
        image_url: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
        category: "electronics"
    },
    {
        name: "LED Desk Lamp",
        description: "Modern LED desk lamp with adjustable brightness and color temperature. Features touch controls and USB charging port.",
        price: 2200.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
        category: "electronics"
    },
    {
        name: "Power Bank",
        description: "High-capacity power bank with fast charging. Features multiple USB ports and LED indicator.",
        price: 1500.00,
        stock: 40,
        image_url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
        category: "electronics"
    },

    // UTENSILS CATEGORY (9 products)
    {
        name: "Ceramic Coffee Mug Set",
        description: "Beautiful ceramic coffee mug set with elegant design. Microwave and dishwasher safe, perfect for daily use.",
        price: 800.00,
        stock: 50,
        image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
        category: "utensils"
    },
    {
        name: "Stainless Steel Cookware Set",
        description: "Professional stainless steel cookware set with non-stick coating. Includes pots, pans, and cooking utensils.",
        price: 8500.00,
        stock: 15,
        image_url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
        category: "utensils"
    },
    {
        name: "Kitchen Knife Set",
        description: "Professional kitchen knife set with wooden block. Includes chef knife, paring knife, and bread knife.",
        price: 3200.00,
        stock: 25,
        image_url: "https://images.unsplash.com/photo-1583743814966-8936f5b7ed15?w=400",
        category: "utensils"
    },
    {
        name: "Glass Storage Containers",
        description: "Set of glass storage containers with airtight lids. Perfect for food storage and meal prep.",
        price: 1200.00,
        stock: 40,
        image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
        category: "utensils"
    },
    {
        name: "Cutting Board Set",
        description: "Professional cutting board set with different sizes. Made from durable bamboo with juice groove.",
        price: 900.00,
        stock: 35,
        image_url: "https://images.unsplash.com/photo-1583743814966-8936f5b7ed15?w=400",
        category: "utensils"
    },
    {
        name: "Mixing Bowl Set",
        description: "Stainless steel mixing bowl set with non-slip base. Perfect for baking and food preparation.",
        price: 1500.00,
        stock: 30,
        image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
        category: "utensils"
    },
    {
        name: "Spatula Set",
        description: "Heat-resistant silicone spatula set with wooden handles. Perfect for cooking and baking.",
        price: 600.00,
        stock: 60,
        image_url: "https://images.unsplash.com/photo-1583743814966-8936f5b7ed15?w=400",
        category: "utensils"
    },
    {
        name: "Measuring Cups and Spoons",
        description: "Precise measuring cups and spoons set. Made from stainless steel with engraved measurements.",
        price: 800.00,
        stock: 45,
        image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
        category: "utensils"
    },
    {
        name: "Dish Towel Set",
        description: "Absorbent cotton dish towel set with decorative patterns. Perfect for kitchen use and decoration.",
        price: 400.00,
        stock: 80,
        image_url: "https://images.unsplash.com/photo-1583743814966-8936f5b7ed15?w=400",
        category: "utensils"
    }
];

const seedProducts = async () => {
    try {
        const connection = await pool.getConnection();
        
        // Clear existing products for fresh seeding
        await connection.execute('DELETE FROM products');
        console.log('🗑️ Existing products cleared');
        
        console.log('🌱 Seeding 54 categorized products...');
        
        for (const product of sampleProducts) {
            await connection.execute(
                'INSERT INTO products (name, description, price, stock, image_url, category) VALUES (?, ?, ?, ?, ?, ?)',
                [product.name, product.description, product.price, product.stock, product.image_url, product.category]
            );
        }
        
        connection.release();
        console.log('✅ All 54 products seeded successfully!');
        console.log('📊 Categories: Mens (9), Women (9), Unisex (9), Children (9), Electronics (9), Utensils (9)');
    } catch (error) {
        console.error('❌ Error seeding products:', error.message);
    }
};

// Run the seeding
seedProducts().then(() => {
    console.log('🎉 Product seeding completed');
    process.exit(0);
}).catch(error => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
}); 