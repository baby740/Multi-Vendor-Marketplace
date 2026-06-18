const Vendor = require('../models/Vendor');

exports.createVendorProfile = async (req, res) => {
    try {
        const { shopName, description } = req.body;
        const newVendor = new Vendor({ userId: req.user.id, shopName, description });
        await newVendor.save();
        res.status(201).json(newVendor);
    } catch (err) { res.status(500).send('Server Error'); }
};