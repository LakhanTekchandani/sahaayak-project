import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        navigate('/login');
        return;
      }
      const API = process.env.REACT_APP_API_URL || 'https://sahaayak-backend-1.onrender.com';
      const response = await fetch(`${API}/api/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        credentials: "include",
      });

      const data = await response.json();
      
      if (data.success) {
        setUser(data.user);
        setProfile(data.profile);
      } else {
        alert('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      }
    } catch (error) {
      console.error('Profile Error:', error);
      alert('Cannot connect to server!');
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const API = process.env.REACT_APP_API_URL || 'https://sahaayak-backend-1.onrender.com';
      await fetch(`${API}/api/auth/logout`, {
        method: 'POST',
        credentials: "include",
      });
      
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      alert('✅ Logged out successfully!');
      navigate('/login');
    } catch (error) {
      console.error('Logout Error:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '5px solid #0ea5a4',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
          }}></div>
          <p style={{ marginTop: '20px', color: '#666' }}>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <p>Not logged in. Redirecting...</p>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(90deg, #b4c7d4, #e0a2a8, #eac8b9)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        {/* Header Section */}
        <div style={{
          background: 'linear-gradient(135deg, #0ea5a4 0%, #0d9591 100%)',
          padding: '40px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{
            width: '100px',
            height: '100px',
            background: 'white',
            borderRadius: '50%',
            margin: '0 auto 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            fontWeight: 'bold',
            color: '#0ea5a4',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
          }}>
            {user.fullName.charAt(0).toUpperCase()}
          </div>
          <h1 style={{ 
            fontSize: '32px', 
            marginBottom: '10px',
            fontWeight: 'bold'
          }}>
            {user.fullName}
          </h1>
          <div style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.2)',
            padding: '8px 20px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            {user.role}
          </div>
        </div>

        {/* Profile Info Section */}
        <div style={{ padding: '40px' }}>
          <h2 style={{
            fontSize: '24px',
            marginBottom: '25px',
            color: '#333',
            fontWeight: 'bold'
          }}>
            Profile Information
          </h2>

          <div style={{
            display: 'grid',
            gap: '20px'
          }}>
            <div style={{
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '12px',
              borderLeft: '4px solid #0ea5a4'
            }}>
              <p style={{ 
                fontSize: '12px', 
                color: '#666', 
                marginBottom: '5px',
                fontWeight: '600',
                textTransform: 'uppercase'
              }}>
                Email Address
              </p>
              <p style={{ 
                fontSize: '16px', 
                color: '#333',
                fontWeight: '500'
              }}>
                {user.email}
              </p>
            </div>

            <div style={{
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '12px',
              borderLeft: '4px solid #0ea5a4'
            }}>
              <p style={{ 
                fontSize: '12px', 
                color: '#666', 
                marginBottom: '5px',
                fontWeight: '600',
                textTransform: 'uppercase'
              }}>
                Phone Number
              </p>
              <p style={{ 
                fontSize: '16px', 
                color: '#333',
                fontWeight: '500'
              }}>
                {user.phone}
              </p>
            </div>

            <div style={{
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '12px',
              borderLeft: '4px solid #0ea5a4'
            }}>
              <p style={{ 
                fontSize: '12px', 
                color: '#666', 
                marginBottom: '5px',
                fontWeight: '600',
                textTransform: 'uppercase'
              }}>
                Location
              </p>
              <p style={{ 
                fontSize: '16px', 
                color: '#333',
                fontWeight: '500'
              }}>
                📍 {user.location}
              </p>
            </div>

            <div style={{
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '12px',
              borderLeft: '4px solid #0ea5a4'
            }}>
              <p style={{ 
                fontSize: '12px', 
                color: '#666', 
                marginBottom: '5px',
                fontWeight: '600',
                textTransform: 'uppercase'
              }}>
                About
              </p>
              <p style={{ 
                fontSize: '16px', 
                color: '#333',
                lineHeight: '1.6'
              }}>
                {user.aboutYou}
              </p>
            </div>

            {/* Role-specific information */}
            {user.role === 'entrepreneur' && profile && (
              <>
                <div style={{
                  padding: '20px',
                  background: '#fff3cd',
                  borderRadius: '12px',
                  borderLeft: '4px solid #ffc107'
                }}>
                  <p style={{ 
                    fontSize: '12px', 
                    color: '#856404', 
                    marginBottom: '5px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    Skills & Expertise
                  </p>
                  <p style={{ 
                    fontSize: '16px', 
                    color: '#333',
                    lineHeight: '1.6'
                  }}>
                    {profile.skills}
                  </p>
                </div>

                <div style={{
                  padding: '20px',
                  background: '#fff3cd',
                  borderRadius: '12px',
                  borderLeft: '4px solid #ffc107'
                }}>
                  <p style={{ 
                    fontSize: '12px', 
                    color: '#856404', 
                    marginBottom: '5px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    Business Experience
                  </p>
                  <p style={{ 
                    fontSize: '16px', 
                    color: '#333',
                    lineHeight: '1.6'
                  }}>
                    {profile.businessExperience}
                  </p>
                </div>
              </>
            )}

            {user.role === 'mentor' && profile && (
              <>
                <div style={{
                  padding: '20px',
                  background: '#d1ecf1',
                  borderRadius: '12px',
                  borderLeft: '4px solid #17a2b8'
                }}>
                  <p style={{ 
                    fontSize: '12px', 
                    color: '#0c5460', 
                    marginBottom: '5px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    Professional Background
                  </p>
                  <p style={{ 
                    fontSize: '16px', 
                    color: '#333',
                    lineHeight: '1.6'
                  }}>
                    {profile.professionalBackground}
                  </p>
                </div>

                <div style={{
                  padding: '20px',
                  background: '#d1ecf1',
                  borderRadius: '12px',
                  borderLeft: '4px solid #17a2b8'
                }}>
                  <p style={{ 
                    fontSize: '12px', 
                    color: '#0c5460', 
                    marginBottom: '5px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    Areas of Mentorship
                  </p>
                  <p style={{ 
                    fontSize: '16px', 
                    color: '#333',
                    lineHeight: '1.6'
                  }}>
                    {profile.areasOfMentorship}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{
            marginTop: '40px',
            display: 'flex',
            gap: '15px',
            flexWrap: 'wrap'
          }}>
            <button 
              onClick={() => navigate('/')}
              style={{
                flex: '1',
                minWidth: '150px',
                padding: '14px 30px',
                background: '#0ea5a4',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.background = '#0d9591'}
              onMouseLeave={(e) => e.target.style.background = '#0ea5a4'}
            >
              🏠 Go to Home
            </button>

            <button 
              onClick={handleLogout}
              style={{
                flex: '1',
                minWidth: '150px',
                padding: '14px 30px',
                background: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.background = '#c82333'}
              onMouseLeave={(e) => e.target.style.background = '#dc3545'}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      {/* Add keyframes for loading animation */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Profile;