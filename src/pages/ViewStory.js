import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StoryFetchCollection from "../components/StoryFetchCollection";
import "../style/ViewStory.css";
import { SlLike, SlDislike } from "react-icons/sl";
import {
  arrayRemove,
  arrayUnion,
  doc,
  getDoc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "../data/firebase";
import { useAuth } from "../auth/AuthContext";

const ViewStory = () => {
  const { id } = useParams(); // Retrieve the document ID from the route
  const { user } = useAuth();
  const uid = user.uid;
  const { data, isLoading } = StoryFetchCollection("stories", id);
  const [story, setStory] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentData, setCommentData] = useState({    comments: [],
  });
  const [storyDetails, setStoryDetails] = useState("");
  const [like, setLike] = useState([]);
  const [dislike, setDislike] = useState([]);

  useEffect(() => {
    setStoryDetails(data);
  }, [data]);
  useEffect(() => {
    setStory(data);
  }, [data]);

  useEffect(() => {
    const postRef = doc(db, "stories", id);
    const unsubscribe = onSnapshot(postRef, (doc) => {
      const data = doc.data();
      if (data && data.comments) {
        setCommentData(data.comments);
      }
    });

    return () => unsubscribe();
  }, [id]);

  const handleLike = async () => {
    if (!uid) {
      console.error("Current user email is undefined.");
      return;
    }
    const currentLikeStatus =
      !storyDetails.like || !storyDetails.like.includes(uid);
    const postRef = doc(db, "stories", id);
    try {
      await updateDoc(postRef, {
        likes_by_user: currentLikeStatus ? arrayUnion(uid) : arrayRemove(uid),
      });
      // Fetch the updated post data after the like operation
      const updatedPostDoc = await getDoc(postRef);
      const updatedPostData = updatedPostDoc.data();

      if (updatedPostData) {
        // Update the local state with the updated post data
        setLike(updatedPostData);
      }
      console.log("Video has been liked successfully by a user");
    } catch (error) {
      console.error("Error updating document", error);
    }
  };

  // handling dislike button

  const handleDislike = async () => {
    if (!uid) {
      console.log("User does not exist");
      return;
    }
    const currentDislikeStatus =
      !storyDetails.dislike || !storyDetails.dislike.includes(uid);
    const postDislikeRef = doc(db, "stories", id);
    try {
      await updateDoc(postDislikeRef, {
        dislike_by_users: currentDislikeStatus
          ? arrayUnion(uid)
          : arrayRemove(uid),
      });
      const updateDislikeDoc = await getDoc(postDislikeRef);
      const updatedDislikeData = updateDislikeDoc.data();

      if (updatedDislikeData) {
        setDislike(updateDislikeDoc);
      }
      console.log("Video has been disliked successfully by a user");
    } catch {
      console.log("error disliking the video");
    }
  };

  const handleComment = async () => {
    const today = new Date();
    const date = today.toDateString();
    const Hours = today.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const time = today.toLocaleDateString();
    const commentRef = doc(db, "stories", id);

    try {
      await updateDoc(commentRef, {
        comments: arrayUnion({
          displayName: user.displayName,
          photoURL: user.photoURL,
          comment: comments,
          date: date,
          Hours: Hours,
          time: time,
          uid: user.uid,
        }),
      });

      // Fetch updated comments
      const updatedCommentDoc = await getDoc(commentRef);
      const updatedCommentData = updatedCommentDoc.data();

      if (updatedCommentData && updatedCommentData.comments) {
        setCommentData(updatedCommentData.comments);
      }

      console.log("Comment added successfully");
    } catch (error) {
      console.log("Error commenting", error);
    }
  };

  useEffect(() => {
    console.log("Updated commentData:", commentData);
  }, [commentData]);

  return (
    <div className="storyContainer">
      {/* {isLoading ? (
        <p>Loading story...</p>
      ) : story ? (
        <div className="storyContent">
          {story.storyDocs ? (
            <iframe
              src={story.storyDocs}
              width="100%"
              height="700"
              title={story.title || "Story PDF"}
              style={{ border: "none" }}
            ></iframe>
          ) : (
            <p>No document to display.</p>
          )}
        </div>
      ) : (
        <p>Story not found.</p>
      )} */}

      <div className="storyIneteractions">
        <div>
          <h2>{story?.title}</h2>
          <div className="storyProfileInfo">
            <img
              src={story?.photoURL}
              alt=""
              width={50}
              height={50}
              style={{ borderRadius: 50 }}
            />

            <div style={{}}>
              <h2>{story?.displayName}</h2>
              <p>Author</p>
            </div>
          </div>
        </div>

        <div className="storyLikesContainer">
          <div className="likes">
            <div className="tumbsupCont">
              <SlLike className="tumbsup" onClick={handleLike} />
              <h2>{storyDetails?.likes_by_user?.length || 0}</h2>
            </div>

            <div className="tumbsdownCont">
              <SlDislike className="tumbsdown" onClick={handleDislike} />
              <h2>{storyDetails?.dislike_by_users?.length || 0}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Comments */}
      <div className="line"></div>

      <div className="commentContainer">
        <div className="storyProfileInfo">
          <img
            src={user.photoURL}
            alt=""
            width={50}
            height={50}
            style={{ borderRadius: 50 }}
          />

          <div className="commentsInputs">
            <textarea
              type="text"
              placeholder="Add a comment"
              className="commentInput"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            ></textarea>
            <div onClick={handleComment}>
              <h2>Comment</h2>
            </div>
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
          style={{ borderRadius: 50 }}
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
  );
};

export default ViewStory;
