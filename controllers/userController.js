const jwt = require('jsonwebtoken');
global.mockUsers = global.mockUsers || [];

exports.registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const newUser = { id: Date.now().toString(), name, email, password, role: role || 'customer' };
        global.mockUsers.push(newUser);

        const token = jwt.sign({ id: newUser.id, role: newUser.role }, 'SECRET123', { expiresIn: '1h' });
        res.status(201).json({ token, role: newUser.role });
    } catch (err) {
        res.status(500).json({ msg: 'Registration Error' });
    }
};

exports.loginUser = async (req, res) => {
    res.json({ token: 'mock-token', role: 'customer' });
};