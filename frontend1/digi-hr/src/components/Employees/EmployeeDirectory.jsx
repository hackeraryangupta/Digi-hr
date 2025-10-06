import React, { useState, useEffect } from "react";

const EmployeeDirectory = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/employees");
        const data = await response.json();

        const normalized = data.map(emp => ({
          ...emp,
          id: emp._id,
          name: emp.fullName,
          role: emp.jobRole,
          department: "N/A", // No department in schema, you can update this later
          phone: "N/A",      // No phone in schema
        }));

        setEmployees(normalized);
      } catch (error) {
        console.error("Failed to fetch employees:", error);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Employee Directory</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {employees.map((emp) => (
          <div
            key={emp.id}
            onClick={() => setSelectedEmployee(emp)}
            className="bg-white shadow-md rounded-lg p-4 cursor-pointer hover:shadow-lg"
          >
            <h3 className="text-lg font-semibold">{emp.name}</h3>
            <p className="text-gray-600">{emp.role}</p>
            <p className="text-gray-500">{emp.department}</p>
          </div>
        ))}
      </div>

      {selectedEmployee && (
        <div className="mt-6 bg-blue-100 p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-2">Employee Details</h3>
          <p><strong>Name:</strong> {selectedEmployee.name}</p>
          <p><strong>Email:</strong> {selectedEmployee.email}</p>
          <p><strong>Phone:</strong> {selectedEmployee.phone}</p>
          <p><strong>Department:</strong> {selectedEmployee.department}</p>
          <p><strong>Role:</strong> {selectedEmployee.role}</p>
          <p><strong>Resume:</strong> <a href={selectedEmployee.resumeUrl} className="text-blue-700 underline" target="_blank" rel="noreferrer">View Resume</a></p>
          <p><strong>Joined:</strong> {new Date(selectedEmployee.joinedDate).toLocaleDateString()}</p>
        </div>
      )}
    </div>
  );
};

export default EmployeeDirectory;
