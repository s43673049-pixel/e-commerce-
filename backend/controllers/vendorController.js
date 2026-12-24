const db = require("../config/db");

exports.getMyShop = async (req, res) => {
    try {
        const userId = req.user.id;
        const [vendors] = await db.query(`SELECT id, user_id, shop_name, shop_description, shop_logo, address, approval_status, created_at FROM vendors WHERE user_id = ?`, [userId]);

        if (vendors.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Shop profile not found. Please create your vendor profile first."
            });
        }

        return res.status(200).json({ success: true, shop: vendors[0] });
    } catch (err) {
        console.error("GET shop error:", err);

        return res.status(500).json({ success: false, message: "Server error while fetching shop detalis" });
    }
};

exports.updateMyShop = async (req, res) => {
    try {
        const userId = req.user.id;
        const { shop_name, shop_description, shop_logo, address } = req.body;

        if (!shop_name.trim()) {
            return res.status(400).json({ success: false, message: "Shop name is required" });
        }

        const [vendors] = await db.query("SELECT id FROM vendors WHERE user_id = ?", [userId]);

        if (vendors.length === 0) {
            return res.status(404).json({ success: false, message: "Vendor shop profile not found" });
        }

        await db.query(`UPDATE vendors SET shop_name = ?, shop_description = ?, shop_logo = ?, address = ? WHERE user_id = ?`, [shop_name.trim(), shop_description || null, shop_logo || null, address || null, userId]);

        const [updateShop] = await db.query(`SELECT id, user_id, shop_name, shop_description, shop_logo, address, approval_status, created_at FROM vendors  WHERE user_id = ?`, [userId])

        return res.status(200) .json({ success: true, message: "Shop details update successfully", shop: updateShop[0]});
    } catch(err) {
        console.err("Update shop errror:", err);

        return res.status(500).json({ success: false, message: "server error updating shop details"});
    }
};