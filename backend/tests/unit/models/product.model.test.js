const Product = require("../../../models/Product");

describe("Product Model", () => {
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  test("creates a valid product", async () => {
    const product = await Product.create({
      sku: "SKU123",
      title: "Test Product",
      variants: [
        { name: "Small", price: 10, quantity: 5 },
        { name: "Large", price: 15, quantity: 3 },
      ],
      status: "draft",
    });

    expect(product.sku).toBe("sku123");
    expect(product.title).toBe("Test Product");
    expect(product.variants).toHaveLength(2);
    expect(product.status).toBe("draft");
  });

  test("rejects product with empty variants", async () => {
    await expect(
      Product.create({
        sku: "SKU124",
        title: "No Variants",
        variants: [],
      })
    ).rejects.toThrow(/variant/i);
  });

  test("rejects negative variant price", async () => {
    await expect(
      Product.create({
        sku: "SKU125",
        title: "Negative Price",
        variants: [
          {
            name: "XL",
            price: -5,
            quantity: 1,
          },
        ],
      })
    ).rejects.toThrow(/price/i);
  });

  test("rejects duplicate variant names regardless of case", async () => {
    await expect(
      Product.create({
        sku: "SKU126",
        title: "Duplicate Variants",
        variants: [
          {
            name: "Small",
            price: 10,
            quantity: 2,
          },
          {
            name: "small",
            price: 12,
            quantity: 4,
          },
        ],
      })
    ).rejects.toThrow(/variant/i);
  });
});
