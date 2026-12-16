import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { Modal, Button } from "react-bootstrap";
import { FaEye } from "react-icons/fa";

import "../styles/chapters.css";

const Chapters = () => {
  const [chapters, setChapters] = useState([]);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState(null);

  useEffect(() => {
    fetchChapters();
  }, []);

  const fetchChapters = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axiosInstance.get(
        "/api/admin/chapters",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setChapters(res.data.chapters);
    } catch (error) {
      console.log("Unable to fetch chapters", error);
    }
  };

  const handleView = (chapter) => {
    setSelectedChapter(chapter);
    setShowViewModal(true);
  };

  return (
    <div className="static-chapters-page">

      <div className="static-chapters-header">
        <div>
          <h2>Chapters </h2>
          <p>View game chapter information</p>
        </div>
      </div>


      <div className="static-chapters-grid">

        {chapters.map((chapter) => (

          <div
            className="static-chapter-card"
            key={chapter._id}
          >

            <div className="static-chapter-top">

              <span className="static-chapter-status">
                Published
              </span>

              <span className="static-chapter-number">
                CHAPTER {String(chapter.chapterNo).padStart(2, "0")}
              </span>

            </div>

            <h3>
              {chapter.title}
            </h3>


            <p className="static-chapter-description">
              {chapter.description}
            </p>

            <div className="static-chapter-details">

              <div className="static-detail">
                <span>Difficulty</span>
                <strong>
                  {chapter.difficulty}
                </strong>
              </div>

              <div className="static-detail">
                <span>Estimated Time</span>
                <strong>
                  {chapter.estimatedTime} min
                </strong>
              </div>

            </div>

            <div className="static-chapter-actions">

              <button
                onClick={() => handleView(chapter)}
              >
                <FaEye />
                <span>View</span>
              </button>

            </div>

          </div>

        ))}

      </div>


      <Modal
        show={showViewModal}
        onHide={() => setShowViewModal(false)}
        centered
        size="lg"
      >

        <Modal.Header closeButton>
          <Modal.Title>
            Chapter{" "}
            {selectedChapter?.chapterNo}
          </Modal.Title>
        </Modal.Header>


        <Modal.Body>

          {selectedChapter && (

            <div className="static-view-content">

              <h2>
                {selectedChapter.title}
              </h2>

              <p>
                {selectedChapter.description}
              </p>


              <div className="static-view-grid">

                <div>
                  <span>Difficulty</span>
                  <strong>
                    {selectedChapter.difficulty}
                  </strong>
                </div>

                <div>
                  <span>Estimated Time</span>
                  <strong>
                    {selectedChapter.estimatedTime} min
                  </strong>
                </div>

                <div>
                  <span>Status</span>
                  <strong>Published</strong>
                </div>

                <div>
                  <span>Chapter</span>
                  <strong>
                    {selectedChapter.chapterNo}
                  </strong>
                </div>

              </div>

            </div>

          )}

        </Modal.Body>


        <Modal.Footer>

          <Button
            variant="danger"
            onClick={() => setShowViewModal(false)}
          >
            Close
          </Button>

        </Modal.Footer>

      </Modal>

    </div>
  );
};

export default Chapters;