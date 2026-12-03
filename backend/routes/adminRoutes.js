const express = require("express");
const router = express.Router();

const { getDashboardStats, getAllUsers, updateUserStatus, deleteUser, getAllVendors, updateVendorApprroval } = require("../controllers/admincontroller");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

router.get("/dashboard-stats", authMiddleware, authorizeRole("admin"), getDashboardStats);
router.get("/users", authMiddleware, authorizeRole("admin"), getAllUsers);

router.patch("/users/:id/status", authMiddleware, authorizeRole("admin"), updateUserStatus);

router.delete("/users/:id", authMiddleware, authorizeRole("admin"), deleteUser);

router.get("/vendors", authMiddleware, authorizeRole("admin"), getAllVendors);

router.patch("/vendors/:id/approval", authMiddleware, authorizeRole("admin"), updateVendorApprroval)

module.exports = router;