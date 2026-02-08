import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../../components/Navbar/Navbar";
import "./Product.css";

const API_URL = `https://lab-mart-api.vercel.app/api/products`;

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState(""); // newest, oldest, price_asc, price_desc

  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(6);

  const categories = [
    "Electronics",
    "Fashion",
    "Food",
    "Books",
    "Sports",
    "Others",
  ];

  const sortOptions = [
    { value: "", label: "Terbaru" },
    { value: "oldest", label: "Terlama" },
    { value: "price_asc", label: "Harga Terendah" },
    { value: "price_desc", label: "Harga Tertinggi" },
  ];

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchTerm, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm, sortBy]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (searchTerm) params.search = searchTerm;
      if (sortBy) params.sort = sortBy;

      const response = await axios.get(API_URL, { params });
      setProducts(response.data.data);
      setError(null);
    } catch (err) {
      setError("Gagal memuat produk. Pastikan backend server berjalan.");
      console.error("Error fetching products:", err);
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

  const handleSearch = () => {
    setSearchTerm(searchInput);
  };

  const handleClearFilters = () => {
    setSearchInput("");
    setSearchTerm("");
    setSelectedCategory("");
    setSortBy("");
  };

  // Pagination Logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );
  const totalPages = Math.ceil(products.length / productsPerPage);

  // Generate page numbers
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers;
  };

  const paginate = (pageNumber) => {
    if (pageNumber === "...") return;
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <>
        <div className="product-list-page">
          <div className="container">
            <div className="loading-container">
              <div className="spinner-large"></div>
              <p>Memuat produk...</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="product-list-page">
          <div className="container">
            <div className="error-container">
              <div className="error-icon">⚠️</div>
              <h2>Oops! Terjadi Kesalahan</h2>
              <p>{error}</p>
              <button onClick={fetchProducts} className="btn-retry">
                Coba Lagi
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="product-list-page">
        <div className="container">
          {/* Page Header */}
          <div className="page-header">
            <div className="header-content">
              <h1>Jelajahi Produk</h1>
              <p className="header-subtitle">
                Temukan produk terbaik dengan harga yang kompetitif
              </p>
            </div>
            <div className="header-stats">
              <div className="stat-badge">
                <span className="stat-number">{products.length}</span>
                <span className="stat-label">Produk Tersedia</span>
              </div>
            </div>
          </div>

          {/* Filters Section */}
          <div className="filters-section">
            <div className="search-wrapper">
              <input
                type="text"
                placeholder="Cari produk berdasarkan nama atau deskripsi..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                className="search-input"
              />
              <button onClick={handleSearch} className="search-button">
                <span className="search-icon">🔍</span>
                Cari
              </button>
            </div>

            <div className="filter-controls">
              <div className="filter-group">
                <label>Kategori</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Semua Kategori</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Urutkan</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="filter-select"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {(selectedCategory || searchTerm || sortBy) && (
                <button onClick={handleClearFilters} className="btn-clear">
                  <span>✕</span>
                  Reset Filter
                </button>
              )}
            </div>
          </div>

          {/* Active Filters Display */}
          {(selectedCategory || searchTerm || sortBy) && (
            <div className="active-filters">
              <span className="filter-label">Filter Aktif:</span>
              {selectedCategory && (
                <span className="filter-tag">
                  Kategori: {selectedCategory}
                  <button onClick={() => setSelectedCategory("")}>✕</button>
                </span>
              )}
              {searchTerm && (
                <span className="filter-tag">
                  Pencarian: "{searchTerm}"
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSearchInput("");
                    }}
                  >
                    ✕
                  </button>
                </span>
              )}
              {sortBy && (
                <span className="filter-tag">
                  Urutan: {sortOptions.find((s) => s.value === sortBy)?.label}
                  <button onClick={() => setSortBy("")}>✕</button>
                </span>
              )}
            </div>
          )}

          {/* Product Info */}
          <div className="product-info-bar">
            <p className="result-count">
              Menampilkan{" "}
              <strong>
                {indexOfFirstProduct + 1} -{" "}
                {Math.min(indexOfLastProduct, products.length)}
              </strong>{" "}
              dari <strong>{products.length}</strong> produk
            </p>
          </div>

          {/* Product Grid */}
          {products.length === 0 ? (
            <div className="no-products">
              <div className="no-products-icon">📦</div>
              <h3>Produk Tidak Ditemukan</h3>
              <p>Maaf, tidak ada produk yang sesuai dengan filter Anda.</p>
              <button onClick={handleClearFilters} className="btn-reset">
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <>
              <div className="product-grid">
                {currentProducts.map((product) => (
                  <Link
                    to={`/products/${product._id}`}
                    key={product._id}
                    className="product-card"
                  >
                    <div className="product-image-wrapper">
                      <img src={product.imageUrl} alt={product.name} />
                      {product.stock < 10 && product.stock > 0 && (
                        <span className="badge-limited">Stok Terbatas!</span>
                      )}
                      {product.stock === 0 && (
                        <span className="badge-soldout">Habis</span>
                      )}
                    </div>

                    <div className="product-content">
                      <span className="category-badge">{product.category}</span>
                      <h3 className="product-title">{product.name}</h3>

                      <div className="product-rating">
                        <div className="stars">
                          {"★".repeat(Math.round(product.rating))}
                          {"☆".repeat(5 - Math.round(product.rating))}
                        </div>
                        <span className="rating-number">
                          ({product.rating})
                        </span>
                      </div>

                      <div className="product-footer">
                        <div className="price-section">
                          <span className="price">
                            {formatPrice(product.price)}
                          </span>
                        </div>
                        <div className="stock-info">
                          <span
                            className={`stock ${product.stock === 0 ? "out-of-stock" : product.stock < 10 ? "low-stock" : ""}`}
                          >
                            {product.stock === 0
                              ? "Habis"
                              : `${product.stock} tersedia`}
                          </span>
                        </div>
                      </div>

                      <button className="btn-view-detail">
                        Lihat Detail
                        <span className="arrow">→</span>
                      </button>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={goToPrevPage}
                    disabled={currentPage === 1}
                    className="pagination-btn prev-btn"
                    aria-label="Previous page"
                  >
                    <span className="arrow-icon">←</span>
                    <span className="btn-text">Sebelumnya</span>
                  </button>

                  <div className="page-numbers">
                    {getPageNumbers().map((number, index) => (
                      <button
                        key={index}
                        onClick={() => paginate(number)}
                        className={`page-number ${
                          currentPage === number ? "active" : ""
                        } ${number === "..." ? "dots" : ""}`}
                        disabled={number === "..."}
                      >
                        {number}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className="pagination-btn next-btn"
                    aria-label="Next page"
                  >
                    <span className="btn-text">Selanjutnya</span>
                    <span className="arrow-icon">→</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Product;
