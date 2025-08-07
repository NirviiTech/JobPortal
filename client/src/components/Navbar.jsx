import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isFormPage = location.pathname === "/"; // form page
  const isJobPage = location.pathname === "/jobs"; // jobs list

  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-indigo-700 tracking-tight">
        <span className="text-gray-800">JOB</span>
        <span className="text-4xl text-indigo-500 mx-1">4</span>
        <span className="text-indigo-500">LL</span>
      </Link>

      {/* Conditional Button */}
      {isFormPage ? (
        <Link
          to="/jobs"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
        >
          See Jobs
        </Link>
      ) : isJobPage ? (
        <Link
          to="/"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-medium"
        >
          Post a Job
        </Link>
      ) : null}
    </nav>
  );
};

export default Navbar;
