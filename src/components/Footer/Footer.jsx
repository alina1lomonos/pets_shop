import React from "react";
import styles from "./Footer.module.css";
import instagram from "../../assets/ic-instagram.svg";
import whatsapp from "../../assets/ic-whatsapp.svg";

export const Footer = () => {
  return (
    <div className={styles.footer}>
      <h2>Contact</h2>
      <div className={styles.contactsGrid}>
        <div className={styles.contactItem}>
          <p>Phone</p>
          <a href="">+49 30 915-88492</a>
        </div>
        <div className={styles.contactItem}>
          <p>Socials</p>
          <div className={styles.socials}>
            <a href="">
              <img src={instagram} alt="" />
            </a>
            <a href="">
              <img src={whatsapp} alt="" />
            </a>
          </div>
        </div>
        <div className={`${styles.contactItem} ${styles.grid}`}>
          <p>Address</p>
          <a href="">Wallstraẞe 9-13, 10179 Berlin, Deutschland</a>
        </div>
        <div className={styles.contactItem}>
          <p>Working Hours</p>
          <a href="">24 hours a day</a>
        </div>
      </div>
      <div className={styles.mapContainer}>
        <iframe
          title="store-location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2594.0063496212283!2d11.071924399999999!3d49.446597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479f577c424009c1%3A0x44208a6a074ac1b1!2sIT%20Career%20Hub!5e0!3m2!1sen!2sua!4v1762385777378!5m2!1sen!2sua"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={styles.map}
        ></iframe>
      </div>
    </div>
  );
};
