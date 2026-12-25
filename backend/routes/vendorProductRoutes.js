const express = require("express");
const router = express.Router();

const { getMyProducts, addProduct, updateProduct, deleteProduct } = require("../controllers/vendorProductController")
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

router.use(authMiddleware);
router.use(authorizeRole("vendor"));

router.get("/product", getMyProducts);
router.post("/product", addProduct);
router.put("/product/:id", updateProduct);
router.delete("/product/:id", deleteProduct);

module.exports = router;