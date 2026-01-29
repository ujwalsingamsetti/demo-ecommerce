const multer = require("multer");

const storage = new multer.memoryStorage();

async function imageUploadUtil(file) {
  // Mock implementation - returns a placeholder image URL
  const result = {
    secure_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    public_id: "demo_" + Date.now()
  };

  return result;
}

const upload = multer({ storage });

module.exports = { upload, imageUploadUtil };