import { useEffect, useState } from "react";
import "./ProductCard.css";

export default function ProductCard({ product, onEdit, onDelete, isAdmin }) {
  const [editMode, setEditMode] = useState(false);
  const [editTitle, setEditTitle] = useState(product.title);
  const [editQuantity, setEditQuantity] = useState(product.quantity);
  const [editSku, setEditSku] = useState(product.sku);

  const variants = product.variants || [];
  const variantCount = variants.length;
  const totalStock = variants.reduce(
    (total, variant) => total + variant.quantity,
    0
  );

  const prices = variants.map((variant) => variant.price);
  const lowestPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const highestPrice = prices.length > 0 ? Math.max(...prices) : 0;

  const isOutOfStock = totalStock === 0;

  // Sync local state if product changes externally
  useEffect(() => {
    setEditTitle(product.title);
    setEditQuantity(product.quantity);
    setEditSku(product.sku);
  }, [product]);

  const handleSave = () => {
    const trimmedTitle = editTitle.trim();
    const trimmedSku = editSku.trim();
    const numericQuantity = Number(editQuantity);

    if (!trimmedTitle || !trimmedSku || numericQuantity < 0) {
      return;
    }

    onEdit({
      _id: product._id,
      title: trimmedTitle,
      quantity: numericQuantity,
      sku: trimmedSku,
    });

    setEditMode(false);
  };

  return (
    <div className={`product-card ${isOutOfStock ? "out-of-stock" : ""}`}>
      {editMode ? (
        <>
          <div className="card-content">
            <input
              type="text"
              value={editSku}
              onChange={(e) => setEditSku(e.target.value)}
              className="input"
            />

            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="input"
            />

            <input
              type="number"
              min={0}
              value={editQuantity}
              onChange={(e) => setEditQuantity(e.target.value)}
              className="input"
            />
          </div>

          <div className="card-actions">
            <button onClick={handleSave} className="btn btn-primary">
              Save
            </button>

            <button
              onClick={() => setEditMode(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="card-content">
            <h3 className="card-title">{product.title}</h3>

            <p className="card-text">
              <strong>SKU:</strong> {product.sku}
            </p>

            <p className="card-text">
              <strong>Variants:</strong> {variantCount}
            </p>

            <p className="card-text">
              <strong>Stock:</strong>{" "}
              {isOutOfStock ? "Out of Stock" : totalStock}
            </p>

            <p className="card-text">
              <strong>Price:</strong>{" "}
              {lowestPrice === highestPrice
                ? `₹${lowestPrice}`
                : `₹${lowestPrice} - ₹${highestPrice}`}
            </p>
          </div>

          {isAdmin && (
            <div className="card-actions">
              <button
                onClick={() => setEditMode(true)}
                className="btn btn-edit"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(product._id)}
                className="btn btn-delete"
              >
                Delete
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
