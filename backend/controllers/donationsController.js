const donationsData = require("../data/donationsData");

const getDonations = (req, res) => {
  res.status(200).json(donationsData);
};

module.exports = { getDonations };