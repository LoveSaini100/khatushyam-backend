import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  donorName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  fundType: {
    type: String,
    enum: ['Anna Daan', 'Gau Seva', 'Temple Construction', 'General'],
    required: true,
  },
  transactionId: {
    type: String,
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Completed', 'Failed'],
    default: 'Pending',
  },
  paymentId: {
    type: String,
  },
}, {
  timestamps: true,
});

const Donation = mongoose.model('Donation', donationSchema);
export default Donation;
