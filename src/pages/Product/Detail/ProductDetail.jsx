import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./ProductDetail.css";

const API_URL = `https://lab-mart-api.vercel.app/api/products`;

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProductDetail();
  }, [id]);

  const fetchProductDetail = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/${id}`);
      setProduct(response.data);
      setError(null);
    } catch (err) {
      setError("Gagal memuat detail produk.");
      console.error("Error fetching product detail:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleQuantityChange = (type) => {
    if (type === "increment" && quantity < product.stock) {
      setQuantity(quantity + 1);
    } else if (type === "decrement" && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Memuat detail produk...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container">
        <div className="error">{error || "Produk tidak ditemukan"}</div>
        <Link to="/products" className="back-link">
          ← Kembali ke Daftar Produk
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        <Link to="/products" className="back-link">
          ← Kembali ke Daftar Produk
        </Link>

        <div className="product-detail">
          <div className="product-image">
            <img src={product.imageUrl} alt={product.name} />
          </div>

          <div className="product-content">
            <h1>{product.name}</h1>
            <div className="rating">
              {"⭐".repeat(Math.round(product.rating))}
              <span>({product.rating} / 5)</span>
            </div>

            <p className="category-badge">{product.category}</p>

            <div className="price-section">
              <h2>{formatPrice(product.price)}</h2>
            </div>

            <div className="description">
              <h3>Deskripsi Produk</h3>
              <p>{product.description}</p>
            </div>

            <div className="stock-info">
              <p>
                Stok Tersedia: <strong>{product.stock}</strong>
              </p>
            </div>

            <div className="quantity-selector">
              <label>Jumlah:</label>
              <div className="quantity-controls">
                <button onClick={() => handleQuantityChange("decrement")}>
                  -
                </button>
                <input type="number" value={quantity} readOnly />
                <button onClick={() => handleQuantityChange("increment")}>
                  +
                </button>
              </div>
            </div>

            <div className="action-buttons">
              <button className="add-to-cart" disabled={product.stock === 0}>
                {product.stock === 0 ? "Stok Habis" : "Tambah ke Keranjang"}
              </button>
              <button className="buy-now" disabled={product.stock === 0}>
                {product.stock === 0 ? "Stok Habis" : "Beli Sekarang"}
              </button>
            </div>

            <div className="product-meta">
              <p>
                <strong>Ditambahkan:</strong>{" "}
                {new Date(product.createdAt).toLocaleDateString("id-ID")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
