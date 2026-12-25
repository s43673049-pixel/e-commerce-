const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db.js");
const authRoutes = require("./routes/authRoutes.js");
const adminRoutes = require("./routes/adminRoutes.js");
const vendorRoutes = require("./routes/vendorRoutes.js");
const vendorProductRoutes = require("./routes/vendorProductRoutes.js")

const app =express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vendor", vendorRoutes);
app.use("/api/vendor", vendorProductRoutes);


app.get("/", (req, res) => {
    res.send("Multi-Vendor E-commerce API Running successfully!");
});


db.query("SELECT 1")
.then(() => console.log("Database connected successfully!"))
.catch((err) => console.error("Database connection failed:", err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
