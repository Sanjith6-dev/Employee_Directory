import React from "react";
import Directory from "./components/Directory";

function App() {
  const employees = [
    {
      name: "Aarav Patel",
      title: "UI/UX Designer",
      email: "aarav.patel@company.com",
      profileImageUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Sharma",
      title: "Frontend Developer",
      email: "priya.sharma@company.com",
      profileImageUrl: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      name: "Rohan Kumar",
      title: "Project Manager",
      email: "rohan.kumar@company.com",
      profileImageUrl: "https://randomuser.me/api/portraits/men/56.jpg",
    },
    {
      name: "Sneha Iyer",
      title: "Backend Engineer",
      email: "sneha.iyer@company.com",
      profileImageUrl: "https://randomuser.me/api/portraits/women/22.jpg",
    },
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Employee Directory</h1>
      <Directory employees={employees} />
    </div>
  );
}

export default App;
