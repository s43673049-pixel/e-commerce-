const db = require("../config/db");

exports.getDashboardStats = async (req, res) => {
    try {
        const [users] = await db.query("SELECT COUNT(*) AS totalUsers FROM users");
        const [vendors] = await db.query("SELECT COUNT(*) AS toatalVendors FROM vendors ");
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

exports.getALLUSers = async (req, res) => {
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

