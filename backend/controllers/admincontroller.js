const { success } = require("zod");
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

        const allowedStatuses = ["appproved", "rejected", "pending"];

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
   