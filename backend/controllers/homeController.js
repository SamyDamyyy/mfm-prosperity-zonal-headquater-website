const homeData = require("../data/homeData");

const getHome = (req, res) => {
  res.status(200).json(homeData);
};

module.exports = { getHome };