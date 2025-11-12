import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import userRoutes from './routes/user.routes.js';
import fileRoutes from './routes/file.routes.js';

dotenv.config();

connectDB();

const app = express();

app.use(express.json()); 

app.use('/api/auth', userRoutes); 
app.use('/api/files', fileRoutes);

app.get('/', (req, res) => {
    res.send('StudyGeni E-Learning Backend is running.');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));