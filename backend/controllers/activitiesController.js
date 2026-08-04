const activitiesData = require("../data/activitiesData");

const getActivities = (req, res) => {
  res.status(200).json(activitiesData);
};

module.exports = { getActivities };