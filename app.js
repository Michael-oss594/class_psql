import express from 'express';
import dotenv from 'dotenv';
import mentorRoutes from './routes/mentorRoutes.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use('/api/v1', mentorRoutes)

app.get('/', (req, res) => {
    res.send("Home")
})


export default app;