const dataHelper = require("../../helpers/dataHelper");

const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid data provided!",
      });
    }

    const product = dataHelper.findById('products', productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let carts = dataHelper.readData('cart');
    let cart = carts.find(c => c.userId === userId);

    if (!cart) {
      cart = {
        userId,
        items: []
      };
      cart = dataHelper.create('cart', cart);
    }

    const findCurrentProductIndex = cart.items.findIndex(
      (item) => item.productId === productId
    );

    if (findCurrentProductIndex === -1) {
      cart.items.push({ productId, quantity });
    } else {
      cart.items[findCurrentProductIndex].quantity += quantity;
    }

    dataHelper.updateById('cart', cart.id, cart);
    res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

const fetchCartItems = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User id is mandatory!",
      });
    }

    const carts = dataHelper.readData('cart');
    const cart = carts.find(c => c.userId === userId);

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found!",
      });
    }

    const products = dataHelper.readData('products');
    const populateCartItems = cart.items.map((item) => {
      const product = products.find(p => p.id === item.productId);
      return {
        productId: item.productId,
        image: product?.image || null,
        title: product?.title || "Product not found",
        price: product?.price || null,
        salePrice: product?.salePrice || null,
        quantity: item.quantity,
      };
    }).filter(item => item.title !== "Product not found");

    res.status(200).json({
      success: true,
      data: {
        ...cart,
        items: populateCartItems,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

const updateCartItemQty = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid data provided!",
      });
    }

    const carts = dataHelper.readData('cart');
    const cart = carts.find(c => c.userId === userId);
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found!",
      });
    }

    const findCurrentProductIndex = cart.items.findIndex(
      (item) => item.productId === productId
    );

    if (findCurrentProductIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Cart item not present!",
      });
    }

    cart.items[findCurrentProductIndex].quantity = quantity;
    dataHelper.updateById('cart', cart.id, cart);

    const products = dataHelper.readData('products');
    const populateCartItems = cart.items.map((item) => {
      const product = products.find(p => p.id === item.productId);
      return {
        productId: item.productId,
        image: product?.image || null,
        title: product?.title || "Product not found",
        price: product?.price || null,
        salePrice: product?.salePrice || null,
        quantity: item.quantity,
      };
    });

    res.status(200).json({
      success: true,
      data: {
        ...cart,
        items: populateCartItems,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

const deleteCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: "Invalid data provided!",
      });
    }

    const carts = dataHelper.readData('cart');
    const cart = carts.find(c => c.userId === userId);

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found!",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.productId !== productId
    );

    dataHelper.updateById('cart', cart.id, cart);

    const products = dataHelper.readData('products');
    const populateCartItems = cart.items.map((item) => {
      const product = products.find(p => p.id === item.productId);
      return {
        productId: item.productId,
        image: product?.image || null,
        title: product?.title || "Product not found",
        price: product?.price || null,
        salePrice: product?.salePrice || null,
        quantity: item.quantity,
      };
    });

    res.status(200).json({
      success: true,
      data: {
        ...cart,
        items: populateCartItems,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

module.exports = {
  addToCart,
  updateCartItemQty,
  deleteCartItem,
  fetchCartItems,
};