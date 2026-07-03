import { builtinModules } from "node:module";
import { pool } from "../db/pool.js";


//CRUD de usuarios

// obtener todos los usuarios
export const findAll = async () => {
    const [rows] = await pool.execute('SELECT * from users ORDER BY NAME');
    console.log(rows);
}

// obtenemos un usuario por su id
export const findById = async (id) => {
    const [rows] = await pool.execute('SELECT * FROM users WHERE id = ?', [id])
    return rows[0];
}

// crear un usuario
export const createUser = async ({name, email}) => {
    const [result] = await pool.execute(
        'INSERT INTO users (name, email) VALUES (?, ?)', 
        [name, email]
    );
    
    return await findById(result.insertId);
}

//update

export const updateUser = async (id, {name, email}) => {
    const fields = [];
    const values = [];

    if (name !== undefined) {
        fields.push('name = ?'); 
        values.push(name);
    }
    
    if (email !== undefined) {
        fields.push('email = ?'); 
        values.push(email);
    }

    if (fields.length === 0) return await findById(id);

    values.push(id);

    await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
    
    return await findById(id);
}

export const removeUser = async (id) => {
    const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    
    return result.affectedRows > 0; 
}

