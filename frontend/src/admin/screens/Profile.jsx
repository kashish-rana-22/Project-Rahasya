import { useEffect, useState } from "react";
import axios from "axios";
import { Card, Form, Button, Spinner } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { showSuccess, showError } from "../../utils/toast";

import "../styles/profile.css";

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/api/admin/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFormData({
        username: res.data.admin.username,
        email: res.data.admin.email,
        password: "",
      });
    } catch (err) {
      showError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:3000/api/admin/profile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      showSuccess("Profile Updated Successfully");

      setFormData({
        ...formData,
        password: "",
      });
    } catch (err) {
      showError(err.response?.data?.message || "Update Failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loader">
        <Spinner animation="border" variant="danger" />
      </div>
    );
  }

  return (
    <div className="profile-page">
      <Card className="profile-card">

        <div className="profile-header">
          <FaUserCircle className="profile-avatar" />

          <h2>ADMIN PROFILE</h2>

          <p>Manage your account information</p>
        </div>

        <Card.Body>

          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-4">
              <Form.Label>Username</Form.Label>

              <Form.Control
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>New Password</Form.Label>

              <Form.Control
                type="password"
                name="password"
                placeholder="Leave blank to keep current password"
                value={formData.password}
                onChange={handleChange}
              />
            </Form.Group>

            <Button
              type="submit"
              className="profile-btn"
              disabled={saving}
            >
              {saving ? "Updating..." : "Update Profile"}
            </Button>

          </Form>

        </Card.Body>
      </Card>
    </div>
  );
};

export default Profile;