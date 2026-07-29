const validateProduct = (product) => {
  const errors = [];

  if (!product || typeof product !== "object") {
    errors.push("Product must be a valid object");
  } else {
    const { title, price, sku } = product;

    // Validate title
    if (!title || typeof title !== "string" || title.trim() === "") {
      errors.push("Title is required and must be a non-empty string");
    }

    // Validate price
    if (price === undefined || price === null || price === "") {
      errors.push("Price is required and must be provided");
    } else {
      const numericPrice = Number(price);

      if (Number.isNaN(numericPrice)) {
        errors.push("Price must be a valid number");
      } else if (numericPrice < 0) {
        errors.push("Price cannot be negative");
      }
    }

    // Validate SKU
    if (!sku || typeof sku !== "string" || sku.trim() === "") {
      errors.push("SKU is required and must be a non-empty string");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = validateProduct;
