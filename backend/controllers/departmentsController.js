const departmentsData = require("../data/departmentsData");

const getDepartments = (req, res) => {
  res.status(200).json(departmentsData);
};

module.exports = { getDepartments };