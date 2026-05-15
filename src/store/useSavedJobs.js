import { create } from "zustand";

export const useSavedJobs = create((set, get) => ({
  // ✅ Load saved jobs from localStorage
  saved: JSON.parse(localStorage.getItem("savedJobs")) || [],

  // ✅ Toggle Save / Unsave
  toggleSave: (job) => {
    const exists = get().saved.find((j) => j.id === job.id);

    let updatedSaved;

    if (exists) {
      // ✅ Remove job
      updatedSaved = get().saved.filter((j) => j.id !== job.id);
    } else {
      // ✅ Add job
      updatedSaved = [...get().saved, job];
    }

    // ✅ Save to localStorage
    localStorage.setItem("savedJobs", JSON.stringify(updatedSaved));

    // ✅ Update state
    set({ saved: updatedSaved });
  },
}));
