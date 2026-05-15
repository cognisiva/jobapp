import { useParams, useNavigate } from "react-router-dom";
import { useJobsStore } from "../store/useJobsStore";
import { useState } from "react";

export default function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { jobs, updateJob } = useJobsStore();

  const job = jobs.find((j) => j.id === Number(id));

  const [form, setForm] = useState(job);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateJob(form);
    navigate("/");
  };

  if (!job) {
    return <p className="p-6">Job not found</p>;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto p-5 bg-white shadow mt-10"
    >
      <input name="title"  placeholder="Job title" value={form.title} onChange={handleChange} className="w-full mb-2 border p-2" />
      <input name="company_name" placeholder="Company name" value={form.company_name} onChange={handleChange} className="w-full mb-2 border p-2" />
      <input name="candidate_required_location" placeholder="Location" value={form.candidate_required_location} onChange={handleChange} className="w-full mb-2 border p-2" />
      <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} className="w-full mb-2 border p-2" />

      <button className="bg-blue-500 text-white px-3 py-2 rounded">
        Save Changes
      </button>
    </form>
  );
}