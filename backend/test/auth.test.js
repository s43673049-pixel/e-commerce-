const assert = require("node:assert/strict");
const test = require("node:test");
const bcrypt = require("bcryptjs");
const db = require("../config/db");
const { login } = require("../controllers/authController");
const authorizeRole = require("../middleware/roleMiddleware");
const protect = require("../middleware/authMiddleware");
const jwt = require("jsonwebtoken");

const createResponse = () => ({
    statusCode: 200,
    body: undefined,
    status(code) {
        this.statusCode = code;
        return this;
    },
    json(body) {
        this.body = body;
        return this;
    }
});

test("login compares against the stored password hash", async () => {
    const originalQuery = db.query;
    const passwordHash = await bcrypt.hash("correct-password", 4);
    process.env.JWT_SECRET = "test-only-secret";
    db.query = async () => [[{
        id: 1,
        name: "Test User",
        email: "test@example.com",
        password_hash: passwordHash,
        role: "customer",
        status: "active"
    }]];

    try {
        const response = createResponse();
        await login({
            body: { email: "test@example.com", password: "correct-password" }
        }, response);

        assert.equal(response.statusCode, 200);
        assert.equal(response.body.user.id, 1);
        assert.ok(response.body.token);
    } finally {
        db.query = originalQuery;
    }
});

test("auth middleware rejects requests without a bearer token", () => {
    const response = createResponse();

    protect({ headers: {} }, response, () => {
        assert.fail("next should not be called");
    });

    assert.equal(response.statusCode, 401);
});

test("admin role middleware rejects non-admin users", () => {
    const response = createResponse();
    const authorizeAdmin = authorizeRole("admin");

    authorizeAdmin({ user: { role: "customer" } }, response, () => {
        assert.fail("next should not be called");
    });

    assert.equal(response.statusCode, 403);
});

test("admin router loads with its CommonJS dependencies", () => {
    assert.ok(require("../routes/adminRoutes"));
});
