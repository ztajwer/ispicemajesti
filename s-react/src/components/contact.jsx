import "./contact.css"

function contact() {
  return (
    <div>
      {/* Contact Hero */}
      <section className="contact-hero" data-aos="fade-up">
        <h1>Contact Us</h1>
        <p>
          We’d love to hear from you! Reach out with any questions, feedback, or
          reservations.
        </p>
      </section>
      {/* Contact Info Section */}
      <section className="contact-info">
        <div className="info-card" data-aos="fade-right">
          <h2>📍 Our Location</h2>
          <p>123 Food Street, Gourmet City, Pakistan</p>
        </div>
        <div className="info-card" data-aos="fade-up">
          <h2>📞 Call Us</h2>
          <p>+92 300 1234567</p>
        </div>
        <div className="info-card" data-aos="fade-left">
          <h2>📧 Email</h2>
          <p>info@restaurant.com</p>
        </div>
      </section>
      {/* Contact Form Section */}
      <section className="contact-form" data-aos="zoom-in">
        <h2>Send Us a Message</h2>
        <form>
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <textarea
              placeholder="Your Message"
              rows={6}
              required
              defaultValue={""}
            />
          </div>
          <button type="submit">Send Message</button>
        </form>
      </section>
      <section className="map-section" data-aos="zoom-in-up">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.9086589721187!2d-73.98715568459376!3d40.75889597932683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855d6a2f3a3%3A0xbbbfd34b8cb0baf7!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1678777777777!5m2!1sen!2sus"
          width="100%"
          height={450}
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}

export default contact;
