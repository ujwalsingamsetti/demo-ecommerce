const dataHelper = require("../../helpers/dataHelper");

const addFeatureImage = async (req, res) => {
  try {
    const { image } = req.body;

    const featureImage = {
      image,
    };

    const createdFeature = dataHelper.create('features', featureImage);

    res.status(201).json({
      success: true,
      data: createdFeature,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

const getFeatureImages = async (req, res) => {
  try {
    const images = dataHelper.readData('features');

    res.status(200).json({
      success: true,
      data: images,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

module.exports = { addFeatureImage, getFeatureImages };
