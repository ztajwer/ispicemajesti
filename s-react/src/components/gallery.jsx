import "./gallery.css"
function gallery() {
  return (
   <div>
  {/* Hero Section */}
  <center><section className="gallery-hero" data-aos="fade-down">
      <h1>Our Gallery</h1>
      <p>Experience our ambiance and delicious cuisine in every corner.</p>
    </section></center>
  {/* Ambiance Section */}
  <section className="gallery-section">
    <h2 data-aos="fade-up">Ambiance</h2>
    <div className="gallery-grid">
      <div className="gallery-card" data-aos="fade-right" data-aos-duration={1000}>
        <img src="../assests/a1.jpg" alt="Ambiance 1" />
      </div>
      <div className="gallery-card" data-aos="fade-left" data-aos-duration={1000}>
        <img src="../assests/a2.jpg" alt="Ambiance 2" />
      </div>
      <div className="gallery-card" data-aos="fade-right" data-aos-duration={1000}>
        <img src="../assests/a3.jpg" alt="Ambiance 3" />
      </div>
    </div>
  </section>
  {/* Food Section */}
  <section className="gallery-section">
    <h2 className="section-title" data-aos="fade-up">Food &amp; Cuisine</h2>
    <div className="gallery-grid">
      <div className="gallery-card" data-aos="zoom-in" data-aos-duration={800}>
        <img src="../assests/c3.png" alt="Dish 1" />
      </div>
      <div className="gallery-card" data-aos="zoom-in" data-aos-duration={900}>
        <img src="../assests/c7.png" alt="Dish 2" />
      </div>
      <div className="gallery-card" data-aos="zoom-in" data-aos-duration={1000}>
        <img src="../assests/c9.png" alt="Dish 3" />
      </div>
      <div className="gallery-card" data-aos="zoom-in" data-aos-duration={1100}>
        <img src="../assests/c6.png" alt="Dish 4" />
      </div>
      <div className="gallery-card" data-aos="zoom-in" data-aos-duration={1200}>
        <img src="../assests/c4.png" alt="Dish 5" />
      </div>
    </div>
  </section>
</div>


  )
}

export default gallery
