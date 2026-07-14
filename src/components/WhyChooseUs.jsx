import React from "react";
import "../WhyChooseUs.css";
import image10 from "/verified.png";
import image11 from "/doorstep-delivery.png";
import image12 from "/badge.png";
import image13 from "/thumbs-up.png";
import image14 from "/user.png";
import image15 from "/clock.png";

export default function WhyChooseUs() {
  return (
    <div>
      <div id="para30">
        <img src={image10} alt="verified" id="para31" />
        <h1 id="para32">Verified Experts</h1>
      </div>
      <div id="para33">
        <img src={image11} alt="verified" id="para31" />
        <h1 id="para34">Doorstep Services</h1>
      </div>
      <div id="para35">
        <img src={image12} alt="badge" id="para31" />
        <h1 id="para36">Guaranteed Results</h1>
      </div>
      <div id="para37">
        <img src={image13} alt="thumbs-up" id="para31" />
        <h1 id="para38">Fair Services Charges</h1>
      </div>
      <div id="para39">
        <img src={image14} alt="user" id="para31" />
        <h1 id="para38">Adherence to SOPs</h1>
      </div>
      <div id="para40">
        <img src={image15} alt="clock" id="para31" />
        <h1 id="para38">60 mins Arrival Time</h1>
      </div>
      <div id="para41">
        <h1>Our Unique Selling Points</h1>
        <h1>Make Us the Most Reliable</h1>
        <h1>Choice</h1><br/>
        <p id="para42">We understand your fears about letting a stranger</p>
        <p id="para42">We understand your fears about letting a stranger</p>
        <p id="para42">just any Tom, Dick, Or Harry with your home</p>
        <p id="para42">possessions and your family’s safety. That is why we</p>
        <p id="para42">have come up with services that cater to all your fears</p>
        <p id="para42">and concerns</p>
      </div>
    </div>
  );
}
