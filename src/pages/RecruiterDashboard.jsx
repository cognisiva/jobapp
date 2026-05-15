import { useNavigate } from "react-router-dom";
import { useJobsStore } from "../store/useJobsStore";
import { useApplicationStore } from "../store/useApplicationStore";

export default function RecruiterDashboard() {
  const navigate = useNavigate();

  const { jobs } = useJobsStore();
  const { applications } = useApplicationStore();

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-4">
        Recruiter Dashboard
      </h1>

      {/*  STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white p-5 rounded shadow">
          <p>Posted Jobs</p>
          <h2 className="text-xl font-bold">
            {jobs.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p>Applications</p>
          <h2 className="text-xl font-bold">
            {applications.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p>Active Listings</p>
          <h2 className="text-xl font-bold">
            {jobs.length}
          </h2>
        </div>

      </div>

      {/*  BUTTONS */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/post-job")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Post Job
        </button>

        <button
          onClick={() => navigate("/")}
          className="ml-3 bg-gray-700 text-white px-4 py-2 rounded"
        >
          Manage Jobs
        </button>
      </div>

      {/*  APPLICATION LIST */}
      <h2 className="text-xl font-semibold mb-3">
        Applications
      </h2>

      {applications.length === 0 ? (
        <p className="text-gray-500">
          No applications yet
        </p>
      ) : (
        applications.map((app) => (
          <div
            key={app.id}
            className="bg-white p-4 rounded shadow mb-2"
          >
            <h3 className="font-semibold">
              {app.jobTitle}
            </h3>

            <p>{app.company}</p>

            <p className="text-gray-500 text-sm">
              Applicant: {app.applicant}
            </p>
          </div>
        ))
      )}

    </div>
  );
}