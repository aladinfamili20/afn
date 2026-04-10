import React from "react";
import "../style/homeCollection.css";
import { IoBookOutline,IoDocumentTextOutline  } from "react-icons/io5";
import { PiBooksLight } from "react-icons/pi";
import { GiBookshelf } from "react-icons/gi";
import { PiLeaf } from "react-icons/pi";

const HomeCollection = () => {
  return (
<div className="homeCollectionContainer">
  <div className="homeCollectionContainerContent">

    <div className="homeCollectionCard">
      <div className="cardHeader">
        <div className="icon">
          <IoBookOutline />
        </div>
        <span className="cardNumber">01</span>
      </div>

      <h1>Books</h1>
      <p>
        A dedicated archive page with elegant cards, tags, previews, and featured highlights.
      </p>
    </div>

    <div className="homeCollectionCard">
      <div className="cardHeader">
        <div className="icon alt">
          <IoDocumentTextOutline  />
        </div>
        <span className="cardNumber">02</span>
      </div>

      <h1>Essays</h1>
      <p>
        Organize, browse, and discover curated collections with a seamless reading experience.
      </p>
    </div>

     <div className="homeCollectionCard">
      <div className="cardHeader">
        <div className="icon alt">
          <PiBooksLight  />
        </div>
        <span className="cardNumber">03</span>
      </div>

      <h1>Papers</h1>
      <p>
        Organize, browse, and discover curated collections with a seamless reading experience.
      </p>
    </div>


     <div className="homeCollectionCard">
      <div className="cardHeader">
        <div className="icon alt">
          <PiLeaf  />
        </div>
        <span className="cardNumber">04</span>
      </div>

      <h1>Poetry</h1>
      <p>
        Organize, browse, and discover curated collections with a seamless reading experience.
      </p>
    </div>

  </div>
</div>
  );
};

export default HomeCollection;
