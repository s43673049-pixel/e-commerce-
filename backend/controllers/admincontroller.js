
const db = require("../config/db");

// dashboard
exports.getDashboardStats = async (req, res) => {
    try {
        const [users] = await db.query("SELECT COUNT(*) AS totalUsers FROM users");
        const [vendors] = await db.query("SELECT COUNT(*) AS totalVendors FROM vendors");
         const [products] = await db.query(
            "SELECT COUNT(*) AS totalProducts FROM products"
        );
        const [orders] = await db.query( "SELECT COUNT(*) AS totalOrders FROM orders"
        );

        res.status(200).json({
            success: true,
            stats: {
                totalUsers: users[0].totalUsers,
                totalVendors: vendors[0].totalVendors,
                totalProducts: products[0].totalProducts,
                totalOrders: orders[0].totalOrders
            }
        });

    } catch (error) {
        console.error("Dashboard Stats Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch dashboard statistics"
        });
    }
}

// get all users
exports.getAllUsers = async (req, res) => {
    try {
        const [users] = await db.query(`SELECT id, name, email, phone, role, status, created_at FROM users ORDER BY created_at DESC `);
        res.status(200).json({
            success: true,
            users
        });

    } catch (error) {
        console.error("Get Users Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch users"
        });
    }
};

// update user status
exports.updateUserStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ["active", "inactive", "blocked"];
        if(!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid user status"
            });
        }

        const [result] = await db.query("UPDATE users SET status = ? WHERE id = ? AND role !='admin'", [status, id]);

        if(result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found or cannot be modified"
            });
        }

        res.json({ success: true, message: "User status updated successfully" });

    } catch(error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to update user status"
        });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try{
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM users WHERE id = ? AND role != 'admin'",
            [id]
        );

        if(result.affectedRows === 0) {
            return res.status(404).json({
                message:"User not found or cannot be deleted"
            });
        }

        res.json({ success: true, message: "User deleted successfully" });
    } catch(error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to delete user. Related records may exist."
        });
    }
};

// get all vendors
exports.getAllVendors = async (req, res) => {
     try {
        const [vendors] = await db.query(`
            SELECT v.id AS vendor_id,
            v.shop_name,
            v.shop_description,
            v.approval_status,
            v.created_at,
            u.id AS user_id,
            u.name,
            u.email,
            u.phone,
            u.status AS user_status FROM vendors v
            INNER JOIN users u ON v.user_id = u.id
            ORDER BY v.created_at DESC`);

            res.json({ success: true, vendors});
   } catch (error) {
    console.error("Get Vendors Error:", error);

    res.status(500).json({ message: "Unable to fetch vendors"});
   }
};

// update vendor approval
exports.updateVendorApprroval = async (req, res) => {
    try{
        const { id } = req.params;
        const { approval_status } = req.body;

        const allowedStatuses = ["approved", "rejected", "pending"];

        if(!allowedStatuses.includes(approval_status)) {
            return res.status(400).json({
                message: "Invalid approval status"
            });
        }

         const [result] = await db.query(
            "UPDATE vendors SET approval_status = ? WHERE id = ?",
            [approval_status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Vendor not found"
            });
        }

        res.json({
            success: true,
            message: "Vendor approval updated successfully"
        });

    } catch (error) {
        console.error("Vendor Approval Error:", error);

        res.status(500).json({
            message: "Unable to update vendor approval"
        });
    }
};
//   get all  products
exports.getAllProducts = async (req, res) => {
    try {
        const [products] = await db.query(`SELECT p.id, p.name, p.price, p.discount_price, p.stock, p.status, p.created_at, v.shop_name, c.name AS category_name FROM products p
            LEFT JOIN vendors v ON p.vendor_id = v.id
            LEFT JOIN categories c ON p.category_id = c.id
            ORDER BY p.created_at DESC`);

            res.status(200).json({success: true, products});
    } catch (error) {
        console.error("Get Products Error:", error);

        res.status(500).json({message: "Unable to fetch products"});
    }
};

// update product approval status
exports.updateProductStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ["pending", "approved", "rejected"];
        if(!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid product status"});
        }

        const [result] = await db.query(
  "UPDATE products SET status = ? WHERE id = ?",
  [status, id]
);

            if(result.affectedRows === 0) {
                return res.status(404).json({message:"Product not found"});
            }
                res.json({sucess: true, message: "Product status updated suceessfully"});
            
        } catch (error) {
                console.error("Product Status Error:", error);
                res.status(500).json({message: "Unable to product status"});
            }
        }
  
        // get all categories
        exports.getAllCategories = async (req, res) => {
            try {
                const [categories] = await db.query( `SELECT FROM categories ORDER BY created_at DESC`);
                res.status(200).json({ success: true, categories });
            } catch (error) {
                console.log("Get Categories Error:", error);
                res.status(500).json({success: false, message: "Unable to fetch categories"});
            }
        };

        // add category
        exports.addCategory = async (req, res) => {
            try {
                const { name, slug, image } = req.body;

                if(!name || !slug) {
                    return res.status(400).json({
                        success: false,
                        message: "Category name and slug are required",
                    });
                }

                const [existing] = await db.query("SELECT id FROM categories WHERE slug = ?", [slug]);

                if(existing.length > 0) {
                    return res.status(409).json({success: false,
                        message: "Category slug already exists",
                    });
                }

                const [result] = await db.query(`INSERT INTO categories (name, slug, image, status) VALUES (?, ?, ?, ?)`, [name, slug, image || null, "active"]);

                res.status(201).json({
                    success: true,
                    message: "category added successfully",
                    categoryId: result.insertId,
                });
            } catch(err) {
                console.log ("Add Category Error:", err);
                res.status(500).json({ success: false,
                    message: "Unable to add category",
                });
            }
        };

        // update category
        exports.updateCategory = async (req, res) => {
            try {
                const { id } = req.params;
                const { name, slug, image, status } = req.body; 

                if(!name || !slug) {
                    return res.status(400).json({
                        success: false,
                        message: "Category name and slug are required",
                    });
                }
                const [existing] = await db.query("SELECT id FROM categories WHERE slug = ?  AND id != ?", [slug, id]);

                if(existing.length > 0) {
                    return res.status(409).json({
                        success: false,
                        messsage: "Category slug already exists",
                    });
                }

                const [result] = await db.query(`UPDATE categories SET name = ?, slug = ?, image = ?, status = ? WHERE id = ?, [name, slug, image || null, status || "active", id] `);

                if (result.affectedRows === 0) {
                    return res.status(404).json({ success: false,
                        message: "Category not found",
                    });
                }
                res.status(200).json({ success: true,
                    message: "Category updated successfully",
                });
            } catch(err) {
                console.log("update category error:", err);
                res.status(500).json({
                    success: false,
                    message: "Unable to update category"
                });
            }
        };

        // delete category
        exports.deleteCategory = async (req, res) => {
            try {
                const { id } = req.params;

                const [result] = await db.query("DELETE FROM categories WHERE id = ?", [id]);

                if(result.affectedRows === 0) {
                    return res.status(404).json({
                        success: false,
                        message: "Category not found"
                    });
                }
                res.status(200).json({
                    success: true,
                    message: "category deleted successfully"
                });
            } catch (err) {
                console.log("Delete Category Error:", err);
                res.status(500).json({
                    success: false,
                    message: "Unable to delete category. It may be used by existing products."
                });
            }
        };

        // get all orders
        exports.getAllOrder = async (req, res) => {
            try{
                const [orders] = await db.query(`SELECT o.id, o.user_id, o.total_amount, o.payment_status, o.order_status, o.created_at, u.name AS customer_name, u.email AS customer_email FROM orders o
                    JOIN user u ON o.user_id = u.id ORDER BY o.created_at DESC`);

                    res.status(200).json({
                        success: true, orders
                    });
            } catch (error) {
                console.error("Get Orders Error:", error)
                res.status(500).json({ success: false, message: "Unable to fetch orders"});
            }
        };
        // update order status
        exports.updateOrderStatus = async (req, res) => {
            try {
                const { id } = req.params;
                const { order_status } = req.body;
                const allowedStatuses = ["pending", "processing", "shipped", "delivered", "cancelled",];

                if(!allowedStatuses.includes(order_status)) {
                    return res.status(400).json({ success: false, message: "Invalid order status"});
                }

                const [result] = await db.query("UPDATE orders SET order_status = ? WHERE id = ?", [order_status, id]);

                if(result.affectedRows === 0) {
                    return res.status(404).json({
                        success: false, message: "Order not found"
                    });
                }

            res.status(200).json({success: true, message: "Order status updated successfully",});
            } catch (error) {
                console.error("update Order Error: ", error);
                
                res.status(500).json({
                    success: false, message: "Unable to update order status",
                });
            }
        };