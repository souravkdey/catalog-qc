import { useState } from "react";
import "./AddProductForm.css";

export default function AddProductForm({ onAdd }) {
  const [sku, setSku] = useState("");
  const [title, setTitle] = useState("");
  const [variants, setVariants] = useState([]);
  const [errors, setErrors] = useState({});

  const handleAddVariant = () => {
    setVariants((prevVariants) => [
      ...prevVariants,
      {
        name: "",
        price: "",
        quantity: "",
      },
    ]);
  };

  const handleRemoveVariant = (indexToRemove) => {
    setVariants((prevVariants) =>
      prevVariants.filter((_, index) => index !== indexToRemove)
    );
  };

  const handleVariantChange = (index, field, value) => {
    setErrors((prevErrors) => ({
      ...prevErrors,
      variants: "",
    }));

    setVariants((prevVariants) =>
      prevVariants.map((variant, i) =>
        i === index
          ? {
              ...variant,
              [field]: value,
            }
          : variant
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setErrors({});

    const trimmedSku = sku.trim();
    const trimmedTitle = title.trim();

    if (!trimmedSku) {
      return setErrors({ sku: "SKU is required" });
    }

    if (!trimmedTitle) {
      return setErrors({ title: "Title is required" });
    }

    if (variants.length === 0) {
      return setErrors({
        variants: "Add at least one variant",
      });
    }

    const isValid = variants.every((variant) => {
      const price = Number(variant.price);
      const quantity = Number(variant.quantity);

      return (
        variant.name.trim() &&
        !Number.isNaN(price) &&
        price >= 0 &&
        !Number.isNaN(quantity) &&
        quantity >= 0
      );
    });

    if (!isValid) {
      return setErrors({
        variants: "Every variant needs a valid name, price and quantity",
      });
    }

    onAdd({
      sku: trimmedSku,
      title: trimmedTitle,
      variants: variants.map((variant) => ({
        name: variant.name.trim(),
        price: Number(variant.price),
        quantity: Number(variant.quantity),
      })),
    });

    setSku("");
    setTitle("");
    setVariants([]);
    setErrors({});
  };

  return (
    <div className="form-card">
      <h3 className="form-title">Add Product</h3>

      <form onSubmit={handleSubmit} className="form">
        {/* SKU */}
        <div className="form-group">
          {errors.sku && <p className="form-error">{errors.sku}</p>}

          <input
            placeholder="SKU"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="input"
          />
        </div>

        {/* Title */}
        <div className="form-group">
          {errors.title && <p className="form-error">{errors.title}</p>}

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
          />
        </div>

        {/* Variants */}
        <div className="form-group">
          {errors.variants && <p className="form-error">{errors.variants}</p>}

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleAddVariant}
          >
            + Add Variant
          </button>

          {variants.map((variant, index) => (
            <div key={index} className="variant-card">
              <h4>Variant {index + 1}</h4>

              <input
                type="text"
                placeholder="Variant Name"
                value={variant.name}
                onChange={(e) =>
                  handleVariantChange(index, "name", e.target.value)
                }
                className="input"
              />

              <input
                type="number"
                min={0}
                placeholder="Price"
                value={variant.price}
                onChange={(e) =>
                  handleVariantChange(index, "price", e.target.value)
                }
                className="input"
              />

              <input
                type="number"
                min={0}
                placeholder="Quantity"
                value={variant.quantity}
                onChange={(e) =>
                  handleVariantChange(index, "quantity", e.target.value)
                }
                className="input"
              />

              <button
                type="button"
                className="btn btn-delete"
                onClick={() => handleRemoveVariant(index)}
              >
                Remove Variant
              </button>
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
}
