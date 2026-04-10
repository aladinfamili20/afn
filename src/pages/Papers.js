import React from "react";
import "../style/Papers.css";
const Papers = () => {
  return (
   <div className="papersPage">
  <section className="heroSection">
    <div className="heroOverlay"></div>
    <div className="heroInner">
      <span className="heroBadge">Academic Archive</span>
      <h1>Essays and Papers</h1>
      <p>
        Explore essays, reflections, and research papers on literature,
        philosophy, writing, and memory. A curated collection designed for deep
        reading.
      </p>

      <div className="heroActions">
        <button className="primaryBtn1">Browse Collection</button>
        <button className="secondaryBtn1">Latest Papers</button>
      </div>
    </div>
  </section>

  <section className="toolbarSection">
    <div className="toolbar">
      <input type="text" placeholder="Search papers, authors, or topics..." />
      <select>
        <option>All Categories</option>
        <option>Essay</option>
        <option>Research</option>
        <option>Literature</option>
      </select>
      <select>
        <option>Sort by Latest</option>
        <option>Most Popular</option>
        <option>Reading Time</option>
      </select>
    </div>
  </section>

  <section className="featuredSection">
    <div className="sectionHeading">
      <span>Featured Paper</span>
      <h2>Editor’s Pick</h2>
    </div>

    <div className="featuredCard">
      <img
        src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1170&auto=format&fit=crop"
        alt="Featured paper"
        className="featuredImage"
      />

      <div className="featuredContent">
        <div className="paperMetaTop">
          <span className="paperTag">Essay</span>
          <span className="paperDate">April 9, 2026</span>
        </div>

        <h3>The Shape of Silence</h3>
        <p className="featuredSubtitle">
          An essay on language, memory, and the interior life.
        </p>

        <p className="featuredDescription">
          This paper explores the relationship between silence and authorship in
          modern literary practice. It considers how pauses, omissions, and the
          unsaid shape interpretation and emotional depth in contemporary
          writing.
        </p>

        <div className="featuredDetails">
          <div>
            <strong>Author</strong>
            <span>John Doe</span>
          </div>
          <div>
            <strong>Reading Time</strong>
            <span>25 min</span>
          </div>
          <div>
            <strong>Category</strong>
            <span>Essay</span>
          </div>
        </div>

        <div className="tagList">
          <span>Essay</span>
          <span>Literature</span>
          <span>Writing</span>
          <span>Memory</span>
        </div>

        <div className="heroActions">
          <button className="primaryBtn">Read Paper</button>
          <button className="secondaryBtn">Save</button>
        </div>
      </div>
    </div>
  </section>

  <section className="papersGridSection">
    <div className="sectionHeading">
      <span>Collection</span>
      <h2>Recent Papers</h2>
    </div>

    <div className="papersGrid">
      <article className="paperCard">
        <img
          src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1170&auto=format&fit=crop"
          alt="Paper cover"
        />
        <div className="paperCardBody">
          <span className="paperTag">Literature</span>
          <h3>Notes on Solitude</h3>
          <p>
            A reflective essay on writing alone, attention, and the practice of
            stillness.
          </p>
          <div className="cardMeta">
            <span>Jane Smith</span>
            <span>14 min read</span>
          </div>
          <button className="linkBtn">Read Paper</button>
        </div>
      </article>

      <article className="paperCard">
        <img
          src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=1170&auto=format&fit=crop"
          alt="Paper cover"
        />
        <div className="paperCardBody">
          <span className="paperTag">Research</span>
          <h3>Margins of Thought</h3>
          <p>
            A paper examining how annotation and note-taking influence reading
            comprehension.
          </p>
          <div className="cardMeta">
            <span>Michael Brown</span>
            <span>18 min read</span>
          </div>
          <button className="linkBtn">Read Paper</button>
        </div>
      </article>

      <article className="paperCard">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1170&auto=format&fit=crop"
          alt="Paper cover"
        />
        <div className="paperCardBody">
          <span className="paperTag">Essay</span>
          <h3>Reading Between Worlds</h3>
          <p>
            On translation, interpretation, and the emotional movement between
            texts and cultures.
          </p>
          <div className="cardMeta">
            <span>Emily White</span>
            <span>21 min read</span>
          </div>
          <button className="linkBtn">Read Paper</button>
        </div>
      </article>
    </div>
  </section>
</div>
  );
};

export default Papers;
