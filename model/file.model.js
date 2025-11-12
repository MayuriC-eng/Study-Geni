import mongoose from 'mongoose';

const FileSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    subject: { type: String },
    fileUrl: { type: String, required: true }, 
    fileType: { type: String },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

export default mongoose.model('File', FileSchema);