import React, { useEffect, useState } from "react";
import "../style/ShortStories.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../data/firebase";
import { Link } from "react-router-dom";
const ShortStories = () => {
  const [getStory, setStory] = useState([]);
  const [loadStory, setLoadStory] = useState(true);
  useEffect(() => {
    const getStoryData = async () => {
      try {
        const getStoryRef = collection(db, "stories");
        const querySnapshot = await getDocs(getStoryRef);
        const storyDocs = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setStory(storyDocs);
      } catch (error) {
        console.log(error);
      } finally {
        setLoadStory(false);
      }
    };

    getStoryData();
  }, []);
  return (
    <section className="storiesGridSection1">
      {/* <div className="sectionHeading">
             <span>Collection</span>
             <h2>Recent Stories</h2>
           </div> */}

      <div className="storiesGrid">
        {loadStory ? (
          <h2 className="loading">Loading stories...</h2>
        ) : (
          <>
            {getStory.map((story) => {
              const { title, imageFile, id, genre, displayName } = story;

              return (
                <article className="storyCard" key={id}>
                  <Link to={`/readstory/${id}`}>
                    <img className="storyImage" src={imageFile} alt={title} />
                  </Link>

                  <div className="storyCardBody">
                    <span className="storyTag">{genre}</span>
                    <h3>{title}</h3>
                    <p>
                      A young boy becomes fascinated by an abandoned house and
                      the secrets it seems to keep at dusk.
                    </p>
                    <div className="cardMeta">
                      <span>{displayName}</span>
                      <span>12 min read</span>
                    </div>

                    <div>
                      <span>102 Likes</span>
                    </div>
                    <Link to={`/readstory/${id}`}>
                      <button className="linkBtn">Read Story</button>
                    </Link>
                  </div>
                </article>
              );
            })}
          </>
        )}
      </div>
    </section>
  );
};

export default ShortStories;
