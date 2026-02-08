import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar/Navbar";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <>
      <div className="login-page">
        <div className="login-wrapper">
          <div className="login-image-section">
            <div className="login-overlay">
              <h1>Selamat Datang Kembali!</h1>
              <p>Masuk untuk melanjutkan belanja di Lab Mart</p>
              <div className="features-login">
                <div className="feature-item">
                  <span className="feature-icon">✨</span>
                  <span>Produk Berkualitas</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🚚</span>
                  <span>Pengiriman Cepat</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">💳</span>
                  <span>Pembayaran Aman</span>
                </div>
              </div>
            </div>
          </div>

          <div className="login-form-section">
            <div className="login-box">
              <div className="login-header">
                <h2>Masuk ke Akun</h2>
                <p className="login-subtitle">
                  Silakan masukkan detail akun Anda
                </p>
              </div>

              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="login-form">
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
                      placeholder="Masukkan password"
                      autoComplete="current-password"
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
                </div>

                <button type="submit" className="btn-login" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Memproses...
                    </>
                  ) : (
                    <>
                      <span>Masuk</span>
                      <span className="arrow">→</span>
                    </>
                  )}
                </button>
              </form>

              <p className="register-link">
                Belum punya akun?{" "}
                <Link to="/register">
                  Daftar sekarang <span className="link-arrow">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
