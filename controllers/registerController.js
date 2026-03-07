const bcrypt = require("bcrypt");
const db = require("../config/database");

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // kiểm tra dữ liệu đầu vào
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Vui lòng nhập đầy đủ thông tin"
            });
        }

        // kiểm tra email đã tồn tại chưa
        const [existingUser] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                message: "Email đã tồn tại"
            });
        }

        // mã hóa mật khẩu
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // thêm user vào database
        const [result] = await db.query(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
            [username, email, hashedPassword]
        );

        res.status(201).json({
            message: "Đăng ký thành công",
            userId: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Lỗi server"
        });
    }
};