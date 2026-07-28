const express = require("express");

const { authenticate, authorizeAdmin } = require("../middleware/auth");
const upload = require("../middleware/uploadMiddleware");

const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadCSV,
  exportErrorsJSON,
} = require("../controllers/product.controller");

const router = express.Router();

// Public route
router.get("/", getProducts);

// Admin-only routes
router.post("/", authenticate, authorizeAdmin, createProduct);
router.put("/:id", authenticate, authorizeAdmin, updateProduct);
router.delete("/:id", authenticate, authorizeAdmin, deleteProduct);

// CSV upload (admin only)
router.post(
  "/upload",
  authenticate,
  authorizeAdmin,
  upload.single("file"),
  uploadCSV
);

// Export import errors (admin only)
router.get(
  "/errors/export/json",
  authenticate,
  authorizeAdmin,
  exportErrorsJSON
);

module.exports = router;
