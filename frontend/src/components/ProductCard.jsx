import { useEffect, useState } from "react";
import "./ProductCard.css";

export default function ProductCard({
  product,
  onEdit,
  onDelete,
  onViewDetails,
  isAdmin,
}) {
  const [editMode, setEditMode] = useState(false);
  const [editTitle, setEditTitle] = useState(product.title);
  const [editSku, setEditSku] = useState(product.sku);

  const variants = product.variants || [];

  const variantCount = variants.length;

  const totalStock = variants.reduce(
    (total, variant) => total + variant.quantity,
    0
  );

  const lowestPrice = variants.length
    ? Math.min(...variants.map((variant) => variant.price))
    : 0;

  const highestPrice = variants.length
    ? Math.max(...variants.map((variant) => variant.price))
    : 0;

  const isOutOfStock = totalStock === 0;

  useEffect(() => {
    setEditTitle(product.title);
    setEditSku(product.sku);
  }, [product]);

  const handleSave = async () => {
    const trimmedTitle = editTitle.trim();
    const trimmedSku = editSku.trim();

    if (!trimmedTitle || !trimmedSku) {
      return;
    }

    await onEdit({
      _id: product._id,
      title: trimmedTitle,
      sku: trimmedSku,
    });

    setEditMode(false);
  };

  return (
    <div className={`product-card ${isOutOfStock ? "out-of-stock" : ""}`}>
      {editMode ? (
        <>
          <div className="card-content">
            <label>SKU</label>

            <input
              type="text"
              value={editSku}
              onChange={(e) => setEditSku(e.target.value)}
              className="input"
            />

            <label>Title</label>

            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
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

          <div className="card-actions">
            <button
              onClick={() => onViewDetails(product._id)}
              className="btn btn-primary"
            >
              Details
            </button>
          </div>

          {isAdmin && (
            <div className="card-actions">
              <button
                onClick={() => setEditMode(true)}
                className="btn btn-edit"
              >
                Edit Product Info
              </button>

              <button
                onClick={() => onDelete(product._id)}
                className="btn btn-delete"
              >
                Archive
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
