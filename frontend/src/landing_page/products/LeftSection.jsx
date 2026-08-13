import React from 'react'

const LeftSection = ({image, title, description, link1, link2}) => {
  return (
    <section className="mt-4">
        <div className="container">
            <div className="row">
                <div className="col-6">
                    <img src={image} alt="" style={{width: "80%"}} />
                </div>
                <div className="col-md-6 p-5 mt-4">
                    <h1 className='fs-2'>{title}</h1>
                    <p className='mt-4'>{description}</p>
                    <a href="">{link1}</a>
                    <a href="" style={{marginLeft: "50px"}}>{link2}</a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default LeftSection;