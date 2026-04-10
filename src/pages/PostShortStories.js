import React, { useState } from "react";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "../style/PostShortStories.css";
import { db, storage } from "../data/firebase";
import { useAuth } from "../auth/AuthContext";

const PostShortStories = () => {
  const { user } = useAuth();
  const uid = user.uid;
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [storyDocs, setStoryDocs] = useState(null);
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("")
  const [slug, setSlug] = useState("");
  const [readTime, setReadTime] = useState("")
  const [tag1, setTag1] = useState("");
  const [tag2, setTag2] = useState("");
  const [tag3, setTag3] = useState("");
  const [PDFthumbnailUrl, setPDFThumbnailUrl] = useState(null);
  const [thumbnailUrl, setThumbnailUrl] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadThum, setUploadThum] = useState(
    "https://static.vecteezy.com/system/resources/previews/004/640/699/non_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg",
  );
  const [PDFuploadThum, setPDFUploadThum] = useState(
    "https://static.vecteezy.com/system/resources/previews/004/640/699/non_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg",
  );

  // Handle image file upload
  const handleFileChange = async (event) => {
    try {
      const file = event.target.files[0];
      setImageFile(file);

      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setThumbnailUrl(e.target.result);
        };
        reader.readAsDataURL(file);
        setUploadThum(URL.createObjectURL(file));
      } else {
        setThumbnailUrl(null);
        setUploadThum(
          "https://static.vecteezy.com/system/resources/previews/004/640/699/non_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg",
        );
      }

      const storageRef = ref(storage, `images/${Date.now()}${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (error) => {
          console.log(error.message);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          setImageFile(downloadURL); // Store the URL directly
        },
      );
    } catch (error) {
      console.error("Error handling file change:", error);
    } finally {
      setUploadProgress(0);
    }
  };

  // Handle PDF file upload
  const handlePDFFileChange = async (event) => {
    try {
      const pdfFile = event.target.files[0];
      setStoryDocs(pdfFile);

      if (pdfFile) {
        const PDFreader = new FileReader();
        PDFreader.onload = (e) => {
          setPDFThumbnailUrl(e.target.result);
        };
        PDFreader.readAsDataURL(pdfFile);
        setPDFUploadThum(URL.createObjectURL(pdfFile));
      } else {
        setPDFThumbnailUrl(null);
        setPDFUploadThum(
          "https://static.vecteezy.com/system/resources/previews/004/640/699/non_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg",
        );
      }

      const storageRef = ref(storage, `pdfs/${Date.now()}${pdfFile.name}`);
      const uploadTask = uploadBytesResumable(storageRef, pdfFile);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progressPDF =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progressPDF);
        },
        (error) => {
          console.log(error.message);
        },
        async () => {
          const PDFdownloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          setStoryDocs(PDFdownloadURL); // Store the URL directly
        },
      );
    } catch (error) {
      console.error("Error handling PDF file change:", error);
    } finally {
      setUploadProgress(0);
    }
  };

  const generateMachineId = () => {
    return Math.random().toString(36).substring(6);
  };

  const handleUpload = async () => {
    try {
      const generatedMachineId = generateMachineId();
      const today = new Date();
      const date = today.toDateString();
      const Hours = today.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })

      const type = 'Story'

      const dateCreated = today.toLocaleDateString();
      if (imageFile && storyDocs) {
        const docRef = await addDoc(collection(db, "stories"), {
          imageFile, // Direct URL
          generatedMachineId,
          storyDocs, // Direct URL
          title,
          genre,
          description,
          date,
          dateCreated,
          Hours,
          type,
          readTime,
          createdAt: Timestamp.now(),
          displayName: user.displayName,
          photoURL: user.photoURL,
          uid: user.uid,
        });
        navigate("/stories");
        alert("Files uploaded successfully");
        console.log("Files uploaded successfully with ID:", docRef.id);
      }
    } catch (error) {
      console.error("Error uploading files to Firebase", error);
    }
  };

  const File = () => {
    document.getElementById("fileupload").click();
  };

  return (
   <div className="uploadPage">
  <div className="uploadCard">
    <div className="uploadCardHeader">
      <h1>Upload Story</h1>
      <p>Add a cover image, story details, tags, and your PDF file.</p>
    </div>

    <div className="uploadFormLayout">
      <div className="uploadPreviewSection">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          id="fileupload"
          style={{ display: "none" }}
        />

        <div className="uploadImageContainer">
          <img
            src={uploadThum}
            alt="Upload thumbnail"
            className="uploadThum"
            onClick={File}
          />
          <p className="uploadHint">Click image to choose cover</p>
        </div>

        {uploadProgress > 0 && (
          <div className="progressWrapper">
            <p className="progressText">Upload Progress: {uploadProgress}%</p>
            <div className="progressBar">
              <div
                className="progressFill"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      <div className="uploadFieldsSection">
        <div className="inputGroup">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="formInput"
          />
        </div>

        <div className="inputGroup">
          <label>Genre</label>
          <input
            type="text"
            placeholder="Enter genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="formInput"
          />
        </div>

        <div className="inputGroup">
          <label>Short Description</label>
          <input
            type="text"
            placeholder="Write a short description"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="formInput"
          />
        </div>

        <div className="inputGroup">
          <label>Description</label>
          <textarea
            placeholder="Write full description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="formInput formTextarea"
          />
        </div>

        <div className="inputGroup">
          <label>Read Time</label>
          <input
            type="text"
            placeholder="e.g. 5 min read"
            value={readTime}
            onChange={(e) => setReadTime(e.target.value)}
            className="formInput"
          />
        </div>

        <div className="tagGrid">
          <div className="inputGroup">
            <label>Tag 1</label>
            <input
              type="text"
              placeholder="Tag 1"
              value={tag1}
              onChange={(e) => setTag1(e.target.value)}
              className="formInput"
            />
          </div>

          <div className="inputGroup">
            <label>Tag 2</label>
            <input
              type="text"
              placeholder="Tag 2"
              value={tag2}
              onChange={(e) => setTag2(e.target.value)}
              className="formInput"
            />
          </div>

          <div className="inputGroup">
            <label>Tag 3</label>
            <input
              type="text"
              placeholder="Tag 3"
              value={tag3}
              onChange={(e) => setTag3(e.target.value)}
              className="formInput"
            />
          </div>
        </div>

        <div className="inputGroup fileUploadGroup">
          <label>Upload Story PDF</label>
          <input
            type="file"
            onChange={handlePDFFileChange}
            accept="application/PDF"
            className="fileInput"
          />
        </div>

        <button className="uploadButton" onClick={handleUpload}>
          Upload Story
        </button>
      </div>
    </div>
  </div>
</div>
  );
};

export default PostShortStories;
