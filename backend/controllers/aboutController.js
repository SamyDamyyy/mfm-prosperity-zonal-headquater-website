const aboutData = require("../data/aboutData");

const getAbout = (req, res) => {
  res.status(200).json(aboutData);
};

module.exports = { getAbout };