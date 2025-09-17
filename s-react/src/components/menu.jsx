import "./menu.css";
function menu() {
  return (
    <div>
      {/* Hero Section */}
      <section className="menu-hero" data-aos="fade-down">
        <h1>Our Delicious Menu</h1>
        <p>Explore our carefully crafted dishes, perfect for every taste.</p>
      </section>
      {/* Golden Particle Overlay */}
      <div className="particles" />
      {/* Menu Sections */}
      <section className="menu-section" data-aos="fade-up">
        <h2 className="section-title">Starters</h2>
        <div className="menu-cards">
          <div className="menu-card" data-aos="fade-up" data-aos-delay={100}>
            <img src="../assests/m1.jpg" alt="Dish 1" />
            <h3>Spicy Chicken Wings</h3>
            <p>Served with our special house sauce.</p>
            <span className="price">$8</span>
          </div>
          <div className="menu-card" data-aos="fade-left" data-aos-delay={200}>
            <img src="../assests/m2.jpg" alt="Dish 2" />
            <h3>Garlic Bread</h3>
            <p>Freshly baked with garlic butter.</p>
            <span className="price">$5</span>
          </div>
          <div className="menu-card" data-aos="fade-right" data-aos-delay={300}>
            <img src="../assests/m3.jpg" alt="Dish 3" />
            <h3>Veg Spring Rolls</h3>
            <p>Crispy rolls with fresh vegetables.</p>
            <span className="price">$6</span>
          </div>
        </div>
      </section>
      <section className="menu-section" data-aos="fade-up">
        <h2 className="section-title">Main Course</h2>
        <div className="menu-cards">
          <div className="menu-card" data-aos="zoom-in" data-aos-delay={100}>
            <img src="../assests/g1.jpg" alt="Dish 4" />
            <h3>Grilled Salmon</h3>
            <p>Served with lemon butter sauce and veggies.</p>
            <span className="price">$18</span>
          </div>
          <div className="menu-card" data-aos="flip-left" data-aos-delay={200}>
            <img src="../assests/g2.jpg" alt="Dish 5" />
            <h3>Beef Steak</h3>
            <p>Cooked to perfection with herbs.</p>
            <span className="price">$20</span>
          </div>
          <div className="menu-card" data-aos="flip-right" data-aos-delay={300}>
            <img src="../assests/g3.jpg" alt="Dish 6" />
            <h3>Vegetable Pasta</h3>
            <p>Fresh vegetables in creamy sauce.</p>
            <span className="price">$12</span>
          </div>
        </div>
      </section>
      <section className="menu-section" data-aos="fade-up">
        <h2 className="section-title">Desserts</h2>
        <div className="menu-cards">
          <div className="menu-card" data-aos="fade-up" data-aos-delay={100}>
            <img src="../assests/k1.jpg" alt="Dish 11" />
            <h3>Chocolate Lava Cake</h3>
            <p>Warm, gooey, and decadent.</p>
            <span className="price">$7</span>
          </div>
          <div className="menu-card" data-aos="fade-left" data-aos-delay={200}>
            <img src="../assests/k2.jpg" alt="Dish 12" />
            <h3>Ice Cream Sundae</h3>
            <p>With whipped cream and cherries.</p>
            <span className="price">$6</span>
          </div>
          <div className="menu-card" data-aos="fade-right" data-aos-delay={300}>
            <img src="../assests/k3.jpg" alt="Dish 13" />
            <h3>Cheesecake</h3>
            <p>Rich and creamy classic dessert.</p>
            <span className="price">$8</span>
          </div>
        </div>
      </section>
      <section className="menu-section" data-aos="fade-up">
        <h2 className="section-title">Beverages</h2>
        <div className="menu-cards">
          <div className="menu-card" data-aos="zoom-in" data-aos-delay={100}>
            <img src="../assests/l1.jpg" alt="Dish 14" />
            <h3>Fresh Lemonade</h3>
            <p>Refreshing and tangy.</p>
            <span className="price">$3</span>
          </div>
          <div className="menu-card" data-aos="zoom-in" data-aos-delay={200}>
            <img src="../assests/l2.jpg" alt="Dish 15" />
            <h3>Espresso</h3>
            <p>Strong and aromatic coffee.</p>
            <span className="price">$4</span>
          </div>
          <div className="menu-card" data-aos="zoom-in" data-aos-delay={300}>
            <img src="../assests/l3.jpg" alt="Dish 16" />
            <h3>Herbal Tea</h3>
            <p>Soothing blends for relaxation.</p>
            <span className="price">$3</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default menu;
