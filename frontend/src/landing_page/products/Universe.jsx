import React from "react";

const Universe = () => {
  const data = [
    {
      id: 1,
      image: "media/images/smallcaseLogo.png",
      desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
    {
      id: 2,
      image: "media/images/sensibullLogo.svg",
      desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
    {
      id: 3,
      image: "media/images/streakLogo.png",
      desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
    {
      id: 4,
      image: "media/images/zerodhaFundhouse.png",
      desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
    {
      id: 5,
      image: "media/images/dittoLogo.png",
      desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
    {
      id: 6,
      image: "media/images/smallcaseLogo.png",
      desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
    },
  ];
  return (
    <section className="containerWrapper">
      <div className="container">
        <div className="row text-center">
          <h1 className="mt-5 fs-3">Zerodha Products</h1>
          <p className="mb-3">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
        <div className="row text-center mt-5">
          {data.map((item) => (
            <div className="col-md-4 mb-5 p-3" key={item.id}>
              <UniverseCard image={item.image} desc={item.desc} />
            </div>
          ))}
          <button className='myBtn m-auto' style={{width: "20%"}}>Signup for free</button>
        </div>
      </div>
    </section>
  );
};

export default Universe;

const UniverseCard = ({ image, desc }) => {
  return (
    <>
      <img src={image} alt="" style={{ width: "50%" }} className="mb-4" />
      <p className="text-muted">{desc}</p>
    </>
  );
};
