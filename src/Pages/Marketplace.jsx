import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { gsap } from "gsap";

const Marketplace = () => {
  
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
            <div>
              <h1 className="h10">Rural Women Marketplace</h1>
              <p className="p6tag">Discover authentic products made by talented women entrepreneurs from across the country.</p>
            </div>
            <div className="boxes1">
              <div className="box2">
                <p>5,000+</p>
                <p>Products</p>
              </div>
              <div className="box2">
                 <p>1,200+</p>
                <p>Women Sellers</p>
              </div>
              <div className="box2">
                 <p>25+</p>
                <p>States</p>
              </div>
              <div className="box2">
                 <p>4.8⭐</p>
                <p>Avg Rating</p>
              </div>
            </div>
            <div className="view8">
              <div className="box3">
                <img className="img6" src="https://images.unsplash.com/photo-1595595175455-740365521cd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fEhhbmR3b3ZlbiUyMFNpbGslMjBTYXJlZXxlbnwwfHwwfHx8MA%3D%3D" alt="" />
                <div className="overlay">
                  <div><h2>Handwoven Silk Saree</h2> <p>by Meera Textiles</p></div>
                  <button className="btn8">₹3500</button>
                </div>
                <div className="location">
                  <p>📌Gujarat</p>
                  <p>⭐4.8(45)</p>
                </div>
                <div className="butt1"><button className="btn9">Add to Cart</button></div>
              </div>
              <div className="box3">
                <img className="img6" src="https://images.unsplash.com/photo-1702041295331-840d4d9aa7c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8b3JnYW5pYyUyMHR1cm1lcmljJTIwcG93ZGVyfGVufDB8MHwwfHx8MA%3D%3D" alt="" />
                <div className="overlay">
                  <div><h2>Organic Turmeric Powder</h2> <p>by Sunita Organic Farm</p></div>
                  <button className="btn8">₹250</button>
                </div>
                <div className="location">
                  <p>📌Gujarat</p>
                  <p>⭐4.8(45)</p>
                </div>
                <div className="butt1"><button className="btn9">Add to Cart</button></div>
              </div>
              <div className="box3">
                 <img className="img6" src="https://images.unsplash.com/photo-1609881822242-f26da08bf76a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VHJhZGl0aW9uYWwlMjBDbGF5JTIwUG90dGVyeSUyMFNldHxlbnwwfDB8MHx8fDA%3D" alt="" />
                 <div className="overlay">
                  <div><h2>Traditional Clay Pottery Set</h2> <p>by Priya Handicrafts</p></div>
                  <button className="btn8">₹800</button>
                </div>
                <div className="location">
                  <p>📌Gujarat</p>
                  <p>⭐4.8(45)</p>
                </div>
                <div className="butt1"><button className="btn9">Add to Cart</button></div>
              </div>
              <div className="box3">
                 <img className="img6" src="https://images.unsplash.com/photo-1758487424832-a53ae6cdefdb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SGFuZG1hZGUlMjBKdXRlJTIwQmFnc3xlbnwwfDB8MHx8fDA%3D" alt="" />
                 <div className="overlay">
                  <div><h2>Handmade Jute Bags</h2> <p>by Rural Craft Co-op</p></div>
                  <button className="btn8">₹400</button>
                </div>
                <div className="location">
                  <p>📌Gujarat</p>
                  <p>⭐4.8(45)</p>
                </div>
                <div className="butt1"><button className="btn9">Add to Cart</button></div>
              </div>
              <div className="box3">
                 <img className="img6" src="https://images.unsplash.com/photo-1719871766551-b9ecf87eee51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UHVyZSUyMEhvbmV5JTIwKDFrZyl8ZW58MHwwfDB8fHww" alt="" />
                 <div className="overlay">
                  <div><h2>Pure Honey (1kg)</h2> <p>by Kavita Bee Farm</p></div>
                  <button className="btn8">₹600</button>
                </div>
                <div className="location">
                  <p>📌Gujarat</p>
                  <p>⭐4.8(45)</p>
                </div>
                <div className="butt1" ><button className="btn9">Add to Cart</button></div>
              </div>
              <div className="box3">
                 <img className="img6" src="https://images.unsplash.com/photo-1444362408440-274ecb6fc730?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEVtYnJvaWRlcmVkJTIwQ3VzaGlvbiUyMENvdmVyc3xlbnwwfDB8MHx8fDA%3D" alt="" />
                 <div className="overlay">
                  <div><h2>Embroidered Cushion Covers</h2> <p>by Anita Designs</p></div>
                  <button className="btn8">₹3500</button>
                </div>
                <div className="location">
                  <p>📌Gujarat</p>
                  <p>⭐4.8(45)</p>
                </div>
                <div className="butt1"><button className="btn9">Add to Cart</button></div>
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
export default Marketplace;