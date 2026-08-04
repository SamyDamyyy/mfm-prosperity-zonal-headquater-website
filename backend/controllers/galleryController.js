const galleryData = require("../data/galleryData");

const getGallery = (req, res) => {
  res.status(200).json(galleryData);
};

module.exports = { getGallery };