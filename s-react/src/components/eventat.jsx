import "./event.css"

function eventat() {
  return (
    <div>
      {/* Events Section */}
      <section className="events-hero" data-aos="fade-up">
        <h1>Our Special Events</h1>
        <p>
          Celebrate life’s moments with us. From birthdays to weddings, our
          ambiance and flavors make every event unforgettable.
        </p>
      </section>
      {/* Upcoming Events */}
      <section className="events-upcoming" data-aos="fade-right">
        <h2>Upcoming Events</h2>
        <div className="event-card">
          <img src="../assests/w1.jpg" alt="Wine Tasting" />
          <div className="event-info">
            <h3>Wine Tasting Evening</h3>
            <p>
              Join us for an exclusive evening of wine, cheese, and music.
              Experience flavors that tell a story.
            </p>
            <a href="reservation.html">
              <button className="btn">Reserve Spot</button>
            </a>
          </div>
        </div>
        <div className="event-card" data-aos="fade-left">
          <img src="../assests/w2.jpg" alt="Live Music Night" />
          <div className="event-info">
            <h3>Live Music Night</h3>
            <p>
              Enjoy soulful melodies paired with our chef’s finest creations. A
              night you’ll never forget.
            </p>
            <a href="reservation.html">
              <button className="btn">Book Now</button>
            </a>
          </div>
        </div>
      </section>
      {/* Past Events */}
      <section className="events-gallery" data-aos="zoom-in">
        <h2>Memories From Past Events</h2>
        <div className="gallery-grid">
          <img src="../assests/w3.jpg" alt="Birthday Celebration" />
          <img src="../assests/w4.jpg" alt="Wedding Dinner" />
          <img src="../assests/w5.jpg" alt="Corporate Party" />
          <img src="../assests/w6.jpg" alt="Family Gathering" />
        </div>
      </section>
      {/* Packages */}
      <section className="event-packages" data-aos="fade-up">
        <h2>Event Packages</h2>
        <div className="packages-grid">
          <div className="package">
            <h3>Birthday Package</h3>
            <p>Decorations, cake, and special menu for your big day.</p>
          </div>
          <div className="package">
            <h3>Wedding Package</h3>
            <p>Elegant dining, customized décor, and unforgettable memories.</p>
          </div>
          <div className="package">
            <h3>Corporate Package</h3>
            <p>Professional setup, gourmet menu, and private seating.</p>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="event-cta" data-aos="fade-up">
        <h2>Host Your Event With Us</h2>
        <p>Let us turn your special day into a cherished memory.</p>
        <a href="contact.html">
          <button className="btn">Plan Your Event</button>
        </a>
      </section>
    </div>
  );
}

export default eventat;
