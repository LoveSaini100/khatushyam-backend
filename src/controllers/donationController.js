import Donation from '../models/Donation.js';
import PDFDocument from 'pdfkit';

// @desc    Create a new donation
// @route   POST /api/donations
export const createDonation = async (req, res) => {
  try {
    const donationData = { ...req.body, paymentStatus: 'Completed' };
    const donation = await Donation.create(donationData);
    const donationObj = donation.toObject ? donation.toObject() : donation;
    res.status(201).json({
      ...donationObj,
      _id: donation._id,
      orderId: 'pay_mock_' + Math.floor(Math.random() * 1000000)
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all donations (admin)
// @route   GET /api/donations
export const getDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a donation
// @route   DELETE /api/donations/:id
export const deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    res.json({ message: 'Donation deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get donations by email (donor dashboard)
// @route   GET /api/donations/donor/:email
export const getDonationsByEmail = async (req, res) => {
  try {
    const donations = await Donation.find({ email: req.params.email }).sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate 80G Receipt PDF
// @route   GET /api/donations/:id/receipt
export const generateReceipt = async (req, res) => {
  try {
    let donation;
    try {
      donation = await Donation.findById(req.params.id);
    } catch (e) {
      // Ignore
    }

    if (!donation) {
      // Mock data if DB is down or invalid ID
      donation = {
        _id: req.params.id || 'mock_don_1',
        donorName: 'Devotee',
        email: 'devotee@example.com',
        transactionId: 'UPI1234567890',
        amount: 5100,
        fundType: 'Temple Construction',
        paymentStatus: 'Completed',
        createdAt: new Date()
      };
    }

    if (donation.paymentStatus !== 'Completed') {
      return res.status(400).json({ message: 'Donation payment is not completed yet.' });
    }

    const doc = new PDFDocument({ margin: 50 });
    const filename = `Receipt_${donation._id}.pdf`;
    
    res.setHeader('Content-disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-type', 'application/pdf');

    doc.pipe(res);

    // Temple Header
    doc
      .fontSize(24)
      .text('Shree Khatu Shyam Temple', { align: 'center' })
      .fontSize(12)
      .text('Chhutmalpur Dham, Uttar Pradesh', { align: 'center' })
      .moveDown();

    // Receipt Information
    doc
      .fontSize(14)
      .text('DONATION RECEIPT', { align: 'center', underline: true })
      .moveDown(2);

    // Receipt details
    doc
      .fontSize(12)
      .text(`Receipt No: RCT-${donation._id}`)
      .text(`Date: ${new Date(donation.createdAt).toLocaleDateString('en-IN')}`)
      .moveDown();

    // Donor Details
    doc
      .text(`Received with thanks from: ${donation.donorName}`)
      .text(`Email: ${donation.email}`)
      .text(`Transaction ID: ${donation.transactionId || 'Not Provided'}`)
      .moveDown();

    // Donation Details
    doc
      .text(`Amount Received: INR ${donation.amount.toLocaleString()}`)
      .text(`Fund Type: ${donation.fundType}`)
      .moveDown(2);

    // Footer
    doc
      .fontSize(10)
      .text('This is a computer-generated receipt and does not require a signature.', { align: 'center', italic: true })
      .text('May Baba Shyam bless you with health and prosperity.', { align: 'center' });

    doc.end();

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
