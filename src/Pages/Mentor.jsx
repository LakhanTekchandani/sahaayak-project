import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { gsap } from "gsap";

const Mentor = () => {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    location: "",
    professionalBackground: "",
    areasOfMentorship: "",
    aboutYou: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const butt = document.querySelector("#NAVBAR");
    const navcross = document.querySelector("#crossbutton");
    const sidebar = document.querySelector("#sidebar");

    if (!butt || !navcross || !sidebar) return;

    butt.addEventListener("click", () => {
      gsap.to(sidebar, { left: 0, duration: 0.5, ease: "power2.out" });
    });

    navcross.addEventListener("click", () => {
      gsap.to(sidebar, { left: "-100%", duration: 0.5, ease: "power2.in" });
    });

    const sidebarButtons = sidebar.querySelectorAll("button, a");
    sidebarButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
          gsap.to(sidebar, { left: "-100%", duration: 0.5, ease: "power2.in" });
        }
      });
    });

    return () => {
      butt?.removeEventListener("click", () => {});
      navcross?.removeEventListener("click", () => {});
      sidebarButtons.forEach((btn) =>
        btn.removeEventListener("click", () => {})
      );
    };
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission - CONNECTED TO BACKEND
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const API = process.env.REACT_APP_API_URL || 'https://sahaayak-backend-1.onrender.com';
      const response = await fetch(`${API}/api/auth/signup/mentor`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        alert('✅ Mentor Registration Successful! Welcome to Sahaayak!');
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/profile');
      } else {
        setError(data.message);
        alert('❌ ' + data.message);
      }
    } catch (error) {
      console.error('Registration Error:', error);
      setError('Network error. Please check if backend is running!');
      alert('❌ Cannot connect to server. Make sure backend is running on port 5000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="mentor">
     <div className="Navbar" id="n">
            <div className="sahaayak">
              <img
                className="im8"
                src="data:image/svg+xml;utf8,%3C!--%20File%20name%3A%20shayak-monogram.svg%20--%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22512%22%20height%3D%22512%22%20viewBox%3D%220%200%20512%20512%22%3E%0A%20%20%3Crect%20width%3D%22512%22%20height%3D%22512%22%20rx%3D%2296%22%20fill%3D%22%230ea5a4%22%3E%3C%2Frect%3E%0A%20%20%3Cpath%20d%3D%22M160%20184c0-44%2056-72%20112-72%2040%200%2072%2020%2072%2048%200%2028-32%2040-64%2056-48%2024-80%2044-80%2088%200%2044%2040%2072%2088%2072%2044%200%2080-20%2096-44%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%2228%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3C%2Fpath%3E%0A%3C%2Fsvg%3E%0A"
                alt=""
              />
              <a href="" className="logo-name2">
                <p className="u1">Sahaayak</p>
              </a>
            </div>
            <div className="inner-navbar" id="NAVBAR">
  {localStorage.getItem('token') ? (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <a href="/profile">
        <button className="login1" style={{ background: 'linear-gradient(90deg, #2a4c65, #fd8a95, #f9b294)' }}>
          My Profile
        </button>
      </a>
    </div>
  ) : (
    <a href="/sign up">
      <button className="login1">Signup</button>
    </a>
  )}
  <img
    className="im9"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMQ1kRoRVcQ9OHeSofYH2vKwXokRtSP2uVyw&s"
    alt=""
  />
</div>
          </div>
          <div className="navbar" id="sidebar">
            <div className="logo-section">
              <div id="size">
                <div className="li">
                  <img
                  className="logo"
                  src="data:image/svg+xml;utf8,%3C!--%20File%20name%3A%20shayak-monogram.svg%20--%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22512%22%20height%3D%22512%22%20viewBox%3D%220%200%20512%20512%22%3E%0A%20%20%3Crect%20width%3D%22512%22%20height%3D%22512%22%20rx%3D%2296%22%20fill%3D%22%230ea5a4%22%3E%3C%2Frect%3E%0A%20%20%3Cpath%20d%3D%22M160%20184c0-44%2056-72%20112-72%2040%200%2072%2020%2072%2048%200%2028-32%2040-64%2056-48%2024-80%2044-80%2088%200%2044%2040%2072%2088%2072%2044%200%2080-20%2096-44%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%2228%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3C%2Fpath%3E%0A%3C%2Fsvg%3E%0A"
                  alt=""
                />
                <h1 className="htag">Sahaayak</h1>
                </div>
                <div id="crossbutton">
                  <img
                    className="im10"
                    src="https://tse1.mm.bing.net/th?id=OIP.xhHaSPPGx-5LlduU1L2L1QHaHa&pid=Api&P=0&h=180"
                    alt=""
                  />
                </div>
              </div>
            </div>
            <div className="nav-links">
              <a className="a" id="v1" href="/">
                Home
              </a>
              <a className="a" href="/Mentorship">
                Mentorship
              </a>
              <a className="a" href="/Learning">
                Learning
              </a>
              <a className="a" href="/Marketplace">
                Marketplace
              </a>
              <a className="a" href="/Community">
                Community
              </a>
            </div>
            <div className="login-line">
               {localStorage.getItem('token') ? (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <a href="/profile">
        <button className="profilebutton" style={{ background: 'linear-gradient(90deg, #2a4c65, #fd8a95, #f9b294)' }}>
          My Profile
        </button>
      </a>
     
    </div>
  ) : (
    <a href="/sign up">
      <button className="login">Signup</button>
    </a>
  )}
            </div>
          </div>

      <div>
        <h1 className="h10">Mentor & Expert</h1>
        <p className="p6tag">
          I want to guide and support rural women entrepreneurs
        </p>
      </div>

      <div className="box11">
        <div className="inner-box">
          <h2 className="tg1">Complete Your Registration</h2>
          <p className="t7">Help us personalize your experience by providing some basic information.</p>
          
          {error && <p style={{color: 'red', textAlign: 'center', marginBottom: '15px'}}>{error}</p>}
          
          <form onSubmit={handleSubmit}>
            <div className="tags">
              <div className="tag">
                <label className="label">Full Name*</label>
                <input 
                  className="input" 
                  type="text" 
                  name="fullName"
                  placeholder="Enter Your Full Name" 
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="tag">
                <label className="label">Email Address*</label>
                <input 
                  className="input" 
                  type="email" 
                  name="email"
                  placeholder="Enter Email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              
              <div className="tag">
                <label className="label">Password*</label>
                <input 
                  className="input" 
                  type="password" 
                  name="password"
                  placeholder="Enter Password (min 6 characters)" 
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                />
              </div>
              
              <div className="tag">
                <label className="label">Phone Number*</label>
                <input 
                  className="input" 
                  type="tel" 
                  name="phone"
                  placeholder="+91 1234567890" 
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="tag">
                <label className="label">Location*</label>
                <input 
                  className="input" 
                  type="text" 
                  name="location"
                  placeholder="Village, District, State" 
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="tags1">
              <label className="skills">Professional Background</label>
              <textarea 
                name="professionalBackground"
                placeholder="Describe your professional experience and expertise" 
                className="message"
                value={formData.professionalBackground}
                onChange={handleChange}
                required
              />
            </div>

            <div className="tags1">
              <label className="skills">Areas of Mentorship</label>
              <textarea 
                name="areasOfMentorship"
                placeholder="What areas can you provide mentorship in? (e.g., business planning, marketing, finance...)" 
                className="message"
                value={formData.areasOfMentorship}
                onChange={handleChange}
                required
              />
            </div>

            <div className="tags1">
              <label className="skills">About You</label>
              <textarea 
                name="aboutYou"
                placeholder="Tell us a bit about yourself and your goals" 
                className="message"
                value={formData.aboutYou}
                onChange={handleChange}
                required
              />
            </div>

            <button 
              type="submit" 
              className="but1"
              disabled={loading}
              style={{
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Registering...' : 'Complete Registration'}
            </button>
          </form>
          
          <p style={{textAlign: 'center', marginTop: '15px'}}>
            Already have an account? <a href="/login" style={{color: '#0ea5a4'}}>Login here</a>
          </p>
        </div>
      </div>

      <div className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <div className="logo-design">
              <img
                className="logo1"
                src="data:image/svg+xml;utf8,%3C!--%20File%20name%3A%20shayak-monogram.svg%20--%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22512%22%20height%3D%22512%22%20viewBox%3D%220%200%20512%20512%22%3E%0A%20%20%3Crect%20width%3D%22512%22%20height%3D%22512%22%20rx%3D%2296%22%20fill%3D%22%230ea5a4%22%3E%3C%2Frect%3E%0A%20%20%3Cpath%20d%3D%22M160%20184c0-44%2056-72%20112-72%2040%200%2072%2020%2072%2048%200%2028-32%2040-64%2056-48%2024-80%2044-80%2088%200%2044%2040%2072%2088%2072%2044%200%2080-20%2096-44%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%2228%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3C%2Fpath%3E%0A%3C%2Fsvg%3E%0A"
                alt=""
              />
              <h1 className="h6">Sahaayak</h1>
            </div>
            <p className="p1tag">
              Empowering rural women through mentorship, <br /> learning, and market access.
            </p>
          </div>
          <div>
            <h2 className="h7">Platform</h2>
            <p className="p10">find mentors</p>
            <p className="p10">learn skills</p>
            <p className="p10">marketplace</p>
            <p className="p10">community</p>
          </div>
          <div>
            <h2 className="h7">Support</h2>
            <p className="p10">help center</p>
            <p className="p10">contact us</p>
            <p className="p10">safety guidelines</p>
            <p className="p10">terms of service</p>
          </div>
          <div>
            <h2 className="h7">Connect</h2>
            <p className="p10">whatsApp support</p>
            <p className="p10">Voice assistant</p>
            <p className="p10">regional centers</p>
            <p className="p10">success stories</p>
          </div>
        </div>
        <hr className="hr" />
        <p className="copyright">© 2025 Sahaayak. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Mentor;