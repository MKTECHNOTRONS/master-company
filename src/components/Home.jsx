import React from "react";
import "../home.css";
import image from "../images/home services.png";
import image1 from "../images/cleaning services.png";
import image2 from "../images/personal.png";
import image3 from "../images/solar.png";
import image4 from "../images/inspection.png";
import image5 from "../images/house.png";
import image6 from "../images/contact.png";
import image7 from "../images/tra.png";

export default function Home() {
  return (
    <>
      <div className="container">
        <h1 id="para1">
          Mahir<span id="para2">company</span>
        </h1>
        <p id="para3">Login</p>
        <h1 id="para4">On Time, Done Right.</h1>
        <p id="para5">Connecting customers and technicians for quick,</p>
        <p id="para6">safe, and affordable bookings.</p>
        <h1 id="para7">Select City</h1>
        <select id="para8">
          <option>Lahore</option>
          <option>Multan</option>
          <option>Karachi</option>
          <option>Islamabad</option>
          <option>Rawalpindi</option>
        </select>
        <br />
        <img src={image} alt="Home Service" id="para9" />
        <img src={image1} alt="cleaning services" id="para9" />
        <br />
        <img src={image2} alt="personal" id="para10" />
        <img src={image3} alt="solar" id="para11" />
        <br />
        <img src={image4} alt="inspection" id="para12" />
        <img src={image5} alt="inspection" id="para13" /><br/>
        <img src={image6} alt="contact" id="para14" />
        <img src={image7} alt="contact" id="para15" />

      </div>
    </>
  );
}
