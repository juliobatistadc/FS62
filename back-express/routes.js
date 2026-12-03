const express = require("express");
const { findUser, createUser, alterUser, deleteUser } = require("./repositories/userRepositorie");
const { validateKeys } = require("./validator/userValidator");
const router = express.Router();

router.route('/user').post(validateKeys, createUser);
router.route('/user/:id').delete(deleteUser);

router.route('/user{/:id}').get(findUser).put(validateKeys, alterUser);

module.exports = router