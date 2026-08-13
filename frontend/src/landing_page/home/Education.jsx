import React from "react";

const Education = () => {
  return (
    <section className="containerWrapper">
      <div className="container">
        <div className="row">
          <div className="col-6">
            <img src="media/images/education.svg" alt="" style={{width: "75%"}} />
          </div>
          <div className="col-6">
            <h1 className="fs-3 mb-4">Free and open market education</h1>

            <p>
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              Varsity <i class="fa fa-long-arrow-right"></i>
            </a>

            <p className="mt-4">
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <a href="#" style={{ textDecoration: "none" }}>
              TradingQ&A <i class="fa fa-long-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
