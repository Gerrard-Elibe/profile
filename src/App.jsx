
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="body">

      {/* First Profile Card */}
      <div className="container">
        <div className="img">
          <div className="logo"></div>
        </div>

        <div className="text">
          <h3>Odusanya Ademide✅</h3>

          <p>
            I'm a brand designer who focuses on clarity & <br />
            emotional connection.
          </p>

          <div className="line">
            <div className="e">
              <h3>⭐4.8</h3>
              <span>Rating</span>
            </div>

            <hr className="h" />

            <div className="e">
              <h3>$45k+</h3>
              <span>Earned</span>
            </div>

            <hr className="h" />

            <div className="e">
              <h3>$50/hr</h3>
              <span>Rate</span>
            </div>
          </div>

          <button className="but">✉️ Get In Touch</button>
        </div>
      </div>

      {/* Second Profile Card */}
      <div className="container">
        <div className="image">
          <div className="text t2">
            <h3>Odusanya Ademide✅</h3>

            <p>
              I'm a brand designer who focuses on clarity &
              emotional connection.
            </p>

            <div className="line">
              <div className="e">
                <h3>⭐4.8</h3>
                <span>Rating</span>
              </div>

              <hr className="r" />

              <div className="e">
                <h3>$45k+</h3>
                <span>Earned</span>
              </div>

              <hr className="r" />

              <div className="e">
                <h3>$50/hr</h3>
                <span>Rate</span>
              </div>
            </div>

            <div className="line2">
              <button className="button">
                ✉️ Get In Touch
              </button>

              <button className="logo2"></button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default App;
