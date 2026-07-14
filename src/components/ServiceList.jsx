import React from "react";
import "../ServiceList.css";
import image8 from "/megaphone.png";

export default function ServiceList() {
  return (
    <>
      <div id="container">
        <h1 id="para16">Mr. Mahir is Now Mahir Company!</h1>
        <p id="para17">
          Previously known as Mr. Mahir. Mahir Company is your go-to and
          on-demand expert for all your
        </p>
        <p id="para18">
          Home & Personal Care Services. We are serving you 24/7 since 2019. The
          trust and love you
        </p>
        <p id="para18">
          have shown us over this period, has inspired us to go bigger & better.
          Now accelerating &
        </p>
        <p id="para18">
          expanding our operations to become even more accessible, reliable,
          fast, safe, and pocket-
        </p>
        <p id="para18">
          friendly for you, our users. And a pioneer of enablement and
          empowerment to our vendors.
        </p>
        <h1 id="para19"> Read more <span>→</span> </h1>
        <img src={image8} alt="megaphone" id="para20" />
      </div>
    </>
  );
}
