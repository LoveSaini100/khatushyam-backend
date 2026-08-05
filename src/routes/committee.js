import express from 'express';
import { getCommitteeMembers, createCommitteeMember, updateCommitteeMember, deleteCommitteeMember } from '../controllers/committeeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCommitteeMembers);
router.post('/', protect, createCommitteeMember);
router.put('/:id', protect, updateCommitteeMember);
router.delete('/:id', protect, deleteCommitteeMember);

export default router;
