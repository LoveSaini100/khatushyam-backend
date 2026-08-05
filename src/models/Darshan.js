import mongoose from 'mongoose';

const darshanSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  description: {
    type: String,
  },
}, {
  timestamps: true,
});

const Darshan = mongoose.model('Darshan', darshanSchema);
export default Darshan;
