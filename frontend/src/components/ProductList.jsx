import axios from "axios";
import { useEffect, useState } from "react";
import AddProductForm from "./AddProductForm";
import CSVUpload from "./CSVUpload";
import ProductCard from "./ProductCard";
import ProductDetails from "./ProductDetails";
import "./ProductList.css";

const API_URL = import.meta.env.VITE_API_URL;

export default function ProductList({ currentUser, token }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [flash, setFlash] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const isAdmin = currentUser?.role === "admin";
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const totalStock = (product.variants || []).reduce(
      (total, variant) => total + variant.quantity,
      0
    );

    const derivedStatus = totalStock > 0 ? "in-stock" : "out-of-stock";

    const searchMatches =
      product.title.toLowerCase().includes(normalizedSearch) ||
      product.sku.toLowerCase().includes(normalizedSearch);

    const statusMatches =
      selectedStatus === "all" || derivedStatus === selectedStatus;

    return searchMatches && statusMatches;
  });

  const fetchProducts = async () => {
    try {
      setError("");

      const res = await axios.get(`${API_URL}/products`);

      const productArray = Array.isArray(res.data)
        ? res.data
        : res.data.products || res.data.data || [];

      setProducts(productArray);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load products");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const showFlash = (message) => {
    setFlash(message);
    setTimeout(() => setFlash(""), 3000);
  };

  const handleAddProduct = async (newProduct) => {
    try {
      const res = await axios.post(`${API_URL}/products`, newProduct, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts((prev) => [...prev, res.data]);
      setShowAddForm(false);

      showFlash("Product added successfully");
    } catch (err) {
      showFlash(err.response?.data?.message || "Error adding product");
    }
  };

  const handleEditProduct = async (updatedProduct) => {
    try {
      const res = await axios.put(
        `${API_URL}/products/${updatedProduct._id}`,
        updatedProduct,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts((prev) =>
        prev.map((product) =>
          product._id === res.data._id ? res.data : product
        )
      );

      showFlash("Product updated successfully");
    } catch (err) {
      showFlash(err.response?.data?.message || "Error updating product");
    }
  };

  const handleDeleteProduct = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to archive this product?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts((prev) => prev.filter((product) => product._id !== id));

      showFlash("Product archived successfully");
    } catch (err) {
      showFlash(err.response?.data?.message || "Error archiving product");
    }
  };

  if (isLoading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (selectedProductId) {
    return (
      <ProductDetails
        productId={selectedProductId}
        onBack={() => setSelectedProductId(null)}
      />
    );
  }

  return (
    <div className="product-list">
      {flash && <div className="flash-message">{flash}</div>}

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title or SKU..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input"
        />

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="select"
        >
          <option value="all">All</option>
          <option value="in-stock">In Stock</option>
          <option value="out-of-stock">Out of Stock</option>
        </select>
      </div>

      {isAdmin && (
        <section className="admin-tools">
          <h3>Admin Tools</h3>

          <button
            className="btn btn-primary form-toggle"
            onClick={() => setShowAddForm((prev) => !prev)}
          >
            {showAddForm ? "Hide Add Product" : "Add Product"}
          </button>

          {showAddForm && <AddProductForm onAdd={handleAddProduct} />}

          <CSVUpload token={token} onImportSuccess={fetchProducts} />
        </section>
      )}

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
              onViewDetails={setSelectedProductId}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      )}
    </div>
  );
}
