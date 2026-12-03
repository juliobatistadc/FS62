const express = require("express");
const { findUser, createUser, alterUser, deleteUser } = require("./repositories/userRepositorie");
const router = express.Router();

router.route('/user').get(findUser).post(createUser).put(alterUser);
router.route('/user/:id').delete(deleteUser);

module.exports = router