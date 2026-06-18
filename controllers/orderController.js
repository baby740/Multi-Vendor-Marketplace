const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const { products, totalAmount } = req.body;
        const newOrder = new Order({ customerId: req.user.id, products, totalAmount });
        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (err) { res.status(500).send('Server Error'); }
};