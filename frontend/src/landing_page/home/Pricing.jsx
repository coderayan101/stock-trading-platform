import React from "react";

const Pricing = () => {
  return (
    <section className="containerWrapper">
      <div className="container">
        <div className="row">
          <div className="col-5">
            <h1 className="fs-3 mb-5">Unbeatable pricing</h1>
            <p>
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
            </p>
            <a href="#" className="" style={{ textDecoration: "none" }}>
              See pricing <i class="fa fa-long-arrow-right"></i>
            </a>
          </div>
          <div className="col-7 mt-5 text-center">
            <img src="media/images/pricingThree.PNG" alt="" style={{width: "90%"}} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
