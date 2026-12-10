const Product = require("../models/productModel");
const Images = require("../models/imagesModel");
const fs = require("fs/promises");

async function productCreate(product) {
    try {
        const newProduct = await Product.create(product);
        console.log(newProduct);
    } catch (e) {
        console.log(e.message);
    }
}

async function createProducts() {

    try {
        const productsJson = await fs.readFile('./seeders/productSeeder.json');
        const products = JSON.parse(productsJson);
        const productsDB = await Product.bulkCreate(products);

        console.log(productsDB);
    } catch (e) {
        console.log(e.message);
    }
}

async function findProduct(id) {
    try {
        const productDB = await Product.findByPk(id);
        console.log(productDB);
    } catch (e) {
        console.log(e.message)
    }
}

async function findProductImage(id) {
    try {
        const productDB = await Product.findOne({where: {id: id}, include: Images});
        const a = JSON.stringify(productDB)
        console.log(a);
    } catch (e) {
        console.log(e.message)
    }
}

async function updateProduct(info, id) {
    try {
        await Product.update(
            info,
            { where: { id: id } }
        );
    } catch (e) {
        console.log(e.message);
    }
}

async function deleteProduct(id) {
    try {
        const productDB = await Product.destroy({ where: { id: id } });
        console.log(productDB);
    } catch (e) {
        console.log(e.message);
    }
}

async function getAllProducts() {
    const allproducts = await Product.findAll();
    console.log(allproducts);
}

module.exports = {
    productCreate,
    createProducts,
    findProduct,
    updateProduct,
    deleteProduct,
    getAllProducts,
    findProductImage
}