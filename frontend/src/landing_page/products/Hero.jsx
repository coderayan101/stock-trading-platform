import React from "react";

const Hero = () => {
  return (
    <section className="containerWrapper">
      <div className="container">
        <div className="row text-center mt-5">
          <h1 className="mt-5 fs-3">Zerodha Products</h1>
          <p className="fs-5">Sleek, modern, and intuitive trading platforms</p>
          <p className="mb-4">
            Check out our{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              investment offerings <i class="fa fa-long-arrow-right"></i>
            </a>
          </p>
          <hr className="mt-5" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
