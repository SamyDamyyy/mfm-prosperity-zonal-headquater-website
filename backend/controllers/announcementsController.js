const announcementsData = require("../data/announcementsData");

const getAnnouncements = (req, res) => {
  res.status(200).json(announcementsData);
};

module.exports = { getAnnouncements };