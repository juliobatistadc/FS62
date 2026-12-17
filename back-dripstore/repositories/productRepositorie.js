const Product = require("../models/productModel");

const getOneProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const productDB = await Product.findByPk(id);

        if (!productDB) return res.json({ success: false, message: productDB })

        res.json({ success: true, message: productDB });
    } catch (e) {
        res.json({ success: false, message: e.message });
    }
}

const getAllProducts = async (req, res) => {
    const {limit, page} = req.params;

    const newLimit = (limit < 1 || limit > 20) ? 20 : limit;
    const offset = newLimit * (page - 1);

    try {
        const productsDB = await Product.findAll({limit: newLimit, offset: offset, attributes: ['id', 'name', 'price', 'discount']});

        if (!productsDB) return res.json({ success: false, message: productsDB })

        res.json({ success: true, message: productsDB });
    } catch (e) {
        res.json({ success: false, message: e.message });
    }
}

const createProduct = async (req, res) => {
    const newProduct = req.body;
    try{
        const productDB = await Product.create(newProduct);
        res.json({success: true, product: productDB})
    } catch(e){
        res.json({success: false, message: e.message})
    }
}

module.exports = {
    getOneProduct,
    getAllProducts,
    createProduct
}