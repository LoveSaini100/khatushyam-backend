import express from 'express';
import {
  getGalleryPhotos,
  createGalleryPhoto,
  updateGalleryPhoto,
  deleteGalleryPhoto
} from '../controllers/galleryController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getGalleryPhotos)
  .post(protect, createGalleryPhoto);

router.route('/:id')
  .put(protect, updateGalleryPhoto)
  .delete(protect, deleteGalleryPhoto);

export default router;
