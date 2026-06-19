import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 mb-5 border-top">
        <h1 className="text-center">People</h1>
      </div>
      <div
        className="row p-3  text-muted"
        style={{ lineHeight: "1.7", fontSize: "1.1em" }}
      >
        <div className="col-5 p-3 text-center mb-5">
          <img
            src="media/images/anandpro.png"
            style={{ borderRadius: "100%", width: "50%" }}
          /> 
          <h4 className="mt-3">Anand</h4>
          <h6 className="mt-3">Full Stack Devloper</h6>
        </div>
        <div className="col-6 p-2 mb-5" style={{fontSize: "0.9em", lineHeight: "1.8"}}>
          <p>
            Hi, I'm Anand — a passionate and detail-oriented Full Stack Software Developer with a strong foundation in building modern, scalable, and user-centric web applications from the ground up.
          </p>
          <p>
            My journey into software development began not with a textbook, but with curiosity — a desire to understand how the digital world works behind the scenes. That curiosity quickly turned into a craft, and today I bring that same energy to every line of code I write, every architecture decision I make, and every product I help ship.
          </p>
          <p>
            Connect on{" "}
            <a href="" style={{ textDecoration: "none" }}>
              Homepage{" "}
            </a>
            /{" "}
            <a href="" style={{ textDecoration: "none" }}>
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="" style={{ textDecoration: "none" }}>
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
