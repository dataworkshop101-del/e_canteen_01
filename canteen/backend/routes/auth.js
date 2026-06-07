const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();

const db = require("../config/db");

router.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = `SELECT u.user_id, u.username, u.password_hash AS password, r.role_name AS role, 
                        e.employee_id, e.full_name, e.email, e.mobile, e.designation, e.profile_image
                 FROM users u
                 JOIN roles r ON u.role_id = r.role_id
                 LEFT JOIN employees e ON u.user_id = e.user_id
                 WHERE u.username = ?`;

    db.query(sql, [username], async (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Server Error",
            });
        }

        if (result.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid Username or Password",
            });
        }

        const user = result[0];

        try {
            if (password !== user.password) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid Username or Password",
                });
            }
            return res.status(200).json({
                success: true,
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role,
                },
            });
        } catch (error) {
            console.error(error);

            return res.status(500).json({
                success: false,
                message: "Password Verification Failed",
            });
        }
    });
});

module.exports = router;