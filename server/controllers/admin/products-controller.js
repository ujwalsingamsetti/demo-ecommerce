const dataHelper = require("../../helpers/dataHelper");

const handleImageUpload = async (req, res) => {
  try {
    // For demo purposes, return a placeholder image URL
    const result = {
      secure_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      public_id: "demo_" + Date.now()
    };

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error occured",
    });
  }
};

//add a new product
const addProduct = async (req, res) => {
  try {
    const {
      image,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      totalStock,
      averageReview,
    } = req.body;

    const newProduct = {
      image,
      title,
      description,
      category,
      brand,
      price: parseFloat(price) || 0,
      salePrice: parseFloat(salePrice) || 0,
      totalStock: parseInt(totalStock) || 0,
      averageReview: parseFloat(averageReview) || 0,
    };

    const createdProduct = dataHelper.create('products', newProduct);
    res.status(201).json({
      success: true,
      data: createdProduct,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occured",
    });
  }
};

//fetch all products
const fetchAllProducts = async (req, res) => {
  try {
    const products = dataHelper.readData('products');
    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occured",
    });
  }
};

//edit a product
const editProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      image,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      totalStock,
      averageReview,
    } = req.body;

    const findProduct = dataHelper.findById('products', id);
    if (!findProduct)
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });

    const updates = {
      title: title || findProduct.title,
      description: description || findProduct.description,
      category: category || findProduct.category,
      brand: brand || findProduct.brand,
      price: price === "" ? 0 : parseFloat(price) || findProduct.price,
      salePrice: salePrice === "" ? 0 : parseFloat(salePrice) || findProduct.salePrice,
      totalStock: parseInt(totalStock) || findProduct.totalStock,
      image: image || findProduct.image,
      averageReview: parseFloat(averageReview) || findProduct.averageReview,
    };

    const updatedProduct = dataHelper.updateById('products', id, updates);
    res.status(200).json({
      success: true,
      data: updatedProduct,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occured",
    });
  }
};

//delete a product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = dataHelper.deleteById('products', id);

    if (!deleted)
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });

    res.status(200).json({
      success: true,
      message: "Product delete successfully",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occured",
    });
  }
};

module.exports = {
  handleImageUpload,
  addProduct,
  fetchAllProducts,
  editProduct,
  deleteProduct,
};
