import React from "react";
import { CalendarDays } from "lucide-react";

const ProfilePage = () => {
  return (
    <div className="text-gray-800 p-6">
      <h2 className="text-3xl font-bold mb-8 text-white">My Profile</h2>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Section - Profile Info */}
        <div className="bg-white rounded-xl shadow-lg p-6 w-full lg:w-1/3">
          <div className="flex flex-col items-center text-center">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Profile"
              className="rounded-full w-28 h-28 mb-4"
            />
            <h3 className="text-xl font-semibold">Helen Valsicki</h3>
            <p className="text-sm text-gray-500 mb-4">Head of HR Department</p>

            <div className="text-sm space-y-1 text-left w-full">
              <p><strong>Email:</strong> helen@example.com</p>
              <p><strong>Phone:</strong> +1 234 567 8901</p>
              <p><strong>Employee ID:</strong> EMP-001</p>
              <p><strong>Status:</strong> Full Time</p>
              <p><strong>Department:</strong> HR</p>
              <p><strong>Address:</strong> Seattle, WA</p>
              <p><strong>Hire Date:</strong> Jan 1, 2022</p>
              <p><strong>Birth Date:</strong> Oct 10, 1990</p>
            </div>
          </div>
        </div>

        {/* Right Section - Calendar & Events */}
        <div className="flex flex-col gap-6 w-full lg:w-2/3">
          {/* Calendar Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h4 className="text-lg font-semibold mb-2">Calendar</h4>
            <div className="flex flex-col items-center">
              <CalendarDays className="text-4xl text-gray-400 mb-2" />
              <p className="text-gray-500">August 2025</p>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h4 className="text-lg font-semibold mb-4">Upcoming Events</h4>
            <ul className="space-y-3 text-sm">
              <li className="border-l-4 border-blue-500 pl-4 bg-blue-50 py-2 rounded">
                <p className="font-medium">Design Review</p>
                <p className="text-gray-500 text-xs">10:00 AM - 11:00 AM</p>
              </li>
              <li className="border-l-4 border-green-500 pl-4 bg-green-50 py-2 rounded">
                <p className="font-medium">Team Standup</p>
                <p className="text-gray-500 text-xs">1:00 PM - 1:30 PM</p>
              </li>
              <li className="border-l-4 border-purple-500 pl-4 bg-purple-50 py-2 rounded">
                <p className="font-medium">Dev Sprint</p>
                <p className="text-gray-500 text-xs">3:00 PM - 4:00 PM</p>
              </li>
            </ul>
          </div>

          {/* Onboarding Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h4 className="text-lg font-semibold mb-2">
              Onboarding Progress <span className="text-purple-600">75%</span>
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>✔ Access software suite</span>
                <span className="text-green-600">Completed</span>
              </li>
              <li className="flex justify-between">
                <span>✔ HR meeting</span>
                <span className="text-green-600">Completed</span>
              </li>
              <li className="flex justify-between">
                <span>Office tour</span>
                <span className="text-yellow-500">In Progress</span>
              </li>
              <li className="flex justify-between">
                <span>Email setup</span>
                <span className="text-gray-400">Pending</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
