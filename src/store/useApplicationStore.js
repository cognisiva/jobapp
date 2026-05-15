import { create } from "zustand";

export const useApplicationStore = create((set, get) => ({
  applications:
    JSON.parse(localStorage.getItem("applications")) || [],

  applyJob: (job, user) => {
    // ✅ Prevent duplicate apply
    const exists = get().applications.find(
      (app) =>
        app.jobId === job.id &&
        app.applicant === (user?.username || "Unknown")
    );

    if (exists) {
      alert("❗ Already applied for this job");
      return;
    }

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company_name,
      applicant: user?.username || "Unknown",
    };

    const updated = [...get().applications, newApplication];

    localStorage.setItem("applications", JSON.stringify(updated));

    set({ applications: updated });
  },
}));