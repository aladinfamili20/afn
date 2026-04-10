import React, { useEffect, useRef, useState } from "react";
import "../style/Home.css";
import EssayAndPapers from "./EssayAndPapers";
import ShortStories from "./ShortStories";
import { collection, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../data/firebase";
import { Link } from "react-router-dom";
import HomeCollection from "./HomeCollection";
import HomeFeatureWriting from "./HomeFeatureWriting";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loadSearch, setLoadSearch] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      return;
    }

    try {
      const results = [];
      const storiesRef = collection(db, "stories");
      const bookRef = collection(db, "books");
      const paperEssayRef = collection(db, "papers");

      const displayNameQuery = query(
        storiesRef,
        bookRef,
        paperEssayRef,
        where("displayName", ">=", searchQuery),
        where("displayName", "<=", searchQuery + "\uf8ff"),
      );

      const lastNameQuery = query(
        storiesRef,
        bookRef,
        paperEssayRef,
        where("lastName", ">=", searchQuery),
        where("lastName", "<=", searchQuery + "\uf8ff"),
      );

      const userNameQuery = query(
        storiesRef,
        bookRef,
        paperEssayRef,
        where("title", ">=", searchQuery),
        where("title", "<=", searchQuery + "\uf8ff"),
      );

      const [displayNameSnapshot, lastNameSnapshot, userNameSnapshot] =
        await Promise.all([
          getDocs(displayNameQuery),
          getDocs(lastNameQuery),
          getDocs(userNameQuery),
        ]);

      displayNameSnapshot.forEach((doc) => {
        results.push({ id: doc.id, ...doc.data() });
      });

      lastNameSnapshot.forEach((doc) => {
        const user = { id: doc.id, ...doc.data() };
        if (!results.find((u) => u.id === user.id)) {
          results.push(user);
        }
      });

      userNameSnapshot.forEach((doc) => {
        const user = { id: doc.id, ...doc.data() };
        if (!results.find((u) => u.id === user.id)) {
          results.push(user);
        }
      });

      setSearchResults(results);
    } catch (error) {
      console.error("Error searching", error);
    } finally {
      setLoadSearch(false);
    }
  };

  const debounceRef = useRef(null);

  useEffect(() => {
    if (searchQuery.trim().length === 0) {
      setSearchResults([]);
      return;
    }

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      handleSearch();
    }, 400); // debounce time in ms
  }, [searchQuery]);

  return (
    <div className="homeContainer">
      <div className="homeContents">
        <img
          src={require("../images/AFN Home back.png")}
          alt="Art-Hub Logo"
          className="homeImg"
        />

        <section className="toolbarSection">
          <div className="toolbar">
            <input
              type="text"
              placeholder="Search papers, authors, or topics..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setLoadSearch(true);
              }}
            />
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

        {loadSearch ? (
        <p className="loading">Searching...</p>
      ) : (
        searchResults.map((item) => (
          <Link key={item.id} to={`userpublicfeed/${item.uid}`}>
            <div className="searchCard">
              <img src={item.editedProfileImage} alt="" />
              <div>
                <h3>{item.displayName} {item.lastName}</h3>
                <p>@{item.userName}</p>
              </div>
            </div>
          </Link>
        ))
      )}


      <HomeCollection/>



      <HomeFeatureWriting/>


{/* 
        <div className="homeTextContent">
          <h1>Essays and Papers</h1>
          <p>
            Welcome to the Essay and Papers section of our website. Here, you
            will find a collection of insightful essays and research papers
            covering a wide range of topics. Our goal is to provide readers with
            thought-provoking content that encourages critical thinking and
            fosters a deeper understanding of various subjects. Whether you are
            a student, educator, or simply an avid reader, we hope you find
            value in the materials presented here. Explore our selection and
            immerse yourself in the world of knowledge and ideas.
          </p>
        </div>

        <EssayAndPapers />

        <h1>Short stories</h1>

        <ShortStories /> */}
      </div>
    </div>
  );
};

export default Home;
