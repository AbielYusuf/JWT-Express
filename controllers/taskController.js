import connection from "../db.js";

export async function getTasks(req, res) {
    try {
        const [tasks] = await connection.query(
            'SELECT * FROM tasks'
        )

        res.status(200).json({
            ok: true,
            message: 'Berhasil mendapatkan data task',
            data: tasks
        })

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal mendapatkan data task'
        })
    }
}

export async function createTask(req, res) {
    try {
        const { title, description, user_id } = req.body

        if (!title) {
            return res.status(400).json({
                ok: false,
                message: 'Title harus diisi',
            })
        }

        if (!user_id) {
            return res.status(400).json({
                ok: false,
                message: 'Task harus memiliki user',
            })
        }

        const [result] = await connection.query(
            'INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)',
            [title, description, user_id]
        )

        res.status(201).json({
            ok: true,
            message: 'Berhasil membuat data task',
            data: {
                id: result.insertId,
                title,
                description,
                user_id
            }
        })  
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal membuat data task',
        })
    }
}

export async function deleteTask(req, res) {
    try {
        const { id } = req.params

        const [result] = await connection.query(
            'DELETE FROM tasks WHERE id = ?',
            [id]
        )
        if (result.affectedRows === 0) {
            return res.status(404).json({
                ok: false,
                message: 'Task tidak ditemukan',
            })
        }
        res.status(200).json({
            ok: true,
            message: 'Berhasil menghapus data task',
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal menghapus data task',
        })
    }
}

export async function updateTask(req, res) {
    try {
        const { id } = req.params

        const { title, description } = req.body
        
        if (!title) {
            return res.status(400).json({
                ok: false,
                message: 'Title harus diisi',
            })
        }

        if (!user_id) {
            return res.status(400).json({
                ok: false,
                message: 'Task harus memiliki user',
            })
        }

        const [result] = await connection.query(
            'UPDATE tasks SET title = ?, description = ? WHERE id = ?',
            [title, description, id]
        )
        if (result.affectedRows === 0) {
            return res.status(404).json({
                ok: false,
                message: 'Task tidak ditemukan',
            })
        }
        res.status(200).json({
            ok: true,
            message: 'Berhasil mengupdate data task',
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Gagal mengupdate data task',
        })
    }
}   