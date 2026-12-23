const express = require("express");
const router = express.Router();

const { getDashboardStats, getAllUsers, updateUserStatus, deleteUser, getAllVendors, updateVendorApprroval, getAllProducts, updateProductStatus,   getAllCategories, addCategory, updateCategory, deleteCategory, getAllOrder, updateOrderStatus } = require("../controllers/admincontroller");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

//dashboard 
router.get("/dashboard-stats", authMiddleware, authorizeRole("admin"), getDashboardStats);

// Return all users.
router.get("/users", authMiddleware, authorizeRole("admin"), getAllUsers);

// Update a user's status 
router.patch("/users/:id/status", authMiddleware, authorizeRole("admin"), updateUserStatus);

// Delete a user
router.delete("/users/:id", authMiddleware, authorizeRole("admin"), deleteUser);

// Return all vendors.
router.get("/vendors", authMiddleware, authorizeRole("admin"), getAllVendors);

// Update a vendor's status 
router.patch("/vendors/:id/approval", authMiddleware, authorizeRole("admin"), updateVendorApprroval);

// get all products
router.get("/products", authMiddleware, authorizeRole("admin"),  getAllProducts);

// update product status
router.patch("/products/:id/status", authMiddleware, authorizeRole("admin"), updateProductStatus)

// category
router.get("/categories", authMiddleware, authorizeRole("admin"), getAllCategories);

router.post("/categories", authMiddleware, authorizeRole("admin"), addCategory);

router.put("/categories/:id", authMiddleware, authorizeRole("admin"), updateCategory);

router.delete("/categories/:id", authMiddleware, authorizeRole("admin"), deleteCategory);

// order
router.get("/orders", authMiddleware, authorizeRole("admin"), getAllOrder);
router.patch("/orders/:id/status", authMiddleware, authorizeRole("admin"), updateOrderStatus);


module.exports = router;