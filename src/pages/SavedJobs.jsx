import { useSavedJobs } from "../store/useSavedJobs";
import JobCard from "../components/JobCard";

export default function SavedJobs() {
  const { saved } = useSavedJobs();

  return (
    <div className="max-w-4xl mx-auto">

      <h1 className="text-2xl font-bold mb-4">Saved Jobs</h1>

      {saved.length === 0 ? (
        <p className="text-gray-500">No saved jobs</p>
      ) : (
        saved.map((job) => <JobCard key={job.id} job={job} />)
      )}

    </div>
  );
}