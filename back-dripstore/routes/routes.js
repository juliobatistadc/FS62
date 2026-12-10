const express = require("express");
const { getOneProduct, getAllProducts } = require("../repositories/productRepositorie");
const router = express.Router();

router.route("/v1/product/:limit/:page").get(getAllProducts);
router.route("/v1/product/:id").get(getOneProduct);

module.exports = router;