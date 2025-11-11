import React from "react";
import EmployeeCard from "./EmployeeCard";

function Directory({ employees }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {employees.map((employee, index) => (
        <EmployeeCard
          key={index}
          name={employee.name}
          title={employee.title}
          email={employee.email}
          imageUrl={employee.profileImageUrl}
        />
      ))}
    </div>
  );
}

export default Directory;
