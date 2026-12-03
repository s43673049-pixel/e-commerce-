const express = require("express");
const router = express.Router();
const { getDashboardStats, getALLUSers } = require("../controllers/admincontroller");
const authMiddleware = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.get("/dashboard-stats", authMiddleware, authorizeRoles("admin"), getDashboardStats);
router.get("/users", authMiddleware, authorizeRoles("admin"), getALLUSers);

module.exports = router;