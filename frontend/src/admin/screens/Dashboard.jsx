import { Container, Row, Col, Card } from "react-bootstrap";
import { FaUsers, FaGamepad, FaBookOpen, FaCheckCircle, } from "react-icons/fa";

import "../../admin/styles/dashboard.css";
import PlayerActivityChart from "../components/PlayerActivityChart";
import DashboardCard from "../components/DashboardCard";
import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
const Dashboard = () => {
  const [stats, setStats] = useState({ totalPlayers: 0, gamesPlayed: 0, chapters: 0, completion: 0 });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axiosInstance.get(
        "/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);

    } catch (err) {
      console.log(err);
    }
  };
  return (
    <Container fluid className="dashboard py-4">

      <Row className="g-4">

        <Col xl={3} lg={6} md={6} sm={6} xs={12}>
          <DashboardCard
            title="Total Players"
            value={stats.totalPlayers}
            icon={<FaUsers />}
          />
        </Col>

        <Col xl={3} lg={6} md={6} sm={6} xs={12}>
          <DashboardCard
            title="Games Played"
            value={stats.gamesPlayed}
            icon={<FaGamepad />}
          />
        </Col>

        <Col xl={3} lg={6} md={6} sm={6} xs={12}>
          <DashboardCard
            title="Chapters"
            value={stats.chapters}
            icon={<FaBookOpen />}
          />
        </Col>

        <Col xl={3} lg={6} md={6} sm={6} xs={12}>
          <DashboardCard
            title="Completion"
            value={`${stats.completion + "%"} `}
            icon={<FaCheckCircle />}
          />
        </Col>

      </Row>

      <Row className="mt-4">
        <Col lg={12}>
          <PlayerActivityChart />
        </Col>
      </Row>


    </Container>

  );
};

export default Dashboard;