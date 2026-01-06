import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
    txnid: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    workshopKey: { type: String, required: true }, // Will store 'workshop1', 'workshop2', etc.
    amount: Number,
    status: { type: String, default: 'initiated' },
    payuResponse: Object 
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);