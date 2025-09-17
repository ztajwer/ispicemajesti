import "./reservation.css";

function reservation() {
  return (
<div>
  {/* Reservation Hero */}
  <section className="reserve-hero" data-aos="zoom-in">
    <h1>Reserve Your Table</h1>
    <p>Book an unforgettable dining experience today</p>
  </section>
  {/* Why Reserve */}
  <section className="why-reserve" data-aos="fade-up">
    <h2>Why Reserve With Us?</h2>
    <div className="features">
      <div className="feature" data-aos="fade-right">
        <h3>✨ Priority Seating</h3>
        <p>Get the best seats with an advanced reservation.</p>
      </div>
      <div className="feature" data-aos="fade-left">
        <h3>🍷 Personalized Service</h3>
        <p>Our staff ensures your special night feels extra special.</p>
      </div>
      <div className="feature" data-aos="fade-up">
        <h3>🎉 Perfect for Events</h3>
        <p>Celebrate birthdays, anniversaries, or private gatherings.</p>
      </div>
    </div>
  </section>
  {/* Reservation Form */}
  <section className="reservation-form" data-aos="zoom-in">
    <h2>Book Your Table</h2>
    <form id="reserveForm">
      <input type="text" placeholder="Full Name" required />
      <input type="email" placeholder="Email Address" required />
      <input type="tel" placeholder="Phone Number" required />
      <input type="date" required />
      <input type="time" required />
      <select required>
        <option value>Guests</option>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4+</option>
      </select>
      <textarea placeholder="Special Requests" defaultValue={""} />
      <button type="submit">Reserve Now</button>
    </form>
  </section>
  {/* Testimonials */}
  <section className="reserve-testimonials" data-aos="fade-up">
    <h2>What Our Guests Say</h2>
    <div className="testimonials">
      <div className="testimonial" data-aos="fade-right">
        <p>"Best reservation system ever – smooth, stylish, and fast!"</p>
        <h4>- Ayesha</h4>
      </div>
      <div className="testimonial" data-aos="fade-left">
        <p>"Booking was so simple, and the experience exceeded expectations."</p>
        <h4>- Omar</h4>
      </div>
    </div>
  </section>
  {/* Confirmation Popup */}
  <div className="popup" id="popup">
    <div className="popup-content" data-aos="zoom-in">
      <h2>🎉 Reservation Confirmed!</h2>
      <p>Thank you for booking with us. We look forward to serving you.</p>
      <button onclick="closePopup()">Close</button>
    </div>
  </div>
</div>

  );
}

export default reservation;
