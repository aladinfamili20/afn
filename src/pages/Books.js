import React from "react";
import "../style/Books.css";
const Books = () => {
  return (
    <div className="booksContainer">
      <div>
        <div>
          <div className="bookHomeContents">
            <div className="bookHome">
              <img
                src={require("../assets/TFY.png")}
                alt="Art-Hub Logo"
                className="homeImg"
              />
              <div className="newBookRelease">
                {/* <h2>New Release</h2> */}
                <h2>Coming soon</h2>

                <h3>The Fifteenth Year</h3>
                <p>
                  IN CINNABAR, girls must marry before they turn fifteen… or
                  disappear. Nyota Mtakatifu has six months left. She faces an
                  impossible choice: become a wife and live beyond fifteen, or
                  risk death by chasinga dream no girl in Cinnabar has ever
                  dared to imagine. She wants to go to school. To read. To
                  write. To exist beyond obedience. But in a country of riches
                  and mercy, education is forbidden to women, rebellion is
                  watched through mounted cameras, and even her thoughts can be
                  dangerous. As Nyota navigates brutality at home, cruelty at
                  the Marriage Preparatory Academy, and the ever-present threat
                  of public execution, she begins to uncover the truth behind
                  the rules meant to control her. When her quiet defiance draws
                  dangerous attention, Nyota must decide how far she is willing
                  to go , not only to save herself, but to protect other girls
                  like her.
                </p>
                {/* <a
                  href="https://a.co/d/e637AdR"
                  target="blank"
                  rel="noopener noreferrer"
                >
                  <h4>View on Amazon</h4>
                </a> */}
              </div>
            </div>
          </div>
{/* 
          <div>
            <h1>The Modern Society series</h1>
          </div> */}

          {/* <div className="booksCoversContainer">
            <div className="booksCoversConent">
              <a href="https://a.co/d/2LWI32q" target="blank">
                <img
                  src={require("../images/Book Cover 5.png")}
                  alt="Art-Hub Logo"
                  className="bookCoverImg"
                />
              </a>
              <a href="https://a.co/d/fP1z3kS" target="blank">
                <img
                  src={require("../images/RiseofRobots.png")}
                  alt="Rise of Robots"
                  className="bookCoverImg"
                />
              </a>{" "}
            </div>
          </div> */}



        </div>
      </div>
    </div>
  );
};

export default Books;
