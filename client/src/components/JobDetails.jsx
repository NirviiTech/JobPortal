import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from 'react-hot-toast';
import {
  MapPin,
  IndianRupee,
  Clock,
  Tag,
  ExternalLink,
  Trash2,
  Pencil,
  X,
  Check,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/jobs/${id}`);
        setJob(res.data);
        setLoading(false);
      } catch (err) {
        setError("Unable to fetch job details.");
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);
  const handleDelete = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/jobs/${id}`);
      toast.success('Job deleted successfully!', {
        style: {
          background: '#ecfdf5',
          color: '#059669',
          fontWeight: '500',
          borderRadius: '8px',
        },
        iconTheme: {
          primary: '#059669',
          secondary: '#ecfdf5',
        },
      });
      navigate('/jobs');
    } catch (err) {
      console.error('Error deleting job:', err);
      toast.error('Failed to delete the job.', {
        style: {
          background: '#fef2f2',
          color: '#b91c1c',
          fontWeight: '500',
          borderRadius: '8px',
        },
        iconTheme: {
          primary: '#b91c1c',
          secondary: '#fef2f2',
        },
      });
    }
  };
  


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-lg text-gray-600">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-100 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-xl relative">
        {/* Edit & Delete Buttons */}
        <div className="absolute top-6 right-6 flex gap-3">
          <Link
            to={`/edit/${job._id}`}
            className="bg-yellow-100 text-yellow-700 p-2 rounded-full hover:bg-yellow-200 transition"
            title="Edit Job"
          >
            <Pencil size={20} />
          </Link>
          <button
            onClick={() => setShowConfirm(true)}
            className="bg-red-100 text-red-700 p-2 rounded-full hover:bg-red-200 transition"
            title="Delete Job"
          >
            <Trash2 size={20} />
          </button>
        </div>

        <h1 className="text-3xl font-bold text-indigo-700 mb-1">{job.title}</h1>
        <p className="text-lg font-medium text-gray-800 mb-4">{job.company}</p>

        <div className="flex flex-wrap items-center gap-5 text-gray-600 text-sm mb-4">
          <span className="flex items-center gap-1">
            <MapPin size={16} /> {job.location}
          </span>
          <span className="flex items-center gap-1">
            <IndianRupee size={16} /> {job.salaryRange}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={16} />{" "}
            {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}
          </span>
          <span className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
            <Tag size={14} /> {job.jobType}
          </span>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line mb-6">
          {job.description}
        </p>

        <div className="flex justify-between items-center">
          <Link
            to="/jobs"
            className="text-indigo-600 text-sm hover:underline font-medium"
          >
            ← Back to Listings
          </Link>

          <a
            href={job.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
          >
            Apply Now <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* ❗ Delete Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-80 shadow-lg text-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Are you sure you want to delete this job?
            </h3>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleDelete}
                className="flex items-center gap-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                <Check size={16} /> Yes
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex items-center gap-1 border border-gray-300 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
              >
                <X size={16} /> No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
