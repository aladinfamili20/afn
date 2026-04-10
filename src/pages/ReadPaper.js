import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../data/firebase";
import "../style/ReadPaper.css";

const ReadPaper = () => {
  const { id } = useParams();
  const [paper, setPaper] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const paperRef = doc(db, "papers", id);

    const unsubscribe = onSnapshot(
      paperRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setPaper(snapshot.data());
        } else {
          setPaper(null);
        }
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching paper:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [id]);

  if (loading) {
    return (
      <div className="paperPage">
        <div className="paperWrapper">
          <p className="paperStatus">Loading paper...</p>
        </div>
      </div>
    );
  }

  if (!paper) {
    return (
      <div className="paperPage">
        <div className="paperWrapper">
          <p className="paperStatus">Paper not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="paperPage">
      <div className="paperWrapper">
        <section className="paperHero">
          <div className="paperHeroLeft">
            <p className="paperType">Paper</p>
            <h1 className="paperTitle">{paper?.title || "Untitled Paper"}</h1>
            <p className="paperSubtitle">
              {paper?.subtitle || "A published work by the author"}
            </p>

            <div className="paperMeta">
              <div className="authorBlock">
                <img
                  src={paper?.authorPhoto || ""}
                  alt={paper?.authorName || "Author"}
                  className="authorAvatar"
                />
                <div>
                  <h3>{paper?.authorName || "Unknown Author"}</h3>
                  <p>{paper?.authorRole || "Author"}</p>
                </div>
              </div>

              <div className="paperInfoGrid">
                <div>
                  <span>Published</span>
                  <strong>{paper?.publishedDate || "N/A"}</strong>
                </div>
                <div>
                  <span>Category</span>
                  <strong>{paper?.category || "General"}</strong>
                </div>
                <div>
                  <span>Reading Time</span>
                  <strong>{paper?.readingTime || "—"}</strong>
                </div>
              </div>
            </div>

            <div className="paperActions">
              {paper?.pdfUrl && (
                <>
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primaryBtn"
                  >
                    Open Paper
                  </a>

                  <a
                    href={paper.pdfUrl}
                    download
                    className="secondaryBtn"
                  >
                    Download PDF
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="paperHeroRight">
            <div className="paperCard">
              <h2>Abstract</h2>
              <p>{paper?.abstract || "No abstract available."}</p>

              <div className="paperTags">
                {Array.isArray(paper?.tags) && paper.tags.length > 0 ? (
                  paper.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      {tag}
                    </span>
                  ))
                ) : (
                  <span className="tag">Research</span>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="paperReaderSection">
          <div className="sectionHeader">
            <h2>Read the Paper</h2>
            <p>View the document directly below.</p>
          </div>

          <div className="pdfViewerCard">
            {paper?.pdfUrl ? (
              <iframe
                src={paper.pdfUrl}
                title={paper?.title || "Paper PDF"}
                className="pdfFrame"
              />
            ) : (
              <div className="emptyState">
                <p>No PDF available for this paper yet.</p>
              </div>
            )}
          </div>
        </section>

        <section className="paperDetailsSection">
          <div className="detailsCard">
            <h2>About this paper</h2>
            <p>{paper?.description || "No additional description provided."}</p>
          </div>

          <div className="detailsCard">
            <h2>Citation</h2>
            <p>
              {paper?.citation ||
                `${paper?.authorName || "Author"}. "${paper?.title || "Untitled Paper"}." ${paper?.publishedDate || "Unpublished"}.`}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ReadPaper;