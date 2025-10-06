import React, { useEffect, useState } from "react";
import axios from "axios";

function SalaryAdministration() {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/salaries")
      .then((response) => {
        const data = response.data;

        // Check if it's a valid array or nested array
        if (Array.isArray(data)) {
          setSalaries(data);
        } else if (Array.isArray(data.salaries)) {
          setSalaries(data.salaries);
        } else {
          console.error("Unexpected response format:", data);
          setSalaries([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching salary data:", error);
        setSalaries([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return <div className="p-6 text-gray-600">Loading salary data...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Salary Administration</h2>
      <div className="overflow-x-auto">
        {salaries.length === 0 ? (
          <p className="text-gray-600">No salary records found.</p>
        ) : (
          <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-md">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-2 px-4 border-b">Employee</th>
                <th className="py-2 px-4 border-b">Month</th>
                <th className="py-2 px-4 border-b">Amount</th>
                <th className="py-2 px-4 border-b">Status</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map((salary, index) => (
                <tr key={salary.id || index}>
                  <td className="py-2 px-4 border-b">{salary.employeeName}</td>
                  <td className="py-2 px-4 border-b">{salary.month}</td>
                  <td className="py-2 px-4 border-b">{formatCurrency(salary.amount)}</td>
                  <td className={`py-2 px-4 border-b font-medium ${
                    salary.status === "Paid"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}>
                    {salary.status}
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

export default SalaryAdministration;
