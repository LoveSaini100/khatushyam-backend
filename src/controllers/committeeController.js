import Committee from '../models/Committee.js';
import { deleteUploadedFile } from '../utils/deleteFile.js';

export const getCommitteeMembers = async (req, res) => {
  try {
    const members = await Committee.find().sort({ order: 1, createdAt: 1 });
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCommitteeMember = async (req, res) => {
  try {
    const newMember = await Committee.create(req.body);
    res.status(201).json(newMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateCommitteeMember = async (req, res) => {
  try {
    const newPhoto = req.body.photo || req.body.image || req.body.imageUrl;
    if (newPhoto) {
      const existingMember = await Committee.findById(req.params.id);
      const oldPhoto = existingMember?.photo || existingMember?.image || existingMember?.imageUrl;
      if (oldPhoto && oldPhoto !== newPhoto) {
        deleteUploadedFile(oldPhoto);
      }
    }
    const member = await Committee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!member) return res.status(404).json({ message: 'Member not found' });
    res.status(200).json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteCommitteeMember = async (req, res) => {
  try {
    const member = await Committee.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ message: 'Member not found' });
    
    // Delete image file from /uploads folder using model's photo field
    const photoUrl = member.photo || member.image || member.imageUrl;
    if (photoUrl) {
      deleteUploadedFile(photoUrl);
    }

    res.status(200).json({ message: 'Member deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

