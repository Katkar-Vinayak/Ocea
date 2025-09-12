import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RoleRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      navigate("/login");
      return;
    }

    // Redirect based on role
    switch (currentUser.role) {
      case "Citizen":
        navigate("/citizen");
        break;
      case "Fisherman":
        navigate("/fisherman");
        break;
      case "Volunteer":
        navigate("/volunteer");
        break;
      case "Official":
        navigate("/official");
        break;
      default:
        navigate("/login");
    }
  }, [navigate]);

  return <div>Loading...</div>;
};

export default RoleRedirect;
