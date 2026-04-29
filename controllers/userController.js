import bcrypt from "bcrypt"
import connection from '../db.js'

export async function getUsers(req, res) {
    try {
        const [users] = await connection.query(`
            SELECT 
            users.id,
            users.username,
            users.email,
            ifnull(tasks.title, 'Belum ada task') as title,
            ifnull(tasks.description, 'Belum ada task') as description
            FROM users
            LEFT JOIN tasks ON users.id = tasks.user_id
        `)

        res.status(200).json({
            ok: true,
            message: 'Berhasil mendapatkan data user dan task',
            data: users
        })

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal mendapatkan data'
        })
    }
}

export async function getUserById(req, res) {
    try {
        const { id } = req.params

        const [user] = await connection.query(
            'select * from users where id = ?'
            , [id]
        )

        if (user.length === 0) {
            return res.status(404).json({
                ok: false,
                message: 'User tidak ditemukan',
            })
        }

        res.status(200).json({
            ok: true,
            message: 'Berhasil mendapatkan data user',
            data: user
        })

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal mendapatkan data user',
        })
    }
}

export async function createUser(req, res) {
    try {
        const { username, email, password } = req.body

        const hashedPassword = await bcrypt.hash(password, 10)

        if (!username || !email || !password) {
            return res.status(400).json({
                ok: false,
                message: 'Username, email, dan password harus diisi',
            })
        }

        if (password.length < 5) {
            return res.status(400).json({
                ok: false,
                message: 'Password harus memiliki minimal 5 karakter',
            })
        }

        if (!email.includes('@')) {
            return res.status(400).json({
                ok: false,
                message: 'Email tidak valid',
            })
        }

        const [result] = await connection.query(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        )

        res.status(201).json({
            ok: true,
            message: 'Berhasil membuat data user',
            data: {
                id: result.insertId,
                username,
                email
            }
        })

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal membuat data user',
        })
    }
}

export async function deleteUser(req, res) {
    try {
        const { id } = req.params

        const [result] = await connection.query(
            'DELETE FROM users WHERE id = ?',
            [id]
        )
        if (result.affectedRows === 0) {
            return res.status(404).json({
                ok: false,
                message: 'User tidak ditemukan',
            })
        }

        res.status(200).json({
            ok: true,
            message: 'Berhasil menghapus data user',
        })

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal menghapus data user',
        })
    }
}

export async function updateUser(req, res) {
    try {
        const { id } = req.params

        const { username, email, password } = req.body

        if (!username || !email || !password) {
            return res.status(400).json({
                ok: false,
                message: 'Username, email, dan password harus diisi',
            })
        }

        if (password.length < 5) {
            return res.status(400).json({
                ok: false,
                message: 'Password harus memiliki minimal 5 karakter',
            })
        }

        if (!email.includes('@')) {
            return res.status(400).json({
                ok: false,
                message: 'Email tidak valid',
            })
        }

        const [result] = await connection.query(
            'UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?',
            [username, email, password, id]
        )
        if (result.affectedRows === 0) {
            return res.status(404).json({
                ok: false,
                message: 'User tidak ditemukan',
            })
        }

        res.status(200).json({
            ok: true,
            message: 'Berhasil memperbarui data user',
        })

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal memperbarui data user',
        })
     }
}