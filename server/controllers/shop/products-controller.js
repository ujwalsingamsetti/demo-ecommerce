const dataHelper = require("../../helpers/dataHelper");

const getFilteredProducts = async (req, res) => {
  try {
    const { category = [], brand = [], sortBy = "price-lowtohigh" } = req.query;

    let products = dataHelper.readData('products');

    // Apply filters
    if (category.length) {
      const categories = category.split(",");
      products = products.filter(product => categories.includes(product.category));
    }

    if (brand.length) {
      const brands = brand.split(",");
      products = products.filter(product => brands.includes(product.brand));
    }

    // Apply sorting
    switch (sortBy) {
      case "price-lowtohigh":
        products.sort((a, b) => a.price - b.price);
        break;
      case "price-hightolow":
        products.sort((a, b) => b.price - a.price);
        break;
      case "title-atoz":
        products.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "title-ztoa":
        products.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        products.sort((a, b) => a.price - b.price);
        break;
    }

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};

const getProductDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const product = dataHelper.findById('products', id);

    if (!product)
      return res.status(404).json({
        success: false,
        message: "Product not found!",
      });

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};

module.exports = { getFilteredProducts, getProductDetails };
