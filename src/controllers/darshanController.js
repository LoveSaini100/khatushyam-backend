import Darshan from '../models/Darshan.js';
import { deleteUploadedFile } from '../utils/deleteFile.js';

// @desc    Get all darshans
// @route   GET /api/darshan
export const getDarshans = async (req, res) => {
  try {
    const darshans = await Darshan.find().sort({ date: -1 });
    res.json(darshans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a darshan
// @route   POST /api/darshan
export const createDarshan = async (req, res) => {
  try {
    const darshan = await Darshan.create(req.body);
    res.status(201).json(darshan);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a darshan
// @route   PUT /api/darshan/:id
export const updateDarshan = async (req, res) => {
  try {
    if (req.body.imageUrl || req.body.image) {
      const img = req.body.imageUrl || req.body.image;
      const existing = await Darshan.findById(req.params.id);
      if (existing && existing.imageUrl && existing.imageUrl !== img) {
        deleteUploadedFile(existing.imageUrl);
      }
    }
    const darshan = await Darshan.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!darshan) return res.status(404).json({ message: 'Darshan not found' });
    res.json(darshan);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a darshan
// @route   DELETE /api/darshan/:id
export const deleteDarshan = async (req, res) => {
  try {
    const darshan = await Darshan.findByIdAndDelete(req.params.id);
    if (!darshan) return res.status(404).json({ message: 'Darshan not found' });
    if (darshan.imageUrl) {
      deleteUploadedFile(darshan.imageUrl);
    } else if (darshan.image) {
      deleteUploadedFile(darshan.image);
    }
    res.json({ message: 'Darshan deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
