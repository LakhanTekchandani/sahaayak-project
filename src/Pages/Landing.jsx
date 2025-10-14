import React, { useEffect, useRef, useState } from "react";
import SplitText from "../Components/SplitText";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { gsap } from "gsap";

const Landing = () => {
  const landingRef = useRef(null);
  const mainPageRef = useRef(null);

  // ✅ check karo pehli baar hai ya nahi
  const [isFirstVisit, setIsFirstVisit] = useState(() => {
    return !sessionStorage.getItem("visited");
  });

  useEffect(() => {
    if (isFirstVisit) {
      // ✅ animation sirf pehli baar chalega
      const timer = setTimeout(() => {
        gsap.to(landingRef.current, {
          y: "-100%",
          duration: 1.5,
          ease: "power4.inOut",
          onComplete: () => {
            landingRef.current.style.display = "none";
            sessionStorage.setItem("visited", "true");
            setIsFirstVisit(false);
          },
        });

        if (mainPageRef.current) {
          gsap.to(mainPageRef.current, {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            ease: "power3.out",
          });
        }
      }, 1900);

      return () => clearTimeout(timer);
    } else {
      // ✅ agar pehli visit nahi hai to direct main-page dikhao
      if (landingRef.current) {
        landingRef.current.style.display = "none";
      }
      if (mainPageRef.current) {
        mainPageRef.current.style.opacity = 1;
      }
    }
  }, [isFirstVisit]);
  const handleAnimationComplete = () => {
    // Pehle thoda wait karo taki text puri tarah appear ho jaye
    setTimeout(() => {
      gsap.to(landingRef.current, {
        y: "-100%",
        duration: 1.2,
        ease: "power4.inOut",
        onComplete: () => {
          if (landingRef.current) landingRef.current.style.display = "none";
          if (mainPageRef.current) mainPageRef.current.style.opacity = 1;
          setIsFirstVisit(false);
        },
      });

      // Main-page fade-in
      if (mainPageRef.current) {
        gsap.to(mainPageRef.current, {
          opacity: 1,
          duration: 1,
          delay: 0.5,
          ease: "power3.out",
        });
      }
    }, 1900); // ✅ yaha 1s wait kara diya
  };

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
      <div className="landing-container" ref={landingRef}>
        <SplitText
          text="Welcome Our Website"
          className="landing-text"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
        />
      </div>
      <div className="main-page" ref={mainPageRef}>
        <div className="inner-page">
          <div className="Navbar">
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
          <div className="content">
            <div>
              <h1 className="heading">
                Empowering Rural Women
                <p className="E">Entrepreneurs</p>
              </h1>
              <p className="ptag">
                Transform your skills into sustainable income through
                mentorship, learning, and market access. Join thousands of rural
                women building successful businesses.
              </p>
              <div className="btn-div">
                <a href="login">
                  <button className="btn">Get Started Today</button>
                </a>
                <a href="mentorship" id="mentorship">
                  <button className="btn1">Find a Mentor</button>
                </a>
              </div>
            </div>
            <div className="image-section"></div>
          </div>
        </div>
        <div className="view1">
          <h1 className="h1">Everything You Need to Succeed</h1>
          <p className="p1">
            Our comprehensive platform provides all the tools, knowledge, and
            support you <br /> need to build and grow your business.
          </p>
          <div className="cards">
            <div className="card">
              <img
                className="img1"
                id="im"
                src="https://png.pngtree.com/png-vector/20190429/ourmid/pngtree-vector-men-avatar-icon-png-image_998237.jpg"
                alt=""
              />
              <h2 className="h2">Expert Mentorship</h2>
              <p className="p2">
                Connect with successful entrepreneurs and industry experts who
                understand your journey and can guide you to success.
              </p>
              <a href="mentorship" id="aa">
                <button className="btn2">Find a Mentor</button>
              </a>
            </div>
            <div className="card">
              <img
                className="img1"
                src="https://www.iconpacks.net/icons/2/free-opened-book-icon-3163-thumb.png"
                alt=""
              />
              <h2 className="h2">Skill Development</h2>
              <p className="p2">
                Access comprehensive courses on business skills, financial
                literacy, and digital marketing tailored for rural
                entrepreneurs.
              </p>
              <a href="learning" id="aa">
                <button className="btn2">Start Learning</button>
              </a>
            </div>
            <div className="card">
              <img
                className="img1"
                src="https://cdn-icons-png.freepik.com/256/15782/15782830.png?semt=ais_white_label"
                alt=""
              />
              <h2 className="h2">Market Access</h2>
              <p className="p2">
                Showcase and sell your products to a wider audience through our
                dedicated marketplace for rural women entrepreneurs.
              </p>
              <a href="marketplace" id="aa">
                <button className="btn2" id="bt">
                  Explore Market
                </button>
              </a>
            </div>
            <div className="card">
              <img
                className="img1"
                src="https://lh4.googleusercontent.com/proxy/Q_AgPrYJol0DU4HtwhlmJtLXwFxafB7PMdSToOixfmvYX6tykzJP8tF0-Jm8WL-tZikJdHmEereioKdM5nhISAd-ZLD-JI93UdZ7VzMDARVwhoFnWO6yrg1w"
                alt=""
              />
              <h2 className="h2">Community Support</h2>
              <p className="p2">
                Join a supportive network of like-minded women, share
                experiences, and grow together in a safe space.
              </p>
              <a href="community" id="aa">
                <button className="btn2" id="bt1">
                  Join Community
                </button>
              </a>
            </div>
          </div>
        </div>
        <div className="view2">
          <h1 className="h3">Making a Real Impact</h1>
          <p className="p3">
            See how we're transforming lives and building stronger rural
            economies through <br /> empowerment and opportunity.
          </p>
          <div className="container">
            <div>
              <p className="p4">10,000+</p>
              <p className="p5">Women Empowered</p>
              <p className="p6">
                Successful entrepreneurs across rural communities
              </p>
            </div>
            <div>
              <p className="p4">500+</p>
              <p className="p5">Expert Mentors</p>
              <p className="p6">Industry professionals ready to guide you</p>
            </div>
            <div>
              <p className="p4">₹2.5Cr+</p>
              <p className="p5">Revenue Generated</p>
              <p className="p6">Collective earnings by our community members</p>
            </div>
            <div>
              <p className="p4">150+</p>
              <p className="p5">Villages Connected</p>
              <p className="p6">Rural communities with active participation</p>
            </div>
          </div>
        </div>
        <div className="view3">
          <h1 className="h4">Success Stories</h1>
          <p className="p7">
            Hear from real women who have transformed their lives and
            communities through <br /> our platform.
          </p>
          <div className="container1">
            <div className="card1">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <p className="p8">
                "This platform helped me connect with mentors who guided me to
                scale my handicrafts business. I've increased my income by 300%
                in just 6 months!"
              </p>
              <div className="profile">
                <p className="name-logo">P</p>
                <div>
                  <p className="name">Priya Sharma</p>
                  <p className="professional">Handicrafts Enterprise Rajasthan</p>
                </div>
              </div>
            </div>
            <div className="card1">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <p className="p8">
                "The financial literacy courses taught me how to manage my
                farm's finances better. Now I have savings and a clear business
                plan for expansion."
              </p>
              <div className="profile">
                <p className="name-logo" id="bt9">
                  S
                </p>
                <div className="bt2">
                  <p className="name">Sunita Devi</p>
                  <p className="professional">Organic Farming Bihar</p>
                </div>
              </div>
            </div>
            <div className="card1">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <p className="p8">
                "Through the marketplace, I found customers from cities who
                appreciate traditional weaving. My monthly income has doubled!"
              </p>
              <div className="profile">
                <p className="name-logo" id="bt9">
                  M
                </p>
                <div className="bt2">
                  <p className="name">Meera Patel</p>
                  <p className="professional">Textile Weaving Gujarat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="view4">
          <h1 className="h5">Ready to Start Your Journey?</h1>
          <p className="p9">
            Join our community of empowered rural women entrepreneurs. Your
            success story starts here.
          </p>
          <div className="btn-div1">
            <a href="login">
              <button className="btn3">Get started free </button>
            </a>
            <a href="marketplace">
              {" "}
              <button className="btn3">Explore Marketplace</button>
            </a>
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
                Empowering rural women through mentorship, <br /> learning, and
                market access.
              </p>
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
    </div>
  );
};

export default Landing;
