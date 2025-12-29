import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import paymentRoutes from './routes/paymentRoutes.js';

// Load environment variables from .env
dotenv.config();

const app = express();

// 1. Middleware
// CORS allows your frontend at port 3000 to talk to this backend at port 5000
app.use(cors()); 
app.use(express.json());
// URLencoded is necessary to read the data PayU sends back in the callback
app.use(express.urlencoded({ extended: true }));

// 2. Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected Successfully'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// 3. Routes
app.use('/api/payments', paymentRoutes);

// 4. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`🔗 Ngrok should be tunneling to http://localhost:${PORT}`);
});