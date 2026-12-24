const express = require("express");
const router = express.Router();
const { getMyShop, updateMyShop } = require("../controllers/vendorController");
 
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole  = require("../middleware/roleMiddleware")

router.use(authMiddleware);
router.use(authorizeRole("vendor"));

router.get("/shop", getMyShop);
router.put("/shop", updateMyShop)

module.exports = router;