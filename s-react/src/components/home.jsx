import React from "react";
import "./home.css";

export default function Home() {
  return (
    <>
      {/* Banner */}
      <div className="banner">
        <video autoPlay muted loop playsInline className="bg-video">
          <source src="/assests/banner.mp4" type="video/mp4" />
        </video>
        <div className="banner-content">
          <img src="/assests/logo.png" alt="Banner Logo" className="bimg" />
        </div>
      </div>

      {/* Specials */}
      <section className="scroller-section" id="special-section">
        <h1>Special</h1>
        <HorizontalScroller items={signaturedishes} />
      </section>

      {/* Best Sellers */}
      <section className="scroller-section" id="bestseller-section">
        <h1>Best Sellers</h1>
        <HorizontalScroller items={BestSellers} />
      </section>

      {/* About */}
      <section className="about">
        <h3>About iSpice Majesty</h3>
        <h1>Best Fine Dining in Karachi</h1>
        <p className="para">
          Elevate your fine dining experience at Mizaaj, where every meal is a
          vibrant celebration of flavors and visuals. More than just a
          restaurant, Mizaaj offers a unique and unforgettable journey through
          the world of exquisite cuisine.
        </p>

        <div className="div">
          <h1>Our Menu</h1>
          <div className="menu">
            <a href="#soups">Soups</a>
            <a href="#casuals">Casuals</a>
            <a href="#bbq">BBQ</a>
            <a href="#pakistani">Pakistani</a>
            <a href="#steaks">Steaks</a>
            <a href="#continental">Continental</a>
          </div>
        </div>

        <div className="menu-gallery">
          <div className="m">
            <img
              src="https://mizaajrestaurant.com/wp-content/uploads/2025/03/1.png"
              alt=""
            />
          </div>
          <div className="m">
            <img
              src="https://mizaajrestaurant.com/wp-content/uploads/2025/03/2.png"
              alt=""
            />
          </div>
          <div className="m">
            <img
              src="https://mizaajrestaurant.com/wp-content/uploads/2025/03/3.png"
              alt=""
            />
          </div>
          <div className="m">
            <img
              src="https://mizaajrestaurant.com/wp-content/uploads/2025/03/4.png"
              alt=""
            />
          </div>
          <div className="m">
            <img
              src="https://mizaajrestaurant.com/wp-content/uploads/2025/03/10.png"
              alt=""
            />
          </div>
          <div className="m">
            <img
              src="https://mizaajrestaurant.com/wp-content/uploads/2025/03/11.png"
              alt=""
            />
          </div>
        </div>
      </section>

      {/* Ambiance */}
      <section className="ambiance">
        <h3>Experience</h3>
        <h1>The Best Ambiance in Karachi</h1>
        <p className="para">
          A touch of elegance and a taste of excellence. Secure your reservation
          and enjoy a serene evening with us.
        </p>
      </section>
    </>
  );
}

/* ---------- Data ---------- */
const signaturedishes = [
  { img: "/assests/c1.png", h3: "Promotion" },
  { img: "/assests/c2.png", h3: "Everyday Value" },
  { img: "/assests/c3.png", h3: "Ala-Cart-e & Combos" },
  { img: "/assests/c4.png", h3: "Signature Boxes" },
  { img: "/assests/c5.png", h3: "Sharing" },
  { img: "/assests/c6.png", h3: "Sharing" },
  { img: "/assests/c7.png", h3: "Sharing" },
  { img: "/assests/c8.png", h3: "Sharing" },
  { img: "/assests/c9.png", h3: "Sharing" },
];

const BestSellers = [
  { img: "/assests/s1.jpg", h3: "Biryani (Pakistan)" },
  { img: "/assests/s2.jpg", h3: "Butter Chicken (India)" },
  { img: "/assests/s3.jpg", h3: "Dumplings (China)" },
  { img: "/assests/s4.jpg", h3: "Sushi (Japan)" },
  { img: "/assests/s5.jpg", h3: "Cheeseburger (USA)" },
  { img: "/assests/s6.jpg", h3: "Tacos (Mexico)" },
  { img: "/assests/s7.jpg", h3: "Pasta Carbonara (Italy)" },
  { img: "/assests/s8.jpg", h3: "Pho (Vietnam)" },
  { img: "/assests/s9.jpg", h3: "Tagine (Morocco)" },
];

/* ---------- Cards list (no extra wrapper) ---------- */
function CardList({ items }) {
  return (
    <>
      {items.map((item, index) => (
        <div className="cards" key={index}>
          <img src={item.img} alt={item.h3} />
          <h3>{item.h3}</h3>
          <div className="line" />
        </div>
      ))}
    </>
  );
}

/* ---------- Horizontal Scroller ---------- */
function HorizontalScroller({ items }) {
  const containerRef = React.useRef(null);

  const scroll = (direction) => {
    const node = containerRef.current;
    if (!node) return;
    const scrollAmount = Math.max(300, Math.floor(node.clientWidth * 0.8));
    node.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="scroller-wrapper">
      <button
        onClick={() => scroll("left")}
        className="scroll-btn left"
        aria-label="Scroll left"
      >
        ◀
      </button>

      {/* This is the ONLY scroll container */}
      <div className="scroller" ref={containerRef}>
        <CardList items={items} />
      </div>

      <button
        onClick={() => scroll("right")}
        className="scroll-btn right"
        aria-label="Scroll right"
      >
        ▶
      </button>
    </div>
  );
}
