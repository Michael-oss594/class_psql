import * as db from './db.js';

const mentorService = {
    // Create 
    async createMentor(mentorData) {
        const { id, fullname, email, dob } = mentorData;
        const sql = 'INSERT INTO users (id, fullname, email, dob) VALUES ($1, $2, $3, $4) RETURNING *';
        const { rows } = await db.query(sql, [id, fullname, email, dob]);
        return rows[0];
    },

    // Get All
    async findAll() {
        const sql = 'SELECT * FROM users ORDER BY dob DESC';
        const { rows } = await db.query(sql);
        return rows;
    }
}

export default mentorService;