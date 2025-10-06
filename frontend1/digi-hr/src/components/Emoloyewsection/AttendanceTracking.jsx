import React, { useEffect, useState } from "react";
import axios from "axios";

function AttendanceTracking() {
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/attendance")
      .then((response) => {
        // Check if response is an array or contains an array
        if (Array.isArray(response.data)) {
          setAttendanceData(response.data);
        } else if (Array.isArray(response.data.attendance)) {
          setAttendanceData(response.data.attendance);
        } else {
          console.error("Unexpected response format:", response.data);
          setAttendanceData([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching attendance:", error);
        setAttendanceData([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-6">Loading attendance data...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Attendance Tracking</h2>
      <div className="overflow-x-auto">
        {attendanceData.length === 0 ? (
          <p>No attendance records found.</p>
        ) : (
          <table className="min-w-full bg-white border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border-b">Employee</th>
                <th className="py-2 px-4 border-b">Date</th>
                <th className="py-2 px-4 border-b">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((record, index) => (
                <tr key={record.id || index}>
                  <td className="py-2 px-4 border-b">{record.employeeName}</td>
                  <td className="py-2 px-4 border-b">{record.date}</td>
                  <td className={`py-2 px-4 border-b ${record.status === 'Present' ? 'text-green-600' : 'text-red-600'}`}>
                    {record.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AttendanceTracking;
