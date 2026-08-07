import Gallery from '../models/Gallery.js';
import { deleteUploadedFile } from '../utils/deleteFile.js';

// @desc    Get all gallery photos
// @route   GET /api/gallery
export const getGalleryPhotos = async (req, res) => {
  try {
    const photos = await Gallery.find().sort({ createdAt: -1 });
    res.json(photos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a gallery photo
// @route   POST /api/gallery
export const createGalleryPhoto = async (req, res) => {
  try {
    const photo = await Gallery.create(req.body);
    res.status(201).json(photo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a gallery photo
// @route   PUT /api/gallery/:id
export const updateGalleryPhoto = async (req, res) => {
  try {
    if (req.body.imageUrl || req.body.image) {
      const img = req.body.imageUrl || req.body.image;
      const existing = await Gallery.findById(req.params.id);
      if (existing && existing.imageUrl && existing.imageUrl !== img) {
        deleteUploadedFile(existing.imageUrl);
      }
    }
    const photo = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!photo) return res.status(404).json({ message: 'Gallery photo not found' });
    res.json(photo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a gallery photo
// @route   DELETE /api/gallery/:id
export const deleteGalleryPhoto = async (req, res) => {
  try {
    const photo = await Gallery.findByIdAndDelete(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Gallery photo not found' });
    if (photo.imageUrl) {
      deleteUploadedFile(photo.imageUrl);
    }
    res.json({ message: 'Gallery photo deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
