import axios from "axios";
import { useEffect, useState } from "react";
import AddProductForm from "./AddProductForm";
import ProductCard from "./ProductCard";
import "./ProductList.css";

export default function ProductList({ currentUser, onLogout }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [flash, setFlash] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const token = localStorage.getItem("token");

  const filteredProducts = Array.isArray(products)
    ? products.filter((product) => {
        const totalStock = (product.variants || []).reduce(
          (total, variant) => total + variant.quantity,
          0
        );

        const derivedStatus = totalStock > 0 ? "in-stock" : "out-of-stock";

        const normalizedSearch = searchTerm.trim().toLowerCase();

        const searchMatches =
          product.title.toLowerCase().includes(normalizedSearch) ||
          product.sku.toLowerCase().includes(normalizedSearch);

        const statusMatches =
          selectedStatus === "all" || derivedStatus === selectedStatus;

        return searchMatches && statusMatches;
      })
    : [];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3001/products");

        const productArray = Array.isArray(res.data)
          ? res.data
          : res.data.products || res.data.data || [];

        setProducts(productArray);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const showFlash = (msg) => {
    setFlash(msg);
    setTimeout(() => setFlash(""), 3000);
  };

  const handleAddProduct = async (newProduct) => {
    try {
      const res = await axios.post(
        "http://localhost:3001/products",
        newProduct,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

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
        `http://localhost:3001/products/${updatedProduct._id}`,
        updatedProduct,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts((prev) =>
        prev.map((p) => (p._id === res.data._id ? res.data : p))
      );

      showFlash("Product updated successfully");
    } catch (err) {
      showFlash(err.response?.data?.message || "Error updating product");
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts((prev) => prev.filter((p) => p._id !== id));

      showFlash("Product deleted successfully");
    } catch (err) {
      showFlash(err.response?.data?.message || "Error deleting product");
    }
  };

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="product-list">
      {flash && <div className="flash-message">{flash}</div>}

      <div className="top-bar">
        <h2 className="section-title">Catalog Management</h2>

        <button onClick={onLogout} className="btn btn-secondary">
          Logout
        </button>
      </div>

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

      {currentUser?.role === "admin" && (
        <>
          <button
            className="btn btn-primary form-toggle"
            onClick={() => setShowAddForm((prev) => !prev)}
          >
            {showAddForm ? "Hide Add Product" : "Add Product"}
          </button>

          {showAddForm && <AddProductForm onAdd={handleAddProduct} />}
        </>
      )}

      {filteredProducts.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
              isAdmin={currentUser?.role === "admin"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
