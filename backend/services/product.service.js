const Product = require("../models/Product");

exports.getProducts = async ({ filter, skip, limit }) => {
  const [data, total] = await Promise.all([
    Product.find(filter).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  return {
    data,
    total,
  };
};

exports.getProductById = async (id) => {
  return Product.findById(id);
};
