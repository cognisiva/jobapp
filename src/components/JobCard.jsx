import { useSavedJobs } from "../store/useSavedJobs";
import { useAuth } from "../store/useAuth";
import { useJobsStore } from "../store/useJobsStore";
import { useApplicationStore } from "../store/useApplicationStore";
import { useNavigate } from "react-router-dom";

export default function JobCard({ job }) {
  const { saved, toggleSave } = useSavedJobs();
  const { user } = useAuth();
  const { deleteJob } = useJobsStore();
  const { applyJob } = useApplicationStore();
  const navigate = useNavigate();

  const isSaved = saved.find((j) => j.id === job.id);

  // ✅ Safe values (prevents crash)
  const title = job.title || "No title";
  const company = job.company_name || "Unknown company";
  const location =
    job.candidate_required_location || "Remote";

  const jobType = job.job_type
    ? job.job_type.replace("_", " ").replace("-", " ")
    : "Not specified";

  const category = job.category || "General";
  const salary = job.salary || "Not disclosed";

  

  return (
    <div className="bg-white rounded-xl shadow p-5 mb-4 hover:shadow-md transition">

      {/* ✅ Job Info */}
      <h3 className="text-lg font-semibold">{title}</h3>

      <p className="text-gray-600">{company}</p>

      <p className="text-gray-500">
        <b>Location:</b> {location}
      </p>

      <p className="text-sm text-gray-700">
        <b>Type:</b> {jobType}
      </p>

      <p className="text-sm text-gray-700">
        <b>Category:</b> {category}
      </p>

      <p className="text-green-600 font-medium mt-1">
        <b>Salary:</b> {salary}
      </p>

      {/* ✅ Actions */}
      <div className="mt-3 flex gap-2 flex-wrap">

        {/* ✅ Candidate Actions */}
        {user?.role === "candidate" && (
          <>
            <button
              onClick={() => {
                applyJob(job, user); // ✅ save application

                if (job.url && job.url.startsWith("http")) {
                  window.open(job.url, "_blank"); // ✅ open link
                } else {
                  alert("No valid apply link available ❗");
                }
              }}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Apply
            </button>

            <button
              onClick={() => toggleSave(job)}
              className={`px-3 py-1 rounded ${
                isSaved
                  ? "bg-green-500 text-white"
                  : "bg-gray-300"
              }`}
            >
              {isSaved ? "Saved ✅" : "Save ⭐"}
            </button>
          </>
        )}

        {/* ✅ Recruiter Actions (ONLY LOCAL JOBS) */}
        {user?.role === "recruiter" && job.isLocal && (
          <>
            <button
              onClick={() => navigate(`/edit-job/${job.id}`)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => deleteJob(job.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </>
        )}

      </div>
    </div>
  );
}