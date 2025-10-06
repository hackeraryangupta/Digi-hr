import React, { useEffect, useState } from "react";
import axios from "axios";

function DocumentManagement() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    axios.get("/api/documents").then((response) => {
      setDocuments(response.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Document Management</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border-b">Title</th>
              <th className="py-2 px-4 border-b">Uploaded By</th>
              <th className="py-2 px-4 border-b">Date</th>
              <th className="py-2 px-4 border-b">Action</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td className="py-2 px-4 border-b">{doc.title}</td>
                <td className="py-2 px-4 border-b">{doc.uploadedBy}</td>
                <td className="py-2 px-4 border-b">{doc.date}</td>
                <td className="py-2 px-4 border-b">
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DocumentManagement;
