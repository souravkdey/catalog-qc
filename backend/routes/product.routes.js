const express = require("express");

const { authenticate, authorizeAdmin } = require("../middleware/auth");
const upload = require("../middleware/uploadMiddleware");

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadCSV,
  exportErrorsJSON,
} = require("../controllers/product.controller");

const router = express.Router();

// Public routes
router.get("/", getProducts);

// Specific routes first
router.get(
  "/errors/export/json",
  authenticate,
  authorizeAdmin,
  exportErrorsJSON
);

// Admin routes
router.use(authenticate, authorizeAdmin);

router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

router.post("/upload", upload.single("file"), uploadCSV);

// Dynamic route last
router.get("/:id", getProductById);

module.exports = router;
