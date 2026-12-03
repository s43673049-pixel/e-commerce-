const db = require("../config/db.js");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken.js");

// registration
exports.register = async (req, res) => {
    try {
        const { name, email, password, phone } =  req.body;

        if(!name || !email || !password) {
            return res.status(400).json({ 
                message: "All required fields must be filled"
            });
        }

        if(password.length < 8) {
            return res.status(400).json({
                message: "password must be at least 8 characters"
            });
        }

        const [existingUser] = await db.query("SELECT id FROM users WHERE email = ?", [email]);

        if(existingUser.length > 0) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

         const sql = `
            INSERT INTO users
            (name, email, password_hash, phone, role)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            name,
            email,
            hashedPassword,
            phone || null,
            "customer"
        ]);


        const user = {
            id: result.insertId,
            name,
            email,
            role: "customer"
        };

        const token = generateToken(user);

        res.status(201).json({
            message: "Registration successful",
            token,
            user
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
};

// login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if(!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
    }
    const [users] = await db.query(
        "SELECT id, name, email, password_hash, role, status FROM users WHERE email = ?",
        [email]
    );

    if(users.length === 0) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const user = users[0];

    if(user.status !== "active") {
        return res.status(403).json({
            message: "Your account is not active"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if(!isMatch) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const token = generateToken(user);
    res.json({
        message: "Login successful",
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
} catch (error) {
    console.error(error);
    res.status(500).json({
        message: "Server error"
    });
}
};
   