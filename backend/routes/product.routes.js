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

// Apply to all routes below
router.use(authenticate, authorizeAdmin);

// Admin routes
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

router.post("/upload", upload.single("file"), uploadCSV);

router.get("/errors/export/json", exportErrorsJSON);

module.exports = router;
