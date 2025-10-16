import React from "react";

const AboutUs = () => {
  return (
    <div className="container mt-5 mb-5">
      {/* Page Header */}
      <h2 className="text-center text-danger fw-bold mb-4">About Rescue Guide</h2>

      {/* Project Overview */}
      <section className="mb-5">
        <p className="lead text-center">
          <strong>Rescue Guide</strong> is a dynamic and responsive web platform designed to
          provide quick access to emergency contacts, nearby hospitals, and safety information.
          It aims to empower users to respond effectively during critical situations — anytime,
          anywhere.
        </p>
      </section>

      {/* Mission Section */}
      <section className="bg-light p-4 rounded shadow-sm mb-5">
        <h4 className="text-danger">🎯 Our Mission</h4>
        <p>
          Our goal is to create a reliable and user-friendly digital platform that helps people
          stay safe and informed. Rescue Guide connects citizens with verified emergency resources
          and provides safety education to enhance community preparedness.
        </p>
      </section>

      {/* Team Section */}
      <section className="text-center mb-5">
        <h4 className="text-danger mb-4">👩‍💻 Meet Our Team</h4>
        <div className="row justify-content-center">
          <div className="col-md-3 card m-2 p-3 shadow-sm">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="rounded-circle mx-auto mb-3"
              width="100"
              height="100"
            />
            <h5>Aroma Panigrahi</h5>
            <p className="text-muted">Project Lead</p>
          </div>

          <div className="col-md-3 card m-2 p-3 shadow-sm">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="rounded-circle mx-auto mb-3"
              width="100"
              height="100"
            />
            <h5>Student 2</h5>
            <p className="text-muted">Frontend Developer</p>
          </div>

          <div className="col-md-3 card m-2 p-3 shadow-sm">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="rounded-circle mx-auto mb-3"
              width="100"
              height="100"
            />
            <h5>Student 3</h5>
            <p className="text-muted">Backend Developer</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-danger text-white text-center p-4 rounded">
        <h4>📞 Contact Us</h4>
        <p>Email: rescueguide.help@gmail.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Location: Bhubaneswar, India</p>
      </section>
    </div>
  );
};

export default AboutUs;
