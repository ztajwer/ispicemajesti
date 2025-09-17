import React from "react";
import "./about.css";

export default function About() {
  return (
    <>
      {/* <!-- Hero Section --> */}
      <section class="about-hero" data-aos="fade-up">
        <h1>About Us</h1>
        <p>
          Welcome to iSpice Majesty, where passion meets flavor. We believe in
          crafting unforgettable experiences through ambiance, food, and
          hospitality.
        </p>
      </section>

      {/* <!-- Our Story --> */}
      <section class="about-section about-story" data-aos="fade-right">
        <div class="text">
          <h2>Our Story</h2>
          <p>
            Founded with love for authentic flavors, our journey began with a
            simple idea: create a place where food tells a story. Every dish is
            prepared with the finest ingredients, blending tradition and
            innovation.
          </p>
        </div>
        <div class="image">
          <img src="../assests/o1.jpg" alt="Our Story" />
        </div>
      </section>

      {/* <!-- Our Mission --> */}
      <section class="about-section about-mission" data-aos="fade-left">
        <div class="image">
          <img src="../assests/02.jpg" alt="Our Mission" />
        </div>
        <div class="text">
          <h2>Our Mission</h2>
          <p>
            To serve fresh, flavorful, and wholesome food while creating a
            welcoming environment where every guest feels at home.
          </p>
        </div>
      </section>

      {/* <!-- Our Vision --> */}
      <section class="about-section about-vision" data-aos="zoom-in">
        <div class="text">
          <h2>Our Vision</h2>
          <p>
            We envision a community space where friends and families come
            together, celebrating moments through great meals and warm
            hospitality.
          </p>
        </div>
        <div class="image">
          <img src="../assests/o3.jpg" alt="Our Vision" />
        </div>
      </section>
      {/* Ambiance */}
      <section class="about-ambiance" data-aos="fade-up">
        <h2>Beautiful Ambiance</h2>
        <p>
          Step into a warm and inviting atmosphere designed to make every meal
          special.
        </p>
        <div class="gallery">
          <img src="../assests/z1.jpg" alt="Ambiance 1" data-aos="fade-right" />
          <img src="../assests/z2.jpg" alt="Ambiance 2" data-aos="fade-left" />
          <img src="../assests/z3.jpg" alt="Ambiance 3" data-aos="fade-up" />
        </div>
      </section>
    </>
  );
}
