const contactData = require("../data/contactData");

const getContact = (req, res) => {
  res.status(200).json(contactData);
};

module.exports = { getContact };