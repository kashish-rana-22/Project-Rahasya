import { useEffect, useMemo, useState } from "react";
import {FaSearch,FaEye,FaStar,FaComments,FaChartLine,FaCalendarAlt} from "react-icons/fa";

import {Modal,Button,Form,Row,Col} from "react-bootstrap";

import "../styles/feedbacks.css";
import axiosInstance from "../../api/axiosInstance";

const Feedbacks = () => {

  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");

  const [show, setShow] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axiosInstance.get(
        "/api/admin/feedbacks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFeedbacks(res.data.feedbacks);

    } catch (err) {

      console.log(err);

    }
  };

  const filteredFeedbacks = useMemo(() => {

    const value = search.toLowerCase();

    return feedbacks.filter((item) =>

      item.user?.username
        ?.toLowerCase()
        .includes(value) ||

      item.user?.email
        ?.toLowerCase()
        .includes(value) ||

      item.subject
        ?.toLowerCase()
        .includes(value)

    );

  }, [feedbacks, search]);

  const avgRating =
    feedbacks.length > 0
      ? (
        feedbacks.reduce(
          (sum, item) => sum + Number(item.rating),
          0
        ) / feedbacks.length
      ).toFixed(1)
      : "0";

  const todayFeedbacks = feedbacks.filter((item) => {

    if (!item.createdAt) return false;

    return (
      new Date(item.createdAt).toDateString() ===
      new Date().toDateString()
    );

  }).length;

  return (

    <div className="feedback-page">


      <div className="feedback-header">

        <div>

          <h2>Player Feedbacks</h2>

          <p>
            Manage player reviews and suggestions
          </p>

        </div>

        <div className="feedback-search">

          <FaSearch className="search-icon" />

          <Form.Control
            type="text"
            placeholder="Search feedback..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

      </div>

      <Row className="g-4 mb-4">

        <Col lg={4}>

          <div className="stats-card">

            <div className="stats-icon red">

              <FaComments />

            </div>

            <div>

              <span>Total Feedbacks</span>

              <h3>{feedbacks.length}</h3>

              <small>
                All player reviews
              </small>

            </div>

          </div>

        </Col>

        <Col lg={4}>

          <div className="stats-card">

            <div className="stats-icon yellow">

              <FaChartLine />

            </div>

            <div>

              <span>Average Rating</span>

              <h3>{avgRating} ⭐</h3>

              <small>
                Out of 5
              </small>

            </div>

          </div>

        </Col>

        <Col lg={4}>

          <div className="stats-card">

            <div className="stats-icon blue">

              <FaCalendarAlt />

            </div>

            <div>

              <span>Today's Feedback</span>

              <h3>{todayFeedbacks}</h3>

              <small>
                New feedback today
              </small>

            </div>

          </div>

        </Col>

      </Row>

      <div className="feedback-list">

        {filteredFeedbacks.length === 0 ? (

          <div className="empty-feedback">

            No Feedback Found

          </div>

        ) : (

          filteredFeedbacks.map((feedback) => (
            <div
              className="feedback-item"
              key={feedback._id}
            >

              {/* LEFT */}

              <div className="feedback-left">

                <div className="avatar">

                  {feedback.user?.username
                    ?.charAt(0)
                    ?.toUpperCase()}

                </div>

                <div className="feedback-info">

                  <h4>

                    {feedback.user?.username}

                  </h4>

                  <p className="email">

                    {feedback.user?.email}

                  </p>

                  <span className="subject">

                    {feedback.subject}

                  </span>

                  <p className="message-preview">

                    {feedback.message?.length > 90
                      ? feedback.message.substring(
                        0,
                        90
                      ) + "..."
                      : feedback.message}

                  </p>

                </div>

              </div>

              <div className="feedback-right">

                <div className="rating">

                  {[...Array(Number(feedback.rating))].map(
                    (_, i) => (
                      <FaStar
                        key={i}
                        className="star"
                      />
                    )
                  )}

                </div>

                <div className="feedback-date">

                  {feedback.createdAt
                    ? new Date(
                      feedback.createdAt
                    ).toLocaleDateString()
                    : "-"}

                </div>

                <button
                  className="view-btn"
                  onClick={() => {

                    setSelectedFeedback(
                      feedback
                    );

                    setShow(true);

                  }}
                >

                  <FaEye />

                  <span>

                    View Details

                  </span>

                </button>

              </div>

            </div>

          ))

        )}

      </div>

      <Modal
        show={show}
        centered
        size="lg"
        onHide={() => setShow(false)}
      >

        <Modal.Header closeButton>

          <Modal.Title>

            Feedback Details

          </Modal.Title>

        </Modal.Header>

        <Modal.Body>

          {selectedFeedback && (

            <>

              <div className="modal-user">

                <div className="avatar">

                  {selectedFeedback.user?.username
                    ?.charAt(0)
                    ?.toUpperCase()}

                </div>

                <div>

                  <h4>

                    {
                      selectedFeedback.user
                        ?.username
                    }

                  </h4>

                  <p>

                    {
                      selectedFeedback.user
                        ?.email
                    }

                  </p>

                </div>

              </div>

              <hr />

              <div className="modal-section">

                <h6>Subject</h6>

                <p>

                  {
                    selectedFeedback.subject
                  }

                </p>

              </div>

              <div className="modal-section">

                <h6>Rating</h6>

                <div className="rating">

                  {[...Array(
                    Number(
                      selectedFeedback.rating
                    )
                  )].map((_, i) => (

                    <FaStar
                      key={i}
                      className="star"
                    />

                  ))}

                </div>

              </div>

              <div className="modal-section">

                <h6>Message</h6>

                <div className="message-box">

                  {
                    selectedFeedback.message
                  }

                </div>

              </div>

            </>

          )}

        </Modal.Body>

        <Modal.Footer>

          <Button
            variant="danger"
            onClick={() =>
              setShow(false)
            }
          >

            Close

          </Button>

        </Modal.Footer>

      </Modal>

    </div>

  );

};

export default Feedbacks;