import React from 'react'

const Kite = () => {
  return (
    <section className='containerWrapper' style={{backgroundColor: "#F6FBFF"}}>
        <div className="container">
            <div className="row p-2 d-flex align-items-center">
                <div className="col-3">
                    <img src="media/images/KiteBar.PNG" alt="" style={{width: "80%"}} />
                </div>
                <div className="col-7">
                    <p className='text-muted pt-2'>Need more? Build your own trading and investing experience with Kite Connect, simple HTTP APIs to place orders, stream market data, manage your account, and more. Explore </p>
                </div>
                <div className="col-2">
                    <img src="media/images/pattern.PNG" alt="" style={{width: "100%"}} />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Kite;