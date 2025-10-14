import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { gsap } from "gsap";



const Mentorship = () => {


  
  useEffect(() => {
    const butt = document.querySelector("#NAVBAR");
    const navcross = document.querySelector("#crossbutton");
    const sidebar = document.querySelector("#sidebar");

    if (!butt || !navcross || !sidebar) return; // safety check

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

    // 🧹 cleanup when component unmounts
    return () => {
      butt?.removeEventListener("click", () => {});
      navcross?.removeEventListener("click", () => {});
      sidebarButtons.forEach((btn) =>
        btn.removeEventListener("click", () => {})
      );
    };
  }, []);

    return(
        <div>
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
          <div className="view5" id="mentorship">
             <h1 className="h8">Find Your Perfect Mentor</h1>
             <p className="p2tag">Connect with experienced women entrepreneurs who understand your journey and <br /> can guide you to success.</p>
             <div className="boxes">
              <div className="box1">
                <p>500+</p>
                <p>Expert Mentors </p>
              </div>
              <div className="box1">
                <p>10,000+</p>
                <p>Successful Sessions</p>
              </div>
              <div className="box1">
                <p>4.8⭐</p>
                <p>Average Rating</p>
              </div>
             </div>
          </div>
          <div className="view6"> 
            <div className="contactform">
              <div className="form">
                  <div className="images"><img className="img" src="https://images.unsplash.com/photo-1758685848602-09e52ef9c7d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fGRyLiUyMG1lbnRvcnN8ZW58MHwwfDB8fHww" alt="" /></div>
                  <h2 className="h9">Dr. Anjali Mehta</h2>
                  <p className="p3tag">Handicrafts & Export</p>
                  <div className="list">
                    <p className="p4tag">Experience:</p>
                    <button className="btn5">15years</button>
                  </div>
                  <div className="list">
                    <p className="p5tag">Rating:</p>
                    <p className="rating">⭐4.8</p>
                  </div>
                  <div className="list">
                    <p className="p5tag">Sessions:</p>
                    <p className="rating">250+</p>
                  </div>
                  <div className="buttons">
                    <button className="butt">Book a Session
                    </button>
                    <button className="butt" id="chat"><div className="ch"><p>💬</p><p className="ch1">Chat</p></div>
                    </button>
                  </div>
              </div>
              <div  className="form">
                <div className="images"><img className="img" src="https://plus.unsplash.com/premium_photo-1663088721462-a4e2c799072d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODV8fG9yZ2FuaWMlMjBmYXJtaW5nfGVufDB8MHwwfHx8MA%3D%3D" alt="" /></div>
                <h2 className="h9">Kavita Singh</h2>
                <p className="p3tag">Organic Farming</p>
                <div className="list">
                    <p className="p4tag">Experience:</p>
                    <button className="btn5">10years</button>   
                 </div>
                  <div className="list">
                    <p className="p5tag">Rating:</p>
                    <p className="rating">⭐4.9</p>
                  </div>
                  <div className="list">
                    <p className="p5tag">Sessions:</p>
                    <p className="rating">250+</p>
                  </div>
                  <div className="buttons">
                    <button className="butt">Book a Session
                    </button>
                    <button className="butt" id="chat"><div className="ch"><p>💬</p><p className="ch1">Chat</p></div>
                    </button>
                  </div>
              </div>
              <div  className="form">
                <div className="images"><img className="img" src="https://images.unsplash.com/photo-1669572203665-7aa34235b41b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE0fHxUZXh0aWxlJTIwJTI2JTIwV2VhdmluZ3xlbnwwfDB8MHx8fDA%3D" alt="" /></div>
                <h2 className="h9">Radha Krishnan</h2>
                <p className="p3tag">Textile & Weaving</p>
                <div className="list">
                    <p className="p4tag">Experience:</p>
                    <button className="btn5">12years</button>
                  </div>
                   <div className="list">
                    <p className="p5tag">Rating:</p>
                    <p className="rating">⭐3.8</p>
                  </div>
                  <div className="list">
                    <p className="p5tag">Sessions:</p>
                    <p className="rating">250+</p>
                  </div>
                  <div className="buttons">
                    <button className="butt">Book a Session
                    </button>
                    <button className="butt" id="chat"><div className="ch"><p>💬</p><p className="ch1">Chat</p></div>
                    </button>
                  </div>
              </div>
             
            </div>
          </div>
           <div className="footer">
          <div className="footer-container">
            <div className="footer-section">
              <div className="logo-design"><img
                className="logo1"
                src="data:image/svg+xml;utf8,%3C!--%20File%20name%3A%20shayak-monogram.svg%20--%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22512%22%20height%3D%22512%22%20viewBox%3D%220%200%20512%20512%22%3E%0A%20%20%3Crect%20width%3D%22512%22%20height%3D%22512%22%20rx%3D%2296%22%20fill%3D%22%230ea5a4%22%3E%3C%2Frect%3E%0A%20%20%3Cpath%20d%3D%22M160%20184c0-44%2056-72%20112-72%2040%200%2072%2020%2072%2048%200%2028-32%2040-64%2056-48%2024-80%2044-80%2088%200%2044%2040%2072%2088%2072%2044%200%2080-20%2096-44%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%2228%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3C%2Fpath%3E%0A%3C%2Fsvg%3E%0A"
                alt=""
              />
              <h1 className="h6">Sahaayak</h1>
              </div>
              <p className="p1tag">Empowering rural women through mentorship, <br /> learning, and market access.</p>
            </div>
            <div>
              <h2 className="h7">Platform</h2>
              <p className="p10">find mentors</p>
              <p className="p10">learn skills</p>
              <p className="p10">marketplace</p>
              <p className="p10">commutnity</p>
            </div>
            <div>
              <h2 className="h7">Support</h2>
              <p className="p10">help center</p>
              <p className="p10">contact us</p>
              <p className="p10">safety guidlines</p>
              <p className="p10">terms of service</p>
            </div>
            <div>
              <h2 className="h7">Connect</h2>
              <p className="p10">whatsApp support</p>
              <p className="p10">Voice assistent</p>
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
export default Mentorship;