const mongoose = require('mongoose');

const VendorSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    shopName: { type: String, required: true },
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Vendor', VendorSchema);