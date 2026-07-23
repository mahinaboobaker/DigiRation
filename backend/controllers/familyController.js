const Family = require("../models/Family");

const getFamily = async (req, res) => {
  try {

    const family = await Family.findOne();

    res.json(family);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getFamily,
};