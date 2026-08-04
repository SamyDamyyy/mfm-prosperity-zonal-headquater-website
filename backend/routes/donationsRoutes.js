const express = require("express");
const router = express.Router();

const { getDonations } = require("../controllers/donationsController");

router.get("/", getDonations);

module.exports = router;