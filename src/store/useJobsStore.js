import { create } from "zustand";

export const useJobsStore = create((set, get) => ({
  jobs: JSON.parse(localStorage.getItem("jobs")) || [],

  addJob: (job) => {
    const updated = [...get().jobs, job];
    localStorage.setItem("jobs", JSON.stringify(updated));
    set({ jobs: updated });
  },

  deleteJob: (id) => {
    const updated = get().jobs.filter((job) => job.id !== id);
    localStorage.setItem("jobs", JSON.stringify(updated));
    set({ jobs: updated });
  },

  updateJob: (updatedJob) => {
    const updated = get().jobs.map((job) =>
      job.id === updatedJob.id ? updatedJob : job
    );
    localStorage.setItem("jobs", JSON.stringify(updated));
    set({ jobs: updated });
  },
}));