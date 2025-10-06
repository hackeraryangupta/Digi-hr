import React, { useState, useEffect } from "react";
import EmployeeDirectory from "../components/Employees/EmployeeDirectory";
import LeaveManagement from "../components/Employees/LeaveManagement";
import AttendanceTracking from "../components/Employees/AttendanceTracking";
import DocumentManagement from "../components/Employees/DocumentManagement";
import SalaryAdministration from "../components/Employees/SalaryAdministration";
import ReportAnalytics from "../components/Employees/ReportAnalytics";
import logo from "../assets/logo.jpg";

const EmployeeDashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [applicants, setApplicants] = useState([]);
  const [decisions, setDecisions] = useState({});

  // Load data on mount
  useEffect(() => {
    const storedApplicants = localStorage.getItem("applicants");
    const storedDecisions = localStorage.getItem("applicantDecisions");

    if (storedApplicants) {
      setApplicants(JSON.parse(storedApplicants));
    }
    if (storedDecisions) {
      setDecisions(JSON.parse(storedDecisions));
    }
  }, []);

  // Save decisions to localStorage
  const saveDecisions = (updatedDecisions) => {
    localStorage.setItem("applicantDecisions", JSON.stringify(updatedDecisions));
  };

  // Handle Approve/Reject
  const handleDecision = async (applicant, decision) => {
    const endpoint =
      decision === "approved"
        ? "http://localhost:5000/api/applicants/approve"
        : "http://localhost:5000/api/applicants/reject";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: applicant.name,
          email: applicant.email,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        const updated = {
          ...decisions,
          [applicant.email]: decision,
        };
        setDecisions(updated);
        saveDecisions(updated);
      } else {
        throw new Error(data.error || "Email sending failed.");
      }
    } catch (error) {
      console.error("Email send error:", error);
      alert("Failed to send email.");
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 flex flex-col">
        <div className="text-2xl font-bold p-6 border-b border-gray-700">
          <img src={logo} alt="Logo" />
        </div>
        <nav className="flex-1 p-4 space-y-3 text-sm">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "employees", label: "Employees" },
            { id: "leave", label: "Leave Management" },
            { id: "attendance", label: "Attendance Tracking" },
            { id: "documents", label: "Document Management" },
            { id: "salary", label: "Salary Administration" },
            { id: "reports", label: "Reports & Analytics" },
            { id: "applicants", label: "Applicants" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`block w-full text-left py-2 px-4 rounded ${
                activeSection === item.id ? "bg-purple-700" : "hover:bg-gray-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 text-xs text-gray-400 border-t border-gray-700">
          Need Support? <br /> 1 Day Response Time
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {activeSection === "dashboard" && (
          <>
            <div className="bg-purple-600 p-6 rounded-lg mb-6">
              <h2 className="text-2xl font-bold">Good Afternoon,</h2>
              <p className="text-xl font-semibold">John Smith</p>
              <p className="text-sm text-gray-200">CEO, Executive</p>
              <p className="text-sm mt-2">
                Welcome to your Employee Management System dashboard.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-800 p-4 rounded flex items-center space-x-3 hover:bg-gray-700 cursor-pointer">
                <span className="text-xl">➕</span>
                <span>Add Employee</span>
              </div>
              <div className="bg-gray-800 p-4 rounded flex items-center space-x-3 hover:bg-gray-700 cursor-pointer">
                <span className="text-xl">🏢</span>
                <span>Departments</span>
              </div>
              <div className="bg-gray-800 p-4 rounded flex items-center space-x-3 hover:bg-gray-700 cursor-pointer">
                <span className="text-xl">👥</span>
                <span>Employees</span>
              </div>
              <div
                onClick={() => setActiveSection("leave")}
                className="bg-gray-800 p-4 rounded flex items-center space-x-3 hover:bg-gray-700 cursor-pointer"
              >
                <span className="text-xl">🗓️</span>
                <span>Request Leave</span>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Organization Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-800 p-4 rounded text-center">
                <p className="text-sm text-gray-400">Total Employees</p>
                <p className="text-2xl font-bold">11</p>
              </div>
              <div className="bg-gray-800 p-4 rounded text-center">
                <p className="text-sm text-gray-400">Departments</p>
                <p className="text-2xl font-bold">14</p>
              </div>
              <div className="bg-gray-800 p-4 rounded text-center">
                <p className="text-sm text-gray-400">Job Positions</p>
                <p className="text-2xl font-bold">14</p>
              </div>
              <div className="bg-gray-800 p-4 rounded text-center">
                <p className="text-sm text-gray-400">Leave Requests</p>
                <p className="text-2xl font-bold">1</p>
              </div>
            </div>
          </>
        )}

        {activeSection === "employees" && <EmployeeDirectory />}
        {activeSection === "leave" && <LeaveManagement />}
        {activeSection === "attendance" && <AttendanceTracking />}
        {activeSection === "documents" && <DocumentManagement />}
        {activeSection === "salary" && <SalaryAdministration />}
        {activeSection === "reports" && <ReportAnalytics />}

        {/* Applicants Section */}
        {activeSection === "applicants" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Job Applicants</h2>
            {applicants.length === 0 ? (
              <p className="text-gray-400">No applications submitted yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left">
                  <thead>
                    <tr className="bg-gray-700 text-white">
                      <th className="py-2 px-4">Name</th>
                      <th className="py-2 px-4">Email</th>
                      <th className="py-2 px-4">Phone</th>
                      <th className="py-2 px-4">Profile</th>
                      <th className="py-2 px-4">Resume</th>
                      <th className="py-2 px-4">Actions</th>
                      <th className="py-2 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applicants.map((applicant, index) => {
                      const decision = decisions[applicant.email];
                      return (
                        <tr key={index} className="border-t border-gray-600">
                          <td className="py-2 px-4">{applicant.name}</td>
                          <td className="py-2 px-4">{applicant.email}</td>
                          <td className="py-2 px-4">{applicant.phone}</td>
                          <td className="py-2 px-4">{applicant.profile}</td>
                          <td className="py-2 px-4">
                            {applicant.resume?.name ? (
                              <a
                                href={applicant.resume.content}
                                download={applicant.resume.name}
                                className="text-blue-400 underline"
                              >
                                Download
                              </a>
                            ) : (
                              "No Resume"
                            )}
                          </td>
                          <td className="py-2 px-4 space-x-2">
                            {!decision || decision === "rejected" ? (
                              <button
                                onClick={() => handleDecision(applicant, "approved")}
                                className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-white"
                                disabled={!!decision}
                              >
                                Approve
                              </button>
                            ) : null}
                            {!decision || decision === "approved" ? (
                              <button
                                onClick={() => handleDecision(applicant, "rejected")}
                                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white"
                                disabled={!!decision}
                              >
                                Reject
                              </button>
                            ) : null}
                          </td>
                          <td className="py-2 px-4 capitalize text-sm text-gray-300">
                            {decision || "Pending"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default EmployeeDashboard;
