import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../data/firebase";

const StoryFetchCollection = (collectionName, documentID) => {
  const [data, setData] = useState(null); // Single document
  const [isLoading, setIsLoading] = useState(true);

  const fetchDocument = async () => {
    setIsLoading(true);
    try {
      const docRef = doc(db, collectionName, documentID); // Reference to the specific document
      const docSnapshot = await getDoc(docRef);
      if (docSnapshot.exists()) {
        setData({ id: docSnapshot.id, ...docSnapshot.data() }); // Set the document data
      } else {
        console.error("Document not found");
      }
    } catch (error) {
      console.error("Error fetching document:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (documentID) {
      fetchDocument();
    }
  }, [collectionName, documentID]);

  return { data, isLoading };
};

export default StoryFetchCollection;
