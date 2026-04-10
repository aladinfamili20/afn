import React, { useEffect, useState } from "react";
import "../style/Stories.css";
import {
  collection,
  getDocs,
  limit,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "../data/firebase";
import { Link } from "react-router-dom";
const Stories = () => {
  const [getStory, setStory] = useState([]);
  const [loadStory, setLoadStory] = useState(true);
  const [featureStory, setFeatureStory] = useState([]);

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

  useEffect(() => {
    const q = query(
      collection(db, "stories"),
      where("featureStory", "==", true),
      limit(1),
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const getStories = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setFeatureStory(getStories);
      setLoadStory(false);
    });

    return () => unsubscribe();
  });

  return (
    <div className="storiesPage">
      <section className="storiesHero">
        <div className="storiesHeroOverlay"></div>
        <div className="storiesHeroContent">
          <span className="storiesBadge">Editorial Collection</span>
          <h1>Stories</h1>
          <p>
            Enter a world of fiction, character, and imagination. Explore short
            stories, reflective narratives, and literary pieces curated for
            readers who love atmosphere, emotion, and craft.
          </p>

          <div className="storiesHeroActions">
            <button className="primaryBtn">Browse Stories</button>
            <button className="secondaryBtn">Featured Story</button>
          </div>
        </div>
      </section>

      <section className="storiesToolbarSection">
        <div className="storiesToolbar">
          <input
            type="text"
            placeholder="Search stories, authors, or themes..."
          />
          <select>
            <option>All Genres</option>
            <option>Fiction</option>
            <option>Drama</option>
            <option>Fantasy</option>
            <option>Romance</option>
          </select>
          <select>
            <option>Sort by Latest</option>
            <option>Most Read</option>
            <option>Featured</option>
          </select>
        </div>
      </section>

      <section className="featuredStoriesSection">
        <div className="sectionHeading">
          <span>Featured Story</span>
          <h2>Editor’s Selection</h2>
        </div>

        {loadStory ? (
          <h2>Loading... please wait.</h2>
        ) : (
          <>
            {featureStory.map((story) => {
          const { title, imageFile, id, genre, displayName } = story;

          return (
            <div className="featuredStoryCard" key={id}>
              <Link to={`/readstory/${id}`}>
                <img
                  className="featuredStoryImage"
                  src={imageFile}
                  alt={title}
                />
              </Link>
              <div className="featuredStoryContent">
                <div className="storyMetaTop">
                  <span className="storyTag">Fiction</span>
                  <span className="storyDate">April 9, 2026</span>
                </div>

                <h3>When the Rain Returned</h3>
                <p className="storySubtitle">
                  A quiet story about grief, memory, and the small miracles of
                  return.
                </p>

                <p className="storyDescription">
                  Set in a town that has not seen rain for years, this story
                  follows a woman who begins to hear her late mother’s voice in
                  the wind just as the weather begins to change. A reflective
                  narrative about loss, resilience, and hope.
                </p>

                <div className="storyDetails">
                  <div>
                    <strong>Author</strong>
                    <span>{displayName}</span>
                  </div>
                  <div>
                    <strong>Reading Time</strong>
                    <span>16 min</span>
                  </div>
                  <div>
                    <strong>Genre</strong>
                    <span>{genre}</span>
                  </div>
                </div>

                <div className="storyTags">
                  <span>Fiction</span>
                  <span>Memory</span>
                  <span>Hope</span>
                  <span>Atmospheric</span>
                </div>

                <div className="storiesHeroActions">
                  <button className="primaryBtn">Read Story</button>
                  <button className="secondaryBtn">Save Story</button>
                </div>
              </div>
            </div>
          );
        })}
          </>
        )}
      </section>

      <section className="storiesGridSection">
        <div className="sectionHeading">
          <span>Collection</span>
          <h2>Recent Stories</h2>
        </div>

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
                         <Link to={`/readstory/${id}`}>
                 <button className="linkBtn" >Read Story</button>
              </Link>
                    </div>
                  </article>
                );
              })}
            </>
          )}

          {/* 
      <article className="storyCard">
        <img
          src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop"
          alt="Story cover"
        />
        <div className="storyCardBody">
          <span className="storyTag">Fantasy</span>
          <h3>The Lantern Keeper</h3>
          <p>
            In a city of endless twilight, one woman is entrusted with lighting
            the last surviving lamps.
          </p>
          <div className="cardMeta">
            <span>Marcus Hale</span>
            <span>20 min read</span>
          </div>
          <button className="linkBtn">Read Story</button>
        </div>
      </article> */}
        </div>
      </section>
    </div>
  );
};

export default Stories;
