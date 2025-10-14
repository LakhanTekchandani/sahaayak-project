import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { gsap } from "gsap";

const Community = () => {
  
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
  return (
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
        <h1 className="h10">Community Forum</h1>
        <p className="p6tag">
          Connect, share experiences, and learn from fellow women entrepreneurs.
          Ask <br /> questions, share success stories, and build meaningful
          relationships.
        </p>
      </div>
      <div className="view9">
        <div className="boxes2">
          <div className="box7">
            <p className="c">2500+</p>
            <p className="c1">Active Members</p>
          </div>
          <div className="box7">
            <p className="c">8,900+</p>
            <p className="c1">Discussions</p>
          </div>
          <div className="box7">
            <p className="c">45K+</p>
            <p className="c1">Helpful Answers</p>
          </div>
          <div className="box7">
            <p className="c">95%</p>
            <p className="c1">Questions Answered</p>
          </div>
        </div>
        <div className="big-section">
          <div className="box5">
            <div className="line2">
              <p className="c2">Recent Discussions</p>
              <button className="btn10">Start Discussion</button>
            </div>
            <div className="boxes3">
              <div className="box8">
                <div className="line4">
                  <div className="inner-line">
                    <img className="im" src="https://images.unsplash.com/photo-1635790073975-ac99496914e3?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                    <div>
                      <p className="c4">How to price handmade products?</p>
                      <p className="c5">by Priya Sharma · Handicrafts Entrepreneur</p>
                    </div>
                  </div>
                  <div>
                    <p className="c6">Business</p>
                  </div>
                </div>
                <div className="line5">
                  <div className="inner-line1">
                    <p className="comment">💬 23 replies</p>
                    <p className="likes">👍 45 likes</p>
                  </div>
                  <div>
                    <p className="hour">2 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="box8">
                <div className="line4">
                  <div className="inner-line">
                    <img className="im" src="https://images.unsplash.com/photo-1728375143755-406db3bdfdea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmVzdCUyMHByYWN0aWNlcyUyMGZvciUyMG9yZ2FuaWMlMjBjZXJ0aWZpY2F0aW9ufGVufDB8MHwwfHx8MA%3D%3D" alt="" />
                    <div>
                      <p className="c4">Best practices for organic certification</p>
                      <p className="c5">by Sunita Devi · Organic Farmer</p>
                    </div>
                  </div>
                  <div>
                    <p className="c6">Agriculture</p>
                  </div>
                </div>
                 <div className="line5">
                  <div className="inner-line1">
                    <p className="comment">💬 18 replies</p>
                    <p className="likes">👍 34 likes</p>
                  </div>
                  <div>
                    <p className="hour">5 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="box8">
                <div className="line4">
                  <div className="inner-line">
                    <img className="im" src="https://plus.unsplash.com/premium_photo-1747816992993-73b3baa6b0bd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                    <div>
                      <p className="c4">Finding customers in urban markets</p>
                      <p className="c5">by Meera Patel · Textile Weaver</p>
                    </div>
                  </div>
                  <div>
                    <p className="c6">Marketing</p>
                  </div>
                </div>
                 <div className="line5">
                  <div className="inner-line1">
                    <p className="comment">💬 31 replies</p>
                    <p className="likes">👍 67 likes</p>
                  </div>
                  <div>
                    <p className="hour">1 day ago</p>
                  </div>
                </div>
              </div>
              <div className="box8">
                <div className="line4">
                  <div className="inner-line">
                    <img className="im" src="https://images.unsplash.com/photo-1582138079379-4d3f79f61269?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fHBhY2thZ2luZyUyMGlkZWFzJTIwZm9yJTIwaG9tZW1hZGUlMjBwcm9kdWN0c3xlbnwwfDB8MHx8fDA%3D" alt="" />
                    <div>
                      <p className="c4">Packaging ideas for homemade products</p>
                      <p className="c5">by Kavita Singh · Food Processing</p>
                    </div>
                  </div>
                  <div>
                    <p className="c6">Operations</p>
                  </div>
                </div>
                 <div className="line5">
                  <div className="inner-line1">
                    <p className="comment">💬 15 replies</p>
                    <p className="likes">👍 28 likes</p>
                  </div>
                  <div>
                    <p className="hour">1 days ago</p>
                  </div>
                </div>
              </div>
              <div className="box8">
                <div className="line4">
                  <div className="inner-line">
                    <img className="im" src="https://images.unsplash.com/photo-1705826556333-f8662ecd99e2?q=80&w=1242&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                    <div>
                      <p className="c4">Managing seasonal business fluctuations</p>
                      <p className="c5">by Anita Reddy · Dairy Products</p>
                    </div>
                  </div>
                  <div>
                    <p className="c6">Finance</p>
                  </div>
                </div>
                 <div className="line5">
                  <div className="inner-line1">
                    <p className="comment">💬 27 replies</p>
                    <p className="likes">👍 52 likes</p>
                  </div>
                  <div>
                    <p className="hour">2 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="box6">
            <h3 className="head">Community Groups</h3>
            <div className="Boxes5">
              <div className="box9">
                <p className="c7">Handicrafts Network</p>
                <p className="c8">Connect with artisans and share craft techniques</p>
                <div className="line8">
                  <p>👥1250</p>
                  <p>📈450 posts</p>
                </div>
                <button className="btn11">Join Group</button>
              </div>
              <div  className="box9">
                 <p className="c7">Organic Farming Circle</p>
                <p className="c8">Sustainable farming practices and tips</p>
                <div className="line8">
                  <p>👥850</p>
                  <p>📈320 posts</p>
                </div>
                <button className="btn11">Join Group</button>
              </div>
              <div  className="box9">
                 <p className="c7">Digital Marketing Help</p>
                <p className="c8">Learn to promote your business online</p>
                <div className="line8">
                  <p>👥1560</p>
                  <p>📈680 posts</p>
                </div>
                <button className="btn11">Join Group</button>
              </div>
              <div  className="box9">
                 <p className="c7">Export Ready Entrepreneurs</p>
                <p className="c8">Taking your business to global markets</p>
                <div className="line8">
                  <p>👥450</p>
                  <p>📈210 posts</p>
                </div>
                <button className="btn11">Join Group</button>
              </div>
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
export default Community;
