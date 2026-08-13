import React from 'react'

const RightSection = ({image, title, description, link1}) => {
  return (
    <section className="mt-3">
        <div className="container">
            <div className="row">
                <div className="col-md-6 p-5 mt-5">
                    <h1 className='fs-2 mt-5'>{title}</h1>
                    <p className='mt-4'>{description}</p>
                    <a href="">{link1}</a>
                </div>
                <div className="col-md-6">
                    <img src={image} alt="" style={{width: "90%"}} />
                </div>
            </div>
        </div>
    </section>
  )
}

export default RightSection