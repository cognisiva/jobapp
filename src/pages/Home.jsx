import { useJobsStore } from "../store/useJobsStore";
import { useAuth } from "../store/useAuth";
import JobList from "../components/JobList";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar"
import { useState } from "react";
import Filters from "../components/Filters";

export default function Home() {
  const { jobs, deleteJob, updateJob } = useJobsStore();
  const { user } = useAuth();
  const navigate = useNavigate();
const [search, setSearch] = useState("");
const [filters, setFilters] = useState({});

 const [type, setType] = useState("All"); 
  const [category, setCategory] = useState("All");

  const isRecruiter = user?.role === "recruiter";

  return (
    <div className="max-w-5xl mx-auto p-6">

       <SearchBar onSearch={setSearch} />
         <Filters setType={setType} setCategory={setCategory} />
      {/*  Available jobs for EVERYONE */}
      <h2 className="text-xl font-semibold mt-6 mb-3">
        Available Jobs
      </h2>
      
      <JobList search={search} type={type} category={category} />
    </div>
  );
}