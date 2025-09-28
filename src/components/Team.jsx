import React from "react";

function Team() {
  return (
    <section id="team" className="py-5">
      <div className="container">
        <h2 className="text-center mb-3">Our Team</h2>
        <div className="row">
          <div className="col-md-4 text-center">
            <img
              src="https://i.pinimg.com/736x/eb/d3/c9/ebd3c9b9eef905393adcdc491444c162.jpg"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
              className="rounded-circle mb-3"
              alt="Team member"
            />
            <h5>Park Bo Young</h5>
            <p>Frontend Developer</p>
          </div>
          <div className="col-md-4 text-center">
            <img
              src="https://i.pinimg.com/736x/8c/dd/70/8cdd7027958f1c2a50d9bb7e93f2bfd5.jpg"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
              className="rounded-circle mb-3 "
              alt="Team member"
            />
            <h5>Kim So Hyun</h5>
            <p>Backend Developer</p>
          </div>
          <div className="col-md-4 text-center">
            <img
              src="https://i.pinimg.com/736x/d4/fe/40/d4fe40c97fe998f137a8fd9f40bf2229.jpg"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
              className="rounded-circle mb-3"
              alt="Team member"
            />
            <h5>Jisoo</h5>
            <p>UI/UX Designer</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Team;
