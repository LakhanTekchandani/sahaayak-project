import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
     const API = process.env.REACT_APP_API_URL || "https://sahaayak-backend-1.onrender.com";
const res = await fetch(`${API}/api/auth/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({ email, password }),

      });

      const data = await res.json();
      
      if (data.success) {
        alert("✅ Login successful! Welcome back!");
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate("/profile");
      } else {
        setError(data.message);
        alert("❌ " + data.message);
      }
    } catch (error) {
      console.error('Login Error:', error);
      setError("Network error. Please check if backend is running!");
      alert("❌ Cannot connect to server. Please check your internet or backend status.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
       background: 'linear-gradient(90deg, #b4c7d4, #e0a2a8, #eac8b9)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <img
            style={{ width: '60px', height: '60px', marginBottom: '10px' }}
            src="data:image/svg+xml;utf8,%3C!--%20File%20name%3A%20shayak-monogram.svg%20--%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22512%22%20height%3D%22512%22%20viewBox%3D%220%200%20512%20512%22%3E%0A%20%20%3Crect%20width%3D%22512%22%20height%3D%22512%22%20rx%3D%2296%22%20fill%3D%22%230ea5a4%22%3E%3C%2Frect%3E%0A%20%20%3Cpath%20d%3D%22M160%20184c0-44%2056-72%20112-72%2040%200%2072%2020%2072%2048%200%2028-32%2040-64%2056-48%2024-80%2044-80%2088%200%2044%2040%2072%2088%2072%2044%200%2080-20%2096-44%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%2228%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3C%2Fpath%3E%0A%3C%2Fsvg%3E%0A"
            alt="Sahaayak Logo"
          />
          <h2 style={{ 
            color: '#333',
            fontSize: '28px',
            marginBottom: '10px',
            fontWeight: 'bold'
          }}>
            Welcome Back!
          </h2>
          <p style={{ color: '#666', fontSize: '14px' }}>
            Login to continue to Sahaayak
          </p>
        </div>

        {error && (
          <div style={{
            background: '#fee',
            color: '#c33',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#333',
              fontWeight: '500',
              fontSize: '14px'
            }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '14px',
                transition: 'border 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#0ea5a4'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#333',
              fontWeight: '500',
              fontSize: '14px'
            }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '14px',
                transition: 'border 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#0ea5a4'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              background: loading ? '#ccc' : '#0ea5a4',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.3s',
              marginBottom: '20px'
            }}
            onMouseEnter={(e) => !loading && (e.target.style.background = '#0d9591')}
            onMouseLeave={(e) => !loading && (e.target.style.background = '#0ea5a4')}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center',
          fontSize: '14px',
          color: '#666'
        }}>
          <p style={{ marginBottom: '10px' }}>
            Don't have an account?{' '}
            <a 
              href="/sign up" 
              style={{ 
                color: '#0ea5a4', 
                textDecoration: 'none',
                fontWeight: '600'
              }}
            >
              Sign Up
            </a>
          </p>
          <p>
            <a 
              href="/forgotpassword" 
              style={{ 
                color: '#0ea5a4', 
                textDecoration: 'none',
                fontSize: '13px'
              }}
            >
              Forgot Password?
            </a>
          </p>
        </div>

        <div style={{
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #e0e0e0',
          textAlign: 'center'
        }}>
          <a 
            href="/" 
            style={{
              color: '#666',
              textDecoration: 'none',
              fontSize: '13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;