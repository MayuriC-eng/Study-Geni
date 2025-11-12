import File from '../model/file.model.js';
import cloudinary from '../config/cloud.js'; 

export const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded.' });
        }
        
        const base64File = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

        const result = await cloudinary.uploader.upload(base64File, { 
            resource_type: "raw", 
            folder: "study_materials"
        });
        
        const newFile = await File.create({
            title: req.body.title,
            description: req.body.description,
            subject: req.body.subject,
            fileUrl: result.secure_url,
            fileType: req.file.mimetype,
            createdBy: req.user._id 
        });

        res.status(201).json({ message: 'Material uploaded successfully', file: newFile });
    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ message: 'File upload failed or server error.' });
    }
};

export const getAllFiles = async (req, res) => {
    try {
        const query = req.user.role === 'teacher' ? { createdBy: req.user._id } : {};
        
        const files = await File.find(query).populate('createdBy', 'name email');
        res.json(files);
    } catch (error) {
        console.error('Error fetching all files:', error);
        res.status(500).json({ message: 'Failed to retrieve files.' });
    }
};

export const getFileDetails = async (req, res) => {
    try {
        const file = await File.findById(req.params.id).populate('createdBy', 'name');
        
        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }
        
        res.json(file);
    } catch (error) {
        console.error('Error fetching file details:', error);
        res.status(500).json({ message: 'Failed to retrieve file details.' });
    }
};