import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import {
  Briefcase,
  Building2,
  MapPin,
  Tags,
  ExternalLink,
  FileText,
  ArrowLeft,
  IndianRupee
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salaryRange: '',
    jobType: '',
    description: '',
    applyLink: '',
  });

  useEffect(() => {
    const fetchJob = async () => {
      const res = await axios.get(`${API_BASE_URL}/jobs/${id}`);
      setFormData(res.data);
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_BASE_URL}/jobs/${id}`, formData);
      toast.success('Job updated successfully!', {
        style: {
          borderRadius: '8px',
          background: '#ecfdf5',
          color: '#059669',
          fontWeight: '500',
        },
        iconTheme: {
          primary: '#059669',
          secondary: '#ecfdf5',
        },
      });
      navigate(`/jobs/${id}`);
    } catch (err) {
      console.error('Update failed:', err);
      toast.error('Failed to update job. Please try again.', {
        style: {
          borderRadius: '8px',
          background: '#fef2f2',
          color: '#b91c1c',
          fontWeight: '500',
        },
        iconTheme: {
          primary: '#b91c1c',
          secondary: '#fef2f2',
        },
      });
    }
  };
  

  const handleCancel = () => {
    navigate(`/jobs/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-indigo-700 mb-8 text-center">Edit Job Post</h2>
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div className="flex items-center border rounded-xl px-3 py-2 bg-white shadow-sm">
            <Briefcase className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={formData.title}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Company */}
          <div className="flex items-center border rounded-xl px-3 py-2 bg-white shadow-sm">
            <Building2 className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Location */}
          <div className="flex items-center border rounded-xl px-3 py-2 bg-white shadow-sm">
            <MapPin className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Salary */}
          <div className="flex items-center border rounded-xl px-3 py-2 bg-white shadow-sm">
            <IndianRupee className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              name="salaryRange"
              placeholder="Salary Range"
              value={formData.salaryRange}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Job Type Dropdown */}
          <div className="flex items-center border rounded-xl px-3 py-2 bg-white shadow-sm">
            <Tags className="text-gray-500 mr-2" size={18} />
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="w-full outline-none bg-transparent"
            >
              <option value="">Select Job Type</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
            </select>
          </div>

          {/* Apply Link */}
          <div className="flex items-center border rounded-xl px-3 py-2 bg-white shadow-sm">
            <ExternalLink className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              name="applyLink"
              placeholder="Apply Link (URL)"
              value={formData.applyLink}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Description */}
          <div className="flex items-start border rounded-xl px-3 py-2 bg-white shadow-sm">
            <FileText className="text-gray-500 mt-1 mr-2" size={18} />
            <textarea
              name="description"
              placeholder="Job Description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              className="w-full outline-none resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 font-medium transition"
            >
              <ArrowLeft size={18} /> Cancel
            </button>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition"
            >
              Update Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
