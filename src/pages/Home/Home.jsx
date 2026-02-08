import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar/Navbar";
import "./Home.css";

const Home = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <>
      <div className="home">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-background">
            <div className="hero-shape shape-1"></div>
            <div className="hero-shape shape-2"></div>
            <div className="hero-shape shape-3"></div>
          </div>

          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="badge-icon">✨</span>
                <span>Belanja Mudah & Terpercaya</span>
              </div>

              {isAuthenticated ? (
                <h1 className="hero-title">
                  Halo, <span className="highlight">{user?.name}!</span>
                  <br />
                  Selamat Berbelanja 🎉
                </h1>
              ) : (
                <h1 className="hero-title">
                  Selamat Datang di <br />
                  <span className="highlight">Lab Mart</span>
                </h1>
              )}

              <p className="hero-description">
                Temukan produk berkualitas dengan harga terbaik. Nikmati
                pengalaman belanja online yang menyenangkan!
              </p>

              <div className="hero-buttons">
                <Link to="/products" className="btn-primary">
                  <span>Mulai Belanja</span>
                  <span className="btn-icon">🛍️</span>
                </Link>
                {!isAuthenticated && (
                  <Link to="/register" className="btn-secondary">
                    <span>Daftar Gratis</span>
                    <span className="btn-icon">→</span>
                  </Link>
                )}
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-icon">👥</div>
                  <div className="stat-content">
                    <div className="stat-number">10K+</div>
                    <div className="stat-label">Pelanggan Setia</div>
                  </div>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <div className="stat-icon">📦</div>
                  <div className="stat-content">
                    <div className="stat-number">50K+</div>
                    <div className="stat-label">Produk Tersedia</div>
                  </div>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <div className="stat-icon">⭐</div>
                  <div className="stat-content">
                    <div className="stat-number">4.9/5</div>
                    <div className="stat-label">Rating Pengguna</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features">
          <div className="container">
            <div className="section-header">
              <span className="section-badge">Keunggulan Kami</span>
              <h2 className="section-title">Kenapa Memilih Lab Mart?</h2>
              <p className="section-description">
                Kami berkomitmen memberikan layanan terbaik untuk pengalaman
                belanja Anda
              </p>
            </div>

            <div className="feature-grid">
              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">🚚</div>
                </div>
                <h3>Pengiriman Cepat</h3>
                <p>Pengiriman ke seluruh Indonesia dengan tracking real-time</p>
                <div className="feature-detail">
                  <span className="detail-badge">1-3 Hari</span>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">💳</div>
                </div>
                <h3>Pembayaran Fleksibel</h3>
                <p>Berbagai metode pembayaran yang mudah dan aman</p>
                <div className="feature-detail">
                  <span className="detail-badge">10+ Metode</span>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">✨</div>
                </div>
                <h3>Produk Berkualitas</h3>
                <p>Hanya produk original dengan garansi keaslian</p>
                <div className="feature-detail">
                  <span className="detail-badge">100% Original</span>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">🔒</div>
                </div>
                <h3>Transaksi Aman</h3>
                <p>Keamanan data dan privasi Anda adalah prioritas kami</p>
                <div className="feature-detail">
                  <span className="detail-badge">SSL Encrypted</span>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">💎</div>
                </div>
                <h3>Poin Reward</h3>
                <p>Kumpulkan poin setiap transaksi dan tukar hadiah menarik</p>
                <div className="feature-detail">
                  <span className="detail-badge">Bonus 10%</span>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">🎁</div>
                </div>
                <h3>Promo Spesial</h3>
                <p>Dapatkan penawaran eksklusif dan diskon menarik</p>
                <div className="feature-detail">
                  <span className="detail-badge">Up to 50%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <div className="cta-text">
                <h2>Siap Memulai Belanja?</h2>
                <p>
                  Jelajahi ribuan produk berkualitas dengan harga terbaik.
                  {!isAuthenticated &&
                    " Daftar sekarang dan dapatkan diskon 20% untuk pembelian pertama!"}
                </p>
              </div>
              <div className="cta-actions">
                <Link to="/products" className="btn-cta-primary">
                  <span>Lihat Semua Produk</span>
                  <span className="arrow">→</span>
                </Link>
                {!isAuthenticated && (
                  <Link to="/register" className="btn-cta-secondary">
                    Daftar Gratis
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="trust-section">
          <div className="container">
            <div className="trust-badges">
              <div className="trust-badge">
                <div className="trust-icon">🏆</div>
                <div className="trust-text">
                  <div className="trust-title">Terpercaya</div>
                  <div className="trust-subtitle">Sejak 2020</div>
                </div>
              </div>

              <div className="trust-badge">
                <div className="trust-icon">🛡️</div>
                <div className="trust-text">
                  <div className="trust-title">Aman</div>
                  <div className="trust-subtitle">SSL Certified</div>
                </div>
              </div>

              <div className="trust-badge">
                <div className="trust-icon">💯</div>
                <div className="trust-text">
                  <div className="trust-title">Original</div>
                  <div className="trust-subtitle">Garansi 100%</div>
                </div>
              </div>

              <div className="trust-badge">
                <div className="trust-icon">📞</div>
                <div className="trust-text">
                  <div className="trust-title">Support 24/7</div>
                  <div className="trust-subtitle">Siap Membantu</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
