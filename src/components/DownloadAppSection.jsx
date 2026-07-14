import React from "react";
import "../DownloadAppSection.css";
import image7 from "../images/app.png";
import image8 from "../images/google.png";
import image111 from "../images/ske.png";



export default function DownloadAppSection() {
  return (
    <>
      <div id="container3">
        <h1 id="para21">Book a Mahir</h1>
        <br />
        <h1 id="para22">100,000 + Active Users</h1>
        <img src={image7} alt="app" id="para23" />
        <img src={image8} alt="app" id="para24" />
        {/* <img src={image111} alt="service" id="para111" /> */}
      </div>
      <img src={image111} alt="service" id="para111" />
    </>
  );
}
