import axios from "axios";
import { useEffect, useState } from "react";
import "./ProductDetails.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function ProductDetails({ productId, onBack }) {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const fetchProduct = async () => {
      try {
        setError("");

        const res = await axios.get(`${API_URL}/products/${productId}`);

        setProduct(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load product");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  const formatStatus = (status) =>
    status.charAt(0).toUpperCase() + status.slice(1);

  if (isLoading) {
    return <p>Loading product...</p>;
  }

  if (error) {
    return (
      <div className="product-details">
        <p className="error-message">{error}</p>

        <button className="btn btn-secondary" onClick={onBack}>
          ← Back
        </button>
      </div>
    );
  }

  const variants = product.variants || [];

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

  return (
    <div className="product-details">
      <button className="btn btn-secondary" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="details-layout">
        <section className="details-card">
          <h2>{product.title}</h2>

          <div className="details-grid">
            <span>SKU</span>
            <span>{product.sku}</span>

            <span>Status</span>
            <span>
              <span className={`status-badge status-${product.status}`}>
                {formatStatus(product.status)}
              </span>
            </span>

            <span>Total Stock</span>
            <span>{totalStock}</span>

            <span>Price Range</span>
            <span>
              {lowestPrice === highestPrice
                ? `₹${lowestPrice}`
                : `₹${lowestPrice} - ₹${highestPrice}`}
            </span>

            <span>Created</span>
            <span>{formatDate(product.createdAt)}</span>

            <span>Updated</span>
            <span>{formatDate(product.updatedAt)}</span>
          </div>
        </section>

        <section className="details-card">
          <h3>Variants</h3>

          {variants.length === 0 ? (
            <p>No variants available.</p>
          ) : (
            <table className="variant-table">
              <thead>
                <tr>
                  <th>Variant</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {variants.map((variant, index) => (
                  <tr key={index}>
                    <td>{variant.name}</td>
                    <td>₹{variant.price}</td>
                    <td>{variant.quantity}</td>
                    <td>
                      <span
                        className={
                          variant.quantity > 0
                            ? "status-in-stock"
                            : "status-out-of-stock"
                        }
                      >
                        {variant.quantity > 0 ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}
