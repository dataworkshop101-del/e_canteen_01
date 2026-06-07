const db = require("../config/db");

exports.login = async (req, res) => {
    try {
        console.log("Request Body:", req.body);

        const { username, password } = req.body;

        const [rows] = await db.query(
            `SELECT u.user_id, u.username, u.password_hash AS password, r.role_name AS role, 
                    e.employee_id, e.full_name, e.email, e.mobile, e.designation, e.profile_image
             FROM users u
             JOIN roles r ON u.role_id = r.role_id
             LEFT JOIN employees e ON u.user_id = e.user_id
             WHERE u.username = ?`,
            [username]
        );

        console.log("Rows Found:", rows);

        if (rows.length === 0) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }

        const user = rows[0];

        console.log("DB Password:", user.password);
        console.log("Entered Password:", password);

        if (user.password !== password) {
            return res.json({
                success: false,
                message: "Invalid Password"
            });
        }

        return res.json({
            success: true,
            user: {
                employee_id: user.employee_id,
                username: user.username,
                full_name: user.full_name,
                role: user.role,
                email: user.email,
                mobile: user.mobile,
                designation: user.designation,
                profile_image: user.profile_image
            }
        });

    } catch (error) {
        console.error("LOGIN ERROR:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};