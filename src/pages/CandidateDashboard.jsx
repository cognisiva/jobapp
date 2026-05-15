// pages/CandidateDashboard.jsx
import { Link } from "react-router-dom";

export default function CandidateDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-blue-600">
          Candidate Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-2">Browse Jobs</h2>
            <p className="text-gray-600">Explore all available jobs</p>
            <Link to="/" className="text-blue-500 mt-2 inline-block">
              Go →
            </Link>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-2">Saved Jobs</h2>
            <p className="text-gray-600">View your bookmarked jobs</p>
            <Link to="/saved" className="text-blue-500 mt-2 inline-block">
              View →
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}