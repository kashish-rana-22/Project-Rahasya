import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaGamepad,
  FaLaptopCode,
  FaCogs,
  FaChartBar,
  FaCheckCircle,
} from "react-icons/fa";

import "../styles/systemInfo.css";

const SystemInfo = () => {
  return (
    <div className="system-page">
      <Container fluid>

        {/* Header */}
        <div className="system-header">
          <h2>System Information</h2>
          <p>View application and system details</p>
        </div>

        <Row className="g-4">

          {/* Game Information */}
          <Col lg={6}>
            <Card className="system-card h-100">
              <Card.Body>

                <div className="card-title-box">
                  <FaGamepad className="card-icon" />
                  <h4>Game Information</h4>
                </div>

                <div className="info-item">
                  <span>Game Name</span>
                  <strong>RAHASYA</strong>
                </div>

                <div className="info-item">
                  <span>Version</span>
                  <strong>1.0</strong>
                </div>

                <div className="info-item">
                  <span>Status</span>
                  <strong className="status-active">Active</strong>
                </div>

              </Card.Body>
            </Card>
          </Col>

          {/* Technology Stack */}
          <Col lg={6}>
            <Card className="system-card h-100">
              <Card.Body>

                <div className="card-title-box">
                  <FaLaptopCode className="card-icon" />
                  <h4>Technology Stack</h4>
                </div>

                <ul className="stack-list">
                  <li>React + Vite</li>
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>MongoDB</li>
                  <li>JWT Authentication</li>
                  <li>Bootstrap</li>
                </ul>

              </Card.Body>
            </Card>
          </Col>

          {/* System Features */}
          <Col lg={6}>
            <Card className="system-card h-100">
              <Card.Body>

                <div className="card-title-box">
                  <FaCogs className="card-icon" />
                  <h4>System Features</h4>
                </div>

                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Player Management</span>
                </div>

                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Feedback Management</span>
                </div>

                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Chapter Management</span>
                </div>

                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Game Progress Save</span>
                </div>

                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Secure Authentication</span>
                </div>

              </Card.Body>
            </Card>
          </Col>

          {/* Project Statistics */}
          <Col lg={6}>
            <Card className="system-card h-100">
              <Card.Body>

                <div className="card-title-box">
                  <FaChartBar className="card-icon" />
                  <h4>Project Statistics</h4>
                </div>

                <div className="info-item">
                  <span>Total Chapters</span>
                  <strong>1</strong>
                </div>

                <div className="info-item">
                  <span>Total Puzzles</span>
                  <strong>5</strong>
                </div>

                <div className="info-item">
                  <span>Save System</span>
                  <strong>Enabled</strong>
                </div>

                <div className="info-item">
                  <span>Feedback Module</span>
                  <strong>Active</strong>
                </div>

              </Card.Body>
            </Card>
          </Col>

        </Row>

      </Container>
    </div>
  );
};

export default SystemInfo;