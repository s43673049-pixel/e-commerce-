const db = require("../config/db");

exports.getMyProducts = async (req, res) => {
    try {
        const userId = req.user.id;

        const [vendor] = await db.query("SELECT id FROM vendors WHERE user_id = ?", userId);

        if (vendor.length === 0) {
            return res.status(404).json({
                success: false, messsage: "Vendor profile not found"
            });
        }

        const vendorId = vendor[0].id;

        const [products] = await db.query(`SELECT p.*, c.name AS catgory_name   FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.vendor_id = ? ORDER BY p.created_at DESC`, [vendorId]);

        return res.status(200).json({ success: true, products });
    } catch (error) {
        console.error("Get vendor products error:", error);

        return res.status(500).json({
            success: false, message: "Unable to fetch products"
        });
    }
};

// add a product
exports.addProduct = async (req, res) => {
    try {
        const userId = req.user.id;
        const { category_id, name, description, price, discount_price, stock, image } = req.body;

        if (!category_id || !name || !price || stock === undefined) {
            return res.status(400).json({ success: false, message: "Category, product name, price and stock are required" });
        }

        if (!Number.isFinite(Number(price)) || Number(price) <= 0 || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return res.status(400).json({ success: false, message: "Invalid price or stock value" });
        }

        if (discount_price !== undefined && discount_price !== null && discount_price !== "" && (!Number.isFinite(Number(discount_price)) || Number(discount_price) <= 0 || Number(discount_price) >= Number(price))
        ) {
            return res.status(400).json({ success: false, message: "Discount price must be greater than zero and less than regural price" });
        }

        const [vendor] = await db.query("SELECT id FROM vendors WHERE user_id = ?", [userId]);

        if (vendor.length === 0) {
            return res.status(404).json({success: false, message: "Vendor profile not found"});
        }

        const [category] = await db.query("SELECT id FROM categories WHERE id = ? AND status = 'active'", [category_id])

        if(category.length === 0) {
            return res.status(400).json({ success: false, message: "Selected category is not available"});
        }

        const vendorId = vendor[0].id;
        const slug = `${name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") .replace(/^-|-$/g, "")}-${Date.now()}`;

        const [result] = await db.query(`INSERT INTO products (vendor_id, category_id, name, slug, description, price, discount_price, stock, image, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ? 'pending')`, [vendorId, category_id, name.trim(), slug, description || null, Number(price), discount_price ? Number(discount_price) : null, Number(stock), image || null]);

        return res.status(201).json({success: true, message: "Product added successfully. Waiting for admin approval.",
            productId: result.insertId
        });
    } catch(err) {
        console.error("Add product error:", err);

        return res.status(500).json({success : false, message: "Unable to add product"});
    }
};

// update an existing product 
exports.updateProduct = async (req, res) => {
    try {
        const userId = req.user.id;
        const productId = req.params.id;

        const { category_id, name, description, price, discount_price, stock, image } = req.body;

        if(!category_id || !name?.trim() || price === undefined || stock === undefined) {
            return res.status(400).json({ success: false, message: "Required product fields are missing"
            });
        }

        if(!Number.isFinite(Number(price)) || Number(price) <= 0 ||  !Number.isInteger(Number(stock)) || Number(stock) < 0
        ) {
            return res.status(400).json({
                success: false, message: "Invalid price or stock value"
            });
        }

        if(discount_price !== undefined && discount_price !== null &&
            discount_price !== "" && (!Number.isFinite(Number(discount_price)) ||  Number(discount_price) <= 0 ||  Number(discount_price) >= Number(price)) ) {
                return res.status(400).json({ success: false, message: "Invalid discount price"});
            }

            const [vendor] = await db.query("SELECT id FROM vendors WHERE user_id = ?", [userId]);
            if(vendor.length === 0) {
                return res.status(404).json({ success: false, message: "Vendor profile not found"});
            }

            const vendorId = vendor[0].id;
            const [category] = await db.query("SELECT id FROM categories WHERE id = ? AND status = 'active'", [category_id]);

            if(category.length === 0) {
                return res.status(400).json({success: false, message: "Selected category is not available"});
            }

                    const [result] = await db.query( `UPDATE products  SET category_id = ?, name = ?,  description = ?,  price = ?,  discount_price = ?,  stock = ?,  image = ?,  status = 'pending' WHERE id = ? AND vendor_id = ?`, [name.trim(), description || null, Number(price), discount_price ? Number(discount_price) : null, Number(stock), image || null, productId, vendorId]);

                    if(result.affectedRows === 0){
                        return res.status(404).json({success: false, message: "Product not found"});
                    }

                    return res.status(200).json({ success: true, message: "Product updated. It is waiting for admin approval."});
    } catch(err) {
        console.error("Update product error:", err);
        return res.status(500).json({ success: false, message: "Unable to update product"});
    }
};

// Delete 
exports.deleteProduct = async (req, res) => {
    try{
        const userId = req.user.id;
        const productId = req.params.id;

        const [vendor] = await db.query("SELECT id FROM vendors WHERE user_id = ?", [userId]);
        if(vendor.length === 0) {
            return res.status(404).json({success: false, message: "Vendor profile not found"});
        }

        const [result] = await db.query("DELETE FROM products WHERE id = ? AND vendor_id = ?", [productId, vendor[0].id]);

        if(result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Product not found"});
        }
        return res.status(200).json({success: true, message: "Product deleted successfully"});
    } catch(err) {
        console.error("Delete product error:", err);
        return res.status(500).json({success: false, message: "Unable to delete product"});
    }
}