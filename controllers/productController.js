global.mockProducts = global.mockProducts || [];

exports.getProducts = async (req, res) => {
    res.json(global.mockProducts);
};

exports.createProduct = async (req, res) => {
    const { title, description, price } = req.body;
    const newProduct = { id: Date.now().toString(), title, description, price };
    global.mockProducts.push(newProduct);
    res.status(201).json(newProduct);
};