import express from 'express';
import { createDonation, getDonations, deleteDonation, getDonationsByEmail, generateReceipt } from '../controllers/donationController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(protect, getDonations)
  .post(createDonation);

router.route('/donor/:email').get(getDonationsByEmail);
router.route('/:id/receipt').get(generateReceipt);

router.route('/:id').delete(protect, deleteDonation);

export default router;
