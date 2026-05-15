import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchJobs = async ({ pageParam = 0 }) => {
  const res = await axios.get(
    "https://remotive.com/api/remote-jobs"
  );

  const jobs = res.data.jobs;

  //  simulate pagination (10 per page)
  return jobs.slice(pageParam, pageParam + 10);
};

export const useInfiniteJobs = () => {
  return useInfiniteQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,

    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < 10) return undefined;

      return pages.length * 10;
    },
  });
};
 