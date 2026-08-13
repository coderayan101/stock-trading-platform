import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-4" id="supportWrapper">
        <h4>Support Portals</h4>
        <a href="#">Track Tickets</a>
      </div>
      <div className="row p-3 mx-5">
        <div className="col-6 p-5 ">
          <h1 className="fs-3">Search for an answer or browse help topicd to create a ticket</h1>
          <input type="text" placeholder="Eg: how do i activate F&O..." /> <br />
          <a href="#">Track account opening</a>
          <a href="#">Track account opening</a>
          <a href="#">Track account opening</a>
          <a href="#">Track account opening</a>
        </div> 
        <div className="col-6 p-5">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li><a href="#">Track account opening</a></li>
            <li><a href="#">Track account opening</a></li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
