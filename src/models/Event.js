import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    default: 'Temple Premises, Chhutmalpur',
  },
  imageUrl: {
    type: String,
  },
  type: {
    type: String,
    enum: ['Festival', 'Puja', 'Aarti', 'Kirtan'],
    default: 'Festival',
  },
}, {
  timestamps: true,
});

const Event = mongoose.model('Event', eventSchema);
export default Event;
