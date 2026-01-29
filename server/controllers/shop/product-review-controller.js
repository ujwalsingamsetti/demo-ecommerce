const dataHelper = require("../../helpers/dataHelper");

const addProductReview = async (req, res) => {
  try {
    const { productId, userId, userName, reviewMessage, reviewValue } = req.body;

    const newReview = {
      productId,
      userId,
      userName,
      reviewMessage,
      reviewValue,
    };

    const createdReview = dataHelper.create('reviews', newReview);

    // Update product average review
    const reviews = dataHelper.findBy('reviews', { productId });
    const totalReviews = reviews.length;
    const averageReview = reviews.reduce((sum, review) => sum + review.reviewValue, 0) / totalReviews;
    
    dataHelper.updateById('products', productId, { averageReview: parseFloat(averageReview.toFixed(1)) });

    res.status(201).json({
      success: true,
      data: createdReview,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occurred",
    });
  }
};

const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = dataHelper.findBy('reviews', { productId });

    res.status(200).json({
      success: true,
      data: reviews,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occurred",
    });
  }
};

module.exports = { addProductReview, getProductReviews };