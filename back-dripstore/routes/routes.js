const express = require("express");
const { getOneProduct, getAllProducts, createProduct } = require("../repositories/productRepositorie");
const router = express.Router();

router.route("/v1/product{/:limit}{/:page}").get(getAllProducts).post(createProduct);
router.route("/v1/product/:id").get(getOneProduct);

module.exports = router;