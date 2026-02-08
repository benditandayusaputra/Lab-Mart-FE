import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar/Navbar";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  const { register } = useAuth();
  const navigate = useNavigate();

  const checkPasswordStrength = (password) => {
    if (password.length === 0) return "";
    if (password.length < 6) return "weak";
    if (password.length < 10) return "medium";
    if (
      password.length >= 10 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password)
    ) {
      return "strong";
    }
    return "medium";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "password") {
      setPasswordStrength(checkPasswordStrength(value));
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Password tidak cocok");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }

    setLoading(true);

    const result = await register(
      formData.name,
      formData.email,
      formData.password,
    );

    if (result.success) {
      navigate("/");
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <>
      <div className="register-page">
        <div className="register-wrapper">
          <div className="register-form-section">
            <div className="register-box">
              <div className="register-header">
                <div className="register-icon">🎉</div>
                <h2>Buat Akun Baru</h2>
                <p className="register-subtitle">
                  Bergabunglah dengan ribuan pelanggan kami
                </p>
              </div>

              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="register-form">
                <div className="form-group">
                  <label htmlFor="name">
                    <span className="label-icon">👤</span>
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Masukkan nama lengkap"
                    autoComplete="name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    <span className="label-icon">📧</span>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@example.com"
                    autoComplete="email"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">
                    <span className="label-icon">🔒</span>
                    Password
                  </label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="Minimal 6 karakter"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? "👁️" : "👁️‍🗨️"}
                    </button>
                  </div>
                  {passwordStrength && (
                    <div className="password-strength">
                      <div className="strength-bars">
                        <div
                          className={`strength-bar ${passwordStrength === "weak" || passwordStrength === "medium" || passwordStrength === "strong" ? "active" : ""} ${passwordStrength === "weak" ? "weak" : ""} ${passwordStrength === "medium" ? "medium" : ""} ${passwordStrength === "strong" ? "strong" : ""}`}
                        ></div>
                        <div
                          className={`strength-bar ${passwordStrength === "medium" || passwordStrength === "strong" ? "active" : ""} ${passwordStrength === "medium" ? "medium" : ""} ${passwordStrength === "strong" ? "strong" : ""}`}
                        ></div>
                        <div
                          className={`strength-bar ${passwordStrength === "strong" ? "active strong" : ""}`}
                        ></div>
                      </div>
                      <span className={`strength-text ${passwordStrength}`}>
                        {passwordStrength === "weak" && "Lemah"}
                        {passwordStrength === "medium" && "Sedang"}
                        {passwordStrength === "strong" && "Kuat"}
                      </span>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">
                    <span className="label-icon">🔐</span>
                    Konfirmasi Password
                  </label>
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      placeholder="Ulangi password"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                    </button>
                  </div>
                </div>

                <div className="terms-checkbox">
                  <label>
                    <input type="checkbox" required />
                    <span>
                      Saya setuju dengan{" "}
                      <Link to="/terms">Syarat & Ketentuan</Link> dan{" "}
                      <Link to="/privacy">Kebijakan Privasi</Link>
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn-register"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Memproses...
                    </>
                  ) : (
                    <>
                      <span>Daftar Sekarang</span>
                      <span className="arrow">→</span>
                    </>
                  )}
                </button>
              </form>

              <p className="login-link">
                Sudah punya akun?{" "}
                <Link to="/login">
                  Masuk di sini <span className="link-arrow">→</span>
                </Link>
              </p>
            </div>
          </div>

          <div className="register-image-section">
            <div className="register-overlay">
              <h1>Mulai Perjalanan Belanja Anda!</h1>
              <p>Nikmati kemudahan berbelanja dengan berbagai keuntungan</p>

              <div className="benefits">
                <div className="benefit-item">
                  <div className="benefit-icon">🎁</div>
                  <div className="benefit-content">
                    <h3>Promo Eksklusif</h3>
                    <p>Dapatkan diskon spesial untuk member baru</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <div className="benefit-icon">⚡</div>
                  <div className="benefit-content">
                    <h3>Checkout Cepat</h3>
                    <p>Belanja lebih mudah dengan akun terdaftar</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <div className="benefit-icon">📦</div>
                  <div className="benefit-content">
                    <h3>Track Pesanan</h3>
                    <p>Pantau pesanan Anda secara real-time</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <div className="benefit-icon">💎</div>
                  <div className="benefit-content">
                    <h3>Poin Reward</h3>
                    <p>Kumpulkan poin setiap transaksi</p>
                  </div>
                </div>
              </div>

              <div className="stats">
                <div className="stat-item">
                  <div className="stat-number">10K+</div>
                  <div className="stat-label">Pelanggan</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50K+</div>
                  <div className="stat-label">Produk</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">99%</div>
                  <div className="stat-label">Kepuasan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
