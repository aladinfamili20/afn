import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { SlLike, SlDislike } from "react-icons/sl";
import { arrayRemove, arrayUnion, doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "../data/firebase";
import { useAuth } from "../auth/AuthContext";
import StoryFetchCollection from "../components/StoryFetchCollection";
import "../style/ViewStory.css";

const ViewStory = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const uid = user?.uid || null;

  const { data, isLoading } = StoryFetchCollection("stories", id);

  const [story, setStory] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [commentData, setCommentData] = useState([]);

  useEffect(() => {
    setStory(data || null);
  }, [data]);

  useEffect(() => {
    if (!id) return;

    const postRef = doc(db, "stories", id);

    const unsubscribe = onSnapshot(postRef, (snapshot) => {
      const liveData = snapshot.data();
      if (liveData) {
        setStory(liveData);
        setCommentData(Array.isArray(liveData.comments) ? liveData.comments : []);
      }
    });

    return () => unsubscribe();
  }, [id]);

  const handleLike = async () => {
    if (!uid || !id || !story) return;

    const postRef = doc(db, "stories", id);
    const hasLiked = story?.likes_by_user?.includes(uid);
    const hasDisliked = story?.dislike_by_users?.includes(uid);

    try {
      const updates = {
        likes_by_user: hasLiked ? arrayRemove(uid) : arrayUnion(uid),
      };

      if (!hasLiked && hasDisliked) {
        updates.dislike_by_users = arrayRemove(uid);
      }

      await updateDoc(postRef, updates);
    } catch (error) {
      console.error("Error updating like", error);
    }
  };

  const handleDislike = async () => {
    if (!uid || !id || !story) return;

    const postRef = doc(db, "stories", id);
    const hasDisliked = story?.dislike_by_users?.includes(uid);
    const hasLiked = story?.likes_by_user?.includes(uid);

    try {
      const updates = {
        dislike_by_users: hasDisliked ? arrayRemove(uid) : arrayUnion(uid),
      };

      if (!hasDisliked && hasLiked) {
        updates.likes_by_user = arrayRemove(uid);
      }

      await updateDoc(postRef, updates);
    } catch (error) {
      console.error("Error updating dislike", error);
    }
  };

  const handleComment = async () => {
    if (!user || !id || !commentText.trim()) return;

    const today = new Date();
    const date = today.toDateString();
    const hours = today.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const time = today.toLocaleDateString();

    const commentRef = doc(db, "stories", id);

    try {
      await updateDoc(commentRef, {
        comments: arrayUnion({
          displayName: user.displayName || "Anonymous",
          photoURL: user.photoURL || "",
          comment: commentText.trim(),
          date,
          Hours: hours,
          time,
          uid: user.uid,
        }),
      });

      setCommentText("");
    } catch (error) {
      console.error("Error commenting", error);
    }
  };

  if (isLoading) return <p>Loading story...</p>;
  if (!story) return <p>Story not found.</p>;

  return (
    <div className="storyPage">
      <div className="storyMain">
        <div className="pdfViewerCard">
          {story?.storyDocs ? (
            <iframe
              src={story.storyDocs}
              title={story?.title || "Story PDF"}
              className="pdfFrame"
            />
          ) : (
            <div className="emptyPdfState">
              <p>No PDF available for this story.</p>
            </div>
          )}
        </div>

        <div className="storyMetaCard">
          <h1 className="storyTitle">{story?.title}</h1>

          <div className="storyTopRow">
            <div className="storyProfileInfo">
              <img
                src={story?.photoURL || ""}
                alt={story?.displayName || "Author"}
                width={50}
                height={50}
                style={{ borderRadius: "50%" }}
              />
              <div>
                <h2>{story?.displayName || "Unknown Author"}</h2>
                <p>Author</p>
              </div>
            </div>

            <div className="storyLikesContainer">
              <div className="likes">
                <div className="tumbsupCont" onClick={handleLike}>
                  <SlLike className="tumbsup" />
                  <h2>{story?.likes_by_user?.length || 0}</h2>
                </div>

                <div className="tumbsdownCont" onClick={handleDislike}>
                  <SlDislike className="tumbsdown" />
                  <h2>{story?.dislike_by_users?.length || 0}</h2>
                </div>
              </div>
            </div>
          </div>

          {story?.storyDocs && (
            <div className="storyDocLinks">
              <a
                href={story.storyDocs}
                target="_blank"
                rel="noopener noreferrer"
                className="openPdfBtn"
              >
                Open PDF in new tab
              </a>
            </div>
          )}
        </div>

        <div className="commentContainer">
          <div className="storyProfileInfo">
            <img
              src={user?.photoURL || ""}
              alt={user?.displayName || "User"}
              width={50}
              height={50}
              style={{ borderRadius: "50%" }}
            />

            <div className="commentsInputs">
              <textarea
                placeholder="Add a comment"
                className="commentInput"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button className="commentBtn" onClick={handleComment}>
                Comment
              </button>
            </div>
          </div>

          <div className="userComments">
            {commentData.length > 0 ? (
              commentData.map((comment, index) => (
                <div key={index} className="homeProfPic">
                  <div className="comments">
                    <img
                      src={comment?.photoURL || "default-avatar.jpg"}
                      width={50}
                      height={50}
                      style={{ borderRadius: "50%" }}
                      alt="user profile"
                    />
                    <div>
                      <h2>{comment?.displayName || "Anonymous"}</h2>
                      <small>{comment?.time || "Unknown time"}</small>
                    </div>
                  </div>

                  <div className="commentCont">
                    <p>{comment?.comment}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewStory;