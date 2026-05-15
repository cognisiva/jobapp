import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useJobsStore } from "../store/useJobsStore";

export default function PostJob() {
  const { addJob } = useJobsStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    category: "Engineering",
    salary: "",
    url: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.company) {
      alert("Fill required fields");
      return;
    }
    if (!form.url.startsWith("http")) {
  alert("Please enter valid URL (https://...)");
  return;
}

   
const newJob = {
  id: Date.now(),
  title: form.title,
  company_name: form.company,
  candidate_required_location: form.location,
  salary: form.salary,
  job_type: form.type,
  category: form.category,
  url: form.url,
  isLocal: true, // 
};


    console.log("Adding job:", newJob); // ✅ debug

    addJob(newJob);

    alert("Job posted successfully!"); // ✅ moved here

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-200">
      <div className="flex justify-center mt-10">
        <div className="bg-white p-8 rounded-lg shadow w-full max-w-xl">
          <h2 className="text-2xl font-bold text-center mb-6">
            Post a Job
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="title"
              placeholder="Job title"
              className="w-full p-3 border rounded"
              onChange={handleChange}
            />

            <input
              name="company"
              placeholder="Company name"
              className="w-full p-3 border rounded"
              onChange={handleChange}
            />

            <input
              name="location"
              placeholder="Location"
              className="w-full p-3 border rounded"
              onChange={handleChange}
            />

            <select
              name="type"
              className="w-full p-3 border rounded"
              onChange={handleChange}
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
            </select>

            <select
              name="category"
              className="w-full p-3 border rounded"
              onChange={handleChange}
            >
              <option>Engineering</option>
              <option>Design</option>
              <option>Marketing</option>
            </select>

            <input
              name="salary"
              placeholder="Salary, example: ₹8L - ₹12L"
              className="w-full p-3 border rounded"
              onChange={handleChange}
            />

            <input
              name="url"
              placeholder="Apply URL"
              className="w-full p-3 border rounded"
              onChange={handleChange}
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded"
            >
              Submit Job
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
