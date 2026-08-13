import React from "react";

const Team = () => {
  const teamData = [
    {
      id: 1,
      image: "media/images/nithinKamath.jpg",
      name: "Nithin Kamath",
      role: "Founder",
    },
    {
      id: 2,
      image: "media/images/nithinKamath.jpg",
      name: "Dr. Kailash Nadh",
      role: "CTO",
    },
    {
      id: 3,
      image: "media/images/nithinKamath.jpg",
      name: "Venu Madhav",
      role: "COO",
    },
    {
      id: 4,
      image: "media/images/nithinKamath.jpg",
      name: "Seema Patil",
      role: "Director",
    },
    {
      id: 5,
      image: "media/images/nithinKamath.jpg",
      name: "Karthik Rangappa",
      role: "Chief of Education",
    },
    {
      id: 6,
      image: "media/images/nithinKamath.jpg",
      name: "Austin Prakesh",
      role: "Director Strategy",
    },
  ];

  return (
    <section className="containerWrapper">
      <div className="container">
        <div className="row text-center">
          {teamData.map((item) => (
            <div className="col-md-4 mb-5" key={item.id}>
              <Profile image={item.image} name={item.name} role={item.role} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

const Profile = ({image, name, role}) => {
  return (
    <div>
      <img
        src={image}
        alt="founder"
        style={{ borderRadius: "100%", width: "60%" }}
      />
      <h5 className="mt-4 mb-2">{name}</h5>
      <h6 className="text-muted">{role}</h6>
    </div>
  );
};
