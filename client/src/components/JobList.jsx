import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from 'react-hot-toast';
import {
  MapPin,
  ExternalLink,
  Clock,
  Tag,
  Search,
  IndianRupee,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/jobs`);
        setJobs(res.data);
        setFilteredJobs(res.data);
        toast.success("Jobs loaded successfully!");
        setLoading(false);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        toast.error("Failed to load jobs. Try again later.");
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    setCurrentPage(1);

    const filtered = jobs.filter((job) =>
      [job.title, job.company, job.location].some((field) =>
        field.toLowerCase().includes(query)
      )
    );

    setFilteredJobs(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-100 to-indigo-100 p-6 flex flex-col items-center">
      {/* 🔍 Search Bar */}
      <div className="w-full max-w-3xl mt-12 mb-10 px-4">
        <div className="relative bg-white/60 backdrop-blur-md shadow-md rounded-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search by job title, company, or location..."
            className="w-full py-4 pl-12 pr-4 rounded-2xl bg-transparent text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          <Search
            size={20}
            className="absolute left-4 top-4 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Job Cards */}
      <div className="w-full max-w-7xl flex-grow">
        {loading ? (
          <p className="text-center text-indigo-500 text-lg font-medium">Loading jobs...</p>
        ) : filteredJobs.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No matching jobs found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[700px]">
            {[...Array(jobsPerPage)].map((_, idx) => {
              const job = currentJobs[idx];
              return job ? (
                <div
                  key={job._id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-2xl font-semibold text-indigo-700 mb-1">{job.title}</h3>
                    <p className="text-gray-700 font-medium mb-3">{job.company}</p>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                      <span className="flex items-center gap-1">
                        <MapPin size={16} />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <IndianRupee size={16} />
                        {job.salaryRange}
                      </span>
                    </div>

                    <div className="text-sm text-gray-500 flex items-center gap-1 mb-2">
                      <Clock size={14} />
                      Posted{" "}
                      {formatDistanceToNow(new Date(job.createdAt), {
                        addSuffix: true,
                      })}
                    </div>

                    <div className="mb-4">
                      <span className="inline-flex items-center px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-full gap-1">
                        <Tag size={14} />
                        {job.jobType}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm line-clamp-3">{job.description}</p>
                  </div>

                  <div className="mt-6 flex justify-between items-center">
                    <Link
                      to={`/jobs/${job._id}`}
                      className="text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-medium transition"
                    >
                      View Details
                    </Link>
                    <a
                      href={job.applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 hover:underline text-sm font-medium"
                    >
                      Apply <ExternalLink size={14} className="ml-1" />
                    </a>
                  </div>
                </div>
              ) : (
                <div key={`empty-${idx}`} className="invisible h-[320px]"></div> // maintains space
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => goToPage(index + 1)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 ${
                  currentPage === index + 1
                    ? "bg-indigo-600 text-white"
                    : "text-indigo-600 hover:bg-indigo-100"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobList;
    