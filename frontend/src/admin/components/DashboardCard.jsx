import { Card } from "react-bootstrap";

const DashboardCard = ({ title, value, icon }) => {
  return (
    <Card className="dash-card h-100">
      <Card.Body>
        <div className="card-top">
          <p>{title}</p>
          <div className="card-icon">
            {icon}
          </div>
        </div>

        <h2>{value}</h2>
      </Card.Body>
    </Card>
  );
};

export default DashboardCard;