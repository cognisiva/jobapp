import { useInfiniteJobs } from "../hooks/useInfiniteJobs";
import { useJobsStore } from "../store/useJobsStore";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import JobCard from "./JobCard";
import Skeleton from "./Skeleton";

const normalize = (value) =>
  value?.toLowerCase()?.replace(/[_-]/g, "")?.trim() || "";

export default function JobList({ search, type, category }) {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteJobs();

  const { jobs: localJobs } = useJobsStore();
  const { ref, inView } = useInView({ threshold: 1.0 });

  // ✅ Infinite Scroll
  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <>
        {Array(5).fill().map((_, i) => (
          <Skeleton key={i} />
        ))}
      </>
    );
  }

  if (error) {
    return <p className="text-red-500 text-center">Error loading jobs</p>;
  }

  const apiJobs = data?.pages?.flat() || [];

  //  Merge jobs
  const allJobs = [...localJobs, ...apiJobs];

  let filteredJobs = allJobs;

  //  SEARCH
  if (search) {
    const searchValue = normalize(search);

    filteredJobs = filteredJobs.filter((job) => {
      const title = normalize(job.title);
      const company = normalize(job.company_name);

      return (
        title.includes(searchValue) ||
        company.includes(searchValue)
      );
    });
  }

  // = TYPE FILTER (FIXED )
  if (type && type !== "All") {
    const filterType = normalize(type);

    filteredJobs = filteredJobs.filter((job) => {
      const jobType = normalize(job.job_type);

      //  PRINT VALUES IN CONSOLE
    console.log("Job Type:", jobType);
    console.log("Selected Filter:", filterType  );
    console.log("Match Check:",
      jobType.includes(filterType)
    );
    console.log("----------------------");

      return jobType.includes(filterType);
    });
  }

  // ✅ CATEGORY FILTER (FIXED ✅)
 if (category && category !== "All") {
  const filterCategory = normalize(category);

  filteredJobs = filteredJobs.filter((job) => {
    const jobCategory = normalize(job.category);

    return (
      jobCategory.includes(filterCategory) ||
      filterCategory.includes(jobCategory)
    );
  });
}


  // ✅ REMOVE DUPLICATES
  const uniqueJobs = filteredJobs.filter(
    (job, index, self) =>
      index === self.findIndex((j) => j.id === job.id)
  );

  if (uniqueJobs.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">
        No jobs found
      </p>
    );
  }

  return (
    <>
      {uniqueJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}

      <div ref={ref} className="h-10"></div>

      {isFetchingNextPage && (
        <p className="text-center text-gray-500 py-3">
          Loading more jobs...
        </p>
      )}
    </>
  );
}