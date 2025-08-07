  
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import {
  Building2,
  Briefcase,
  MapPin,
  DollarSign,
  ClipboardList,
  FileText,
  Link as LinkIcon,
  IndianRupee,
} from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const JobForm = () => {
  const [formData, setFormData] = useState({
    company: "",
    title: "",
    location: "",
    salaryRange: "",
    jobType: "",
    description: "",
    applyLink: "",
  });

  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {

    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title || formData.title.length < 2) {
      newErrors.title = "Title must be at least 2 characters.";
    }

    if (!formData.company || formData.company.length < 2) {
      newErrors.company = "Company must be at least 2 characters.";
    }

    if (
      formData.salaryRange &&
      !/^\₹?\d+(k|K)?(\s*-\s*\₹?\d+(k|K)?)?$/.test(formData.salaryRange)
    ) {
      newErrors.salaryRange = "Format: ₹50k - ₹80k";
    }

    if (
      formData.applyLink &&
      !/^https?:\/\/.+\..+/.test(formData.applyLink)
    ) {
      newErrors.applyLink = "Enter a valid URL (e.g. https://example.com)";
    }

    if (formData.description && formData.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters.";
    }

    if (
      !["Full-time", "Part-time", "Internship", "Contract", "Remote"].includes(
        formData.jobType
      )
    ) {
      newErrors.jobType = "Please select a valid job type.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
  
    try {
      await axios.post(`${API_BASE_URL}/jobs`, formData);
      toast.success("🎉 Job posted successfully!", {
        style: {
          border: "1px solid #4f46e5",
          padding: "12px 16px",
          color: "#1e3a8a",
          backgroundColor: "#eef2ff",
        },
        iconTheme: {
          primary: "#4f46e5",
          secondary: "#eef2ff",
        },
      });
  
      setFormData({
        company: "",
        title: "",
        location: "",
        salaryRange: "",
        jobType: "",
        description: "",
        applyLink: "",
      });
      setErrors({});
    } catch (err) {
      console.error(err);
      toast.error("❌ Something went wrong!", {
        style: {
          border: "1px solid #dc2626",
          padding: "12px 16px",
          color: "#7f1d1d",
          backgroundColor: "#fef2f2",
        },
        iconTheme: {
          primary: "#dc2626",
          secondary: "#fef2f2",
        },
      });
    }
  };
  

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-100 to-indigo-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-3xl p-10">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
          Post a Job Opening
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Company */}
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
              Company Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <Building2 size={18} />
              </div>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
              {errors.company && <p className="text-red-500 text-sm">{errors.company}</p>}
            </div>
          </div>

          {/* Job Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Job Title
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <Briefcase size={18} />
              </div>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
              {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
            </div>
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <MapPin size={18} />
              </div>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Salary Range */}
          <div>
            <label htmlFor="salaryRange" className="block text-sm font-medium text-gray-700 mb-1">
              Salary Range
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <IndianRupee size={18} />
              </div>
              <input
                type="text"
                id="salaryRange"
                name="salaryRange"
                value={formData.salaryRange}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
              {errors.salaryRange && <p className="text-red-500 text-sm">{errors.salaryRange}</p>}
            </div>
          </div>

          {/* Job Type Dropdown */}
          <div>
            <label htmlFor="jobType" className="block text-sm font-medium text-gray-700 mb-1">
              Job Type
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <ClipboardList size={18} />
              </div>
              <select
                id="jobType"
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm bg-white focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              >
                <option value="">Select Job Type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>
              {errors.jobType && <p className="text-red-500 text-sm">{errors.jobType}</p>}
            </div>
          </div>

          {/* Apply Link */}
          <div>
            <label htmlFor="applyLink" className="block text-sm font-medium text-gray-700 mb-1">
              Application Link
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <LinkIcon size={18} />
              </div>
              <input
                type="url"
                id="applyLink"
                name="applyLink"
                value={formData.applyLink}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
              {errors.applyLink && <p className="text-red-500 text-sm">{errors.applyLink}</p>}
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Job Description
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 text-gray-400">
                <FileText size={18} />
              </div>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none resize-none"
                placeholder="Describe the role and responsibilities..."
              ></textarea>
              {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg rounded-xl shadow-md transition-all duration-200"
          >
            Submit Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default JobForm;
