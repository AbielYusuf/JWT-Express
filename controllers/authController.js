import connection from "../db.js";
import jwt from "jsonwebtoken";

export async function login(req, res) {
    if (!req.body.username || !req.body.password) {
        return res.status(400).json({ 
            message: "Username and password are required" 
        });
    }

    const [users] = await connection.query(
        "SELECT * FROM users WHERE username = ?",
        [req.body.username]
    )

    if (!users.length) {
        return res.status(404).json({
            message: "login failed!"
        });
    }

    if (req.body.password != users[0].password) {
        return res.status(404).json({
            message: "login failed!"
        });
    }

    const token = jwt.sign(users[0], "secretkey");

    return res.json({
        message: "login success!",
        token: token 
    });
}