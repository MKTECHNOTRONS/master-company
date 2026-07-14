import React from "react";
import "../Footer.css";
import {
  FaPhoneAlt,
  FaTwitter,
  FaLinkedinIn,
  FaPinterestP,
  FaYoutube,
  FaInstagram,
  FaFacebookF,
  FaTiktok,
} from "react-icons/fa";


export default function Footer() {
  return (
    <div className="container101">
      <h1 id="para60">About us</h1>
      <p id="para61">Previously known as Mr. Mahir, Mahir</p>
      <p id="para62">Company is your go-to and on-</p>
      <p id="para62">demand expert for all your Home &</p>
      <p id="para62">Personal Care needs. We are serving</p>
      <p id="para62">you 24/7 since 2019. Now as Mahir</p>
      <p id="para62">Company, we are offering more</p>
      <p id="para62">accessible, reliable, fast, safe, and</p>
      <p id="para62">pocket-friendly services to you.</p>
      <div id="parapara">
        <h1>Main Services</h1>
        <p id="para63">Home Services</p>
        <p id="para64">Cleaning Services</p>
        <p id="para64">Personal Care</p>
        <p id="para64">Maintained by</p>
        <p id="para64">Mahir</p>
        <p id="para64">Contact Us</p>
        <p id="para64">FAQs</p>
        <p id="para64">Term & Conditions</p>
        <p id="para64">Privacy Policy</p>
        <p id="para64">Blogs</p>
      </div>

      {/* {contact} */}
          <div id="contact">
      <h1>Connect with us</h1>

      <div className="contact-item">
        <FaPhoneAlt className="icon" id="para011" />
        <span>0309 6661919</span>
      </div>

      <div className="contact-item">
        <FaTwitter className="icon" id="para011" />
        <span>Twitter</span>
      </div>

      <div className="contact-item">
        <FaLinkedinIn className="icon" id="para011" />
        <span>Linkedin</span>
      </div>

      <div className="contact-item">
        <FaPinterestP className="icon" id="para011"/>
        <span>Pinterest</span>
      </div>

      <div className="contact-item">
        <FaYoutube className="icon" id="para011" />
        <span>Youtube</span>
      </div>

      <div className="contact-item">
        <FaInstagram className="icon" id="para011" />
        <span>Instagram</span>
      </div>

      <div className="contact-item">
        <FaFacebookF className="icon" id="para011"/>
        <span>Facebook</span>
      </div>

      <div className="contact-item">
        <FaTiktok className="icon"  id="para011"/>
        <span>Tiktok</span>
      </div>
    </div>

    <div id="para0">
      <h1>News Letter</h1>
      <h1 id="p">We dont spam you.</h1>
      <input type="text" placeholder="Email" id="pp" />
    </div>
     <p id="ppp">© Copyright 2022 Mrmahir.com (pvt) Ltd.</p>
     <h1 id="h1">Mahir Company (Mr Mahir)</h1>
    </div>
  );
}
