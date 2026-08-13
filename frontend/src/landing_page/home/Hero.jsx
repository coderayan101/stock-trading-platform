const Hero = () => {
  return (
    <section className="containerWrapper">
      <div className="container">
      <div className="row text-center">
        <img src="media/images/homeHero.png" alt="Hero Image" className='m-auto' style={{width: "70%", paddingTop: "50px"}} />
        <h1 className='fs-3 pt-5'>Invest in everything</h1>
        <p className='fs-5 mb-5 text-muted'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <button className='myBtn m-auto' style={{width: "20%"}}>Signup for free</button>
      </div>
    </div>
    </section>
  );
}

export default Hero